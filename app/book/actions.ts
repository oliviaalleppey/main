'use server';

import { BookingService } from '@/lib/services/booking-service';
import { initiateGatewayPayment, isGatewayConfigured, newOrderId, parseGateway } from '@/lib/services/payment-gateway';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { cookies, headers } from 'next/headers';
import { RateLimiter } from '@/lib/rate-limit';

const bookingService = new BookingService();

// ... imports ...
import { db } from '@/lib/db';
import { addOns, bookingSessions, ratePlans, roomTypes } from '@/lib/db/schema';
import { and, eq, inArray, isNull, lt, ne, or } from 'drizzle-orm';
import { ensureRoomTypeMinOccupancyColumn } from '@/lib/db/schema-guard';
import { calculateAddOnTax } from '@/lib/services/tax';
import { mapCrsRoomTypeMatchesInternal } from '@/lib/config/crs';
import { getBookingProvider } from '@/lib/providers/crs/factory';
import { formatRoomName } from '@/lib/utils';
import { getAvailableRoomsForSearch } from '@/lib/services/search';
import { quoteRoomFromServer, snapshotForRooms } from '@/lib/services/server-quote';
import { parseStayDates } from '@/lib/services/stay-dates';
import { attributeBooking, offerCodeForClick, CLICK_COOKIE } from '@/lib/services/whatsapp/attribution';
import {
    applyDiscount, validateOfferCode, betterOf, normalizeCode,
    type QuoteBase, type DiscountedQuote,
} from '@/lib/services/offers';
import { calculateRoomTax } from '@/lib/services/tax';

type SelectedAddOnInput = {
    addOnId: string;
    quantity: number;
};

type RoomSelectionInput = {
    roomTypeId: string;
    roomSlug?: string;
    ratePlanId?: string;
    quantity?: number;
    quoteSnapshot?: {
        pricePerNight?: number;
        totalPrice?: number;
        /** Per-room rate for each night. Authoritative input for the tax slab. */
        nightlyRates?: number[];
        taxesAndFees?: number;
        externalRatePlanId?: string;
        capturedAt?: string;
    };
};

type SessionCartData = {
    quoteSnapshot?: {
        pricePerNight?: number;
        totalPrice?: number;
        nightlyRates?: number[];
        taxesAndFees?: number;
        capturedAt?: string;
    };
    roomSelection?: RoomSelectionInput;
    roomSelections?: RoomSelectionInput[];
    selectedAddOns?: SelectedAddOnInput[];
    [key: string]: unknown;
};

/**
 * Record which WhatsApp campaign, if any, produced this booking.
 *
 * This has to happen here rather than inside BookingService, because the click
 * cookie only exists in a request context and the payment webhook that confirms
 * the booking has no cookies at all. Both finalizeSession() call sites are
 * server actions, so both can read it.
 *
 * Never throws and never blocks the booking: attributeBooking() swallows its own
 * errors, and this wrapper exists so a future change to it cannot start throwing
 * into the payment path.
 */
async function captureWhatsAppAttribution(bookingId: string): Promise<void> {
    try {
        const clickId = (await cookies()).get(CLICK_COOKIE)?.value ?? null;
        await attributeBooking({ bookingId, clickId });
    } catch (error) {
        console.error('[whatsapp] attribution capture failed:', error);
    }
}

function toDateOnlyString(value: string | Date | null | undefined): string {
    if (!value) return '';
    if (typeof value === 'string') return value.slice(0, 10);
    return value.toISOString().slice(0, 10);
}

function sanitizeSelectedAddOns(value: unknown): SelectedAddOnInput[] {
    if (!Array.isArray(value)) return [];

    return value
        .map((entry) => {
            if (!entry || typeof entry !== 'object') return null;

            const addOnId = typeof (entry as { addOnId?: unknown }).addOnId === 'string'
                ? (entry as { addOnId: string }).addOnId
                : '';
            const quantityRaw = (entry as { quantity?: unknown }).quantity;
            const quantity = typeof quantityRaw === 'number'
                ? quantityRaw
                : Number.parseInt(String(quantityRaw || 0), 10);

            if (!addOnId || !Number.isFinite(quantity) || quantity < 1) return null;

            return {
                addOnId,
                quantity: Math.min(10, quantity),
            };
        })
        .filter((entry): entry is SelectedAddOnInput => entry !== null);
}

function sanitizeNightlyRates(value: unknown): number[] | undefined {
    if (!Array.isArray(value) || value.length === 0) return undefined;

    const rates = value
        .map((entry) => (typeof entry === 'number' ? entry : Number.parseInt(String(entry), 10)))
        .filter((entry) => Number.isFinite(entry) && entry >= 0);

    return rates.length === value.length ? rates : undefined;
}

function sanitizeRoomCount(value: unknown): number {
    const parsed = typeof value === 'number'
        ? value
        : Number.parseInt(String(value || 1), 10);

    if (!Number.isFinite(parsed)) return 1;
    return Math.min(8, Math.max(1, parsed));
}

function sanitizeRoomSelections(value: unknown): RoomSelectionInput[] {
    if (!Array.isArray(value)) return [];

    const selections: RoomSelectionInput[] = [];

    for (const entry of value) {
        if (!entry || typeof entry !== 'object') continue;

        const roomTypeId = typeof (entry as { roomTypeId?: unknown }).roomTypeId === 'string'
            ? (entry as { roomTypeId: string }).roomTypeId
            : '';
        if (!roomTypeId) continue;

        const roomSlug = typeof (entry as { roomSlug?: unknown }).roomSlug === 'string'
            ? (entry as { roomSlug: string }).roomSlug
            : undefined;
        const ratePlanId = typeof (entry as { ratePlanId?: unknown }).ratePlanId === 'string'
            ? (entry as { ratePlanId: string }).ratePlanId
            : undefined;
        const quantity = sanitizeRoomCount((entry as { quantity?: unknown }).quantity);

        const quote = (entry as { quoteSnapshot?: unknown }).quoteSnapshot;
        const quoteSnapshot = quote && typeof quote === 'object'
            ? {
                pricePerNight: typeof (quote as { pricePerNight?: unknown }).pricePerNight === 'number'
                    ? (quote as { pricePerNight: number }).pricePerNight
                    : undefined,
                totalPrice: typeof (quote as { totalPrice?: unknown }).totalPrice === 'number'
                    ? (quote as { totalPrice: number }).totalPrice
                    : undefined,
                nightlyRates: sanitizeNightlyRates((quote as { nightlyRates?: unknown }).nightlyRates),
                taxesAndFees: typeof (quote as { taxesAndFees?: unknown }).taxesAndFees === 'number'
                    ? (quote as { taxesAndFees: number }).taxesAndFees
                    : undefined,
                externalRatePlanId: typeof (quote as { externalRatePlanId?: unknown }).externalRatePlanId === 'string'
                    ? (quote as { externalRatePlanId: string }).externalRatePlanId
                    : undefined,
                capturedAt: typeof (quote as { capturedAt?: unknown }).capturedAt === 'string'
                    ? (quote as { capturedAt: string }).capturedAt
                    : undefined,
            }
            : undefined;

        selections.push({
            roomTypeId,
            roomSlug,
            ratePlanId,
            quantity,
            quoteSnapshot,
        });
    }

    return selections;
}

function getSessionRoomSelections(
    session: typeof bookingSessions.$inferSelect,
    cartData: SessionCartData,
): RoomSelectionInput[] {
    const modernSelections = sanitizeRoomSelections(cartData.roomSelections);
    if (modernSelections.length > 0) return modernSelections;

    if (!session.selectedRoomTypeId) return [];

    return [{
        roomTypeId: session.selectedRoomTypeId,
        ratePlanId: session.selectedRatePlanId || undefined,
        quantity: sanitizeRoomCount(cartData.roomSelection?.quantity),
        quoteSnapshot: cartData.quoteSnapshot,
    }];
}

function normalizeQuoteSnapshotForQuantity(
    quoteSnapshot: RoomSelectionInput['quoteSnapshot'],
    previousQuantity: number,
    nextQuantity: number,
    nights: number,
): RoomSelectionInput['quoteSnapshot'] {
    if (!quoteSnapshot) return undefined;

    const safePrevious = Math.max(1, sanitizeRoomCount(previousQuantity));
    const safeNext = Math.max(1, sanitizeRoomCount(nextQuantity));
    const scaledTotalPrice = typeof quoteSnapshot.totalPrice === 'number'
        ? Math.round((quoteSnapshot.totalPrice / safePrevious) * safeNext)
        : undefined;
    // nightlyRates stays per-room; only the room count changes here. Recompute the
    // tax rather than scaling it, so rounding stays per night rather than compounding.
    const scaledTaxesAndFees = typeof quoteSnapshot.taxesAndFees === 'number'
        ? calculateRoomTax({
            nightlyRates: quoteSnapshot.nightlyRates,
            pricePerNight: quoteSnapshot.pricePerNight,
            totalPricePerRoom: typeof quoteSnapshot.totalPrice === 'number'
                ? quoteSnapshot.totalPrice / safePrevious
                : undefined,
            nights,
            quantity: safeNext,
        })
        : undefined;

    return {
        ...quoteSnapshot,
        totalPrice: scaledTotalPrice,
        taxesAndFees: scaledTaxesAndFees,
        capturedAt: new Date().toISOString(),
    };
}

async function persistSessionRoomSelections(
    session: typeof bookingSessions.$inferSelect,
    cartData: SessionCartData,
    nextSelections: RoomSelectionInput[],
): Promise<{ success: boolean; message?: string; totalRooms?: number }> {
    if (!nextSelections.length) {
        return { success: false, message: 'Please keep at least one room type selected.' };
    }

    const adults = session.adults || 1;
    const children = session.children || 0;
    const totalSelectedRooms = nextSelections.reduce(
        (sum, selection) => sum + sanitizeRoomCount(selection.quantity),
        0
    );

    if (totalSelectedRooms > adults + children) {
        return {
            success: false,
            message: 'At least one guest is required per room. Increase guests or reduce selected rooms.',
        };
    }

    const selectedRoomTypeIds = Array.from(new Set(nextSelections.map((selection) => selection.roomTypeId)));
    const selectedRoomTypes = await db.query.roomTypes.findMany({
        where: inArray(roomTypes.id, selectedRoomTypeIds),
        columns: {
            id: true,
            name: true,
            slug: true,
        },
    });
    const selectedRoomTypeMap = new Map(selectedRoomTypes.map((roomType) => [roomType.id, roomType]));

    if (selectedRoomTypes.length !== selectedRoomTypeIds.length) {
        return { success: false, message: 'One or more selected room types are no longer available.' };
    }

    const checkInDateOnly = toDateOnlyString(session.checkIn);
    const checkOutDateOnly = toDateOnlyString(session.checkOut);
    const adultsPerRoom = Math.max(1, Math.ceil(adults / totalSelectedRooms));
    const childrenPerRoom = Math.max(0, Math.ceil(children / totalSelectedRooms));

    const provider = getBookingProvider();
    const availability = await provider.checkAvailability({
        checkIn: checkInDateOnly,
        checkOut: checkOutDateOnly,
        adults: adultsPerRoom,
        children: childrenPerRoom,
    });

    if (availability.status !== 'success') {
        return {
            success: false,
            message: availability.message || 'Live availability check failed. Please try again.',
        };
    }

    for (const selection of nextSelections) {
        const roomType = selectedRoomTypeMap.get(selection.roomTypeId);
        if (!roomType) {
            return { success: false, message: 'One or more selected room types are no longer available.' };
        }

        const matchedAvailability = availability.rooms.find((room) => mapCrsRoomTypeMatchesInternal({
            internalRoomTypeId: roomType.id,
            internalRoomTypeSlug: roomType.slug,
            crsRoomTypeId: room.roomTypeId,
        }));

        if (!matchedAvailability || matchedAvailability.availableCount < sanitizeRoomCount(selection.quantity)) {
            return {
                success: false,
                message: `Only ${matchedAvailability?.availableCount || 0} room(s) available for ${formatRoomName(roomType.name)}.`,
            };
        }
    }

    const primarySelection = nextSelections[0];
    await db.update(bookingSessions).set({
        selectedRoomTypeId: primarySelection.roomTypeId,
        selectedRatePlanId: primarySelection.ratePlanId || session.selectedRatePlanId || null,
        step: 'details',
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
        cartData: {
            ...cartData,
            roomSelections: nextSelections,
            roomSelection: {
                roomTypeId: primarySelection.roomTypeId,
                roomSlug: primarySelection.roomSlug,
                ratePlanId: primarySelection.ratePlanId,
                quantity: sanitizeRoomCount(primarySelection.quantity),
            },
            quoteSnapshot: primarySelection.quoteSnapshot || cartData.quoteSnapshot,
        },
    }).where(eq(bookingSessions.id, session.id));

    return {
        success: true,
        totalRooms: totalSelectedRooms,
    };
}

/**
 * The room and add-on money for a session, split the way applyDiscount() needs it.
 *
 * The promo code is stored in the session as a bare string and the discount is
 * recomputed here on every call, never cached. A stored discount amount goes
 * stale the moment the guest adds a room or an add-on, and a stale discount is
 * the one bug in this area that reaches the payment gateway: the guest is shown
 * one total and charged another.
 */
export async function calculateSessionQuote(sessionId: string): Promise<{
    base: QuoteBase;
    quote: DiscountedQuote;
    promoCode: string | null;
    offerId: string | null;
    promoTitle: string | null;
}> {
    const { base, promoCode } = await sessionMoney(sessionId);

    if (!promoCode) {
        return { base, quote: applyDiscount(base, 0), promoCode: null, offerId: null, promoTitle: null };
    }

    const bookingTotal = base.roomSubtotal + base.roomTax + base.addOnSubtotal + base.addOnTax;
    const validation = await validateOfferCode(promoCode, {
        roomSubtotal: base.roomSubtotal,
        bookingTotal,
    });

    // A code that has since expired, been deactivated or been fully claimed
    // simply stops applying. It is not an error: the guest is shown the
    // undiscounted total on the checkout page, which is what they will be charged.
    if (!validation.valid) {
        return { base, quote: applyDiscount(base, 0), promoCode: null, offerId: null, promoTitle: null };
    }

    return {
        base,
        quote: applyDiscount(base, validation.discount),
        promoCode: validation.offer.code,
        offerId: validation.offer.id,
        promoTitle: validation.offer.title,
    };
}

async function calculateSessionPayableAmount(sessionId: string): Promise<number> {
    const { quote } = await calculateSessionQuote(sessionId);
    return quote.total;
}

export type PromoResult = {
    ok: boolean;
    message: string;
    /** The code actually in force afterwards, which may be the previous one. */
    appliedCode: string | null;
    discount: number;
    total: number;
};

/**
 * Apply a promo code to the current booking session.
 *
 * Only the code string is stored. Everything else — whether it is still valid,
 * what it is worth against this cart — is recomputed on every quote, so the
 * figure the guest sees cannot drift from the figure they are charged.
 */
export async function applyPromoCodeAction(rawCode: string): Promise<PromoResult> {
    const sessionId = (await cookies()).get('booking_session')?.value;
    if (!sessionId) {
        return { ok: false, message: 'Your session has expired. Please search again.', appliedCode: null, discount: 0, total: 0 };
    }

    const ip = (await headers()).get('x-forwarded-for') || 'unknown';
    // Promo codes are guessable by design, so the entry point is rate limited:
    // without it this is an oracle for enumerating every code the hotel runs.
    const limit = await RateLimiter.check(ip, 'applyPromoCodeAction');
    if (!limit.allowed) {
        return { ok: false, message: 'Too many attempts. Please try again shortly.', appliedCode: null, discount: 0, total: 0 };
    }

    const code = normalizeCode(rawCode);
    if (!code) {
        return { ok: false, message: 'Enter a promo code.', appliedCode: null, discount: 0, total: 0 };
    }

    const current = await calculateSessionQuote(sessionId);
    const bookingTotal = current.base.roomSubtotal + current.base.roomTax
        + current.base.addOnSubtotal + current.base.addOnTax;

    const validation = await validateOfferCode(code, {
        roomSubtotal: current.base.roomSubtotal,
        bookingTotal,
    });

    if (!validation.valid) {
        return {
            ok: false,
            message: validation.message,
            appliedCode: current.promoCode,
            discount: current.quote.discount,
            total: current.quote.total,
        };
    }

    // Codes do not stack — the hotel's published terms already say so. The larger
    // discount wins, so trying a second code can never leave the guest worse off.
    const { winner, replaced } = betterOf(
        current.promoCode ? { code: current.promoCode, discount: current.quote.discount } : null,
        { code: validation.offer.code, discount: validation.discount },
    );

    if (!replaced) {
        return {
            ok: false,
            message: `Your existing code ${current.promoCode} is a better discount, so we have kept it.`,
            appliedCode: current.promoCode,
            discount: current.quote.discount,
            total: current.quote.total,
        };
    }

    await persistPromoCode(sessionId, winner.code);
    const updated = await calculateSessionQuote(sessionId);

    revalidatePath('/book/checkout');
    return {
        ok: true,
        message: validation.message,
        appliedCode: updated.promoCode,
        discount: updated.quote.discount,
        total: updated.quote.total,
    };
}

export async function removePromoCodeAction(): Promise<PromoResult> {
    const sessionId = (await cookies()).get('booking_session')?.value;
    if (!sessionId) {
        return { ok: false, message: 'Your session has expired. Please search again.', appliedCode: null, discount: 0, total: 0 };
    }

    await persistPromoCode(sessionId, null);
    const updated = await calculateSessionQuote(sessionId);

    revalidatePath('/book/checkout');
    return {
        ok: true,
        message: 'Promo code removed.',
        appliedCode: null,
        discount: 0,
        total: updated.quote.total,
    };
}

async function persistPromoCode(sessionId: string, code: string | null): Promise<void> {
    const session = await db.query.bookingSessions.findFirst({
        where: eq(bookingSessions.id, sessionId),
    });
    if (!session) throw new Error('Session not found');

    const cartData = (session.cartData as SessionCartData | null) || {};
    await db.update(bookingSessions)
        .set({ cartData: { ...cartData, promoCode: code }, updatedAt: new Date() })
        .where(eq(bookingSessions.id, sessionId));
}

/** Room and add-on money for a session, before any discount. */
async function sessionMoney(sessionId: string): Promise<{ base: QuoteBase; promoCode: string | null }> {
    await ensureRoomTypeMinOccupancyColumn();

    const session = await db.query.bookingSessions.findFirst({
        where: eq(bookingSessions.id, sessionId),
    });

    if (!session) throw new Error('Session not found');

    const checkIn = new Date(toDateOnlyString(session.checkIn));
    const checkOut = new Date(toDateOnlyString(session.checkOut));
    const nights = Math.max(1, Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)));

    const cartData = (session.cartData as SessionCartData | null) || {};
    const roomSelections = getSessionRoomSelections(session, cartData);
    if (!roomSelections.length) throw new Error('Room not selected');

    const roomTypeIds = Array.from(new Set(roomSelections.map((item) => item.roomTypeId)));
    const roomRows = await db.query.roomTypes.findMany({
        where: inArray(roomTypes.id, roomTypeIds),
        columns: { id: true, basePrice: true, taxRate: true },
    });
    const roomTypePriceMap = new Map(roomRows.map((row) => [row.id, { basePrice: row.basePrice, taxRate: row.taxRate }]));

    // Room charges and room tax are accumulated separately, because a promo code
    // discounts the charges and the tax then follows them pro rata. Summing them
    // into one figure first, as this used to, makes that split impossible.
    let roomSubtotal = 0;
    let roomTax = 0;
    for (const selection of roomSelections) {
        const quantity = sanitizeRoomCount(selection.quantity);
        const roomData = roomTypePriceMap.get(selection.roomTypeId);
        if (!roomData) {
            throw new Error('Selected room type no longer exists');
        }

        const pricePerNight = selection.quoteSnapshot?.pricePerNight || roomData.basePrice;
        const computed = pricePerNight * nights * quantity;
        const quoted = selection.quoteSnapshot?.totalPrice;
        const lineSubtotal = typeof quoted === 'number' && quoted > 0
            ? Math.max(quoted, computed)
            : computed;

        // Always recompute tax from the nightly rates. A quoted tax figure cannot be
        // trusted as a stay total — a per-night figure stored here is what caused
        // multi-night stays to be taxed for a single night.
        const lineTaxes = calculateRoomTax({
            nightlyRates: selection.quoteSnapshot?.nightlyRates,
            pricePerNight,
            totalPricePerRoom: lineSubtotal / quantity,
            nights,
            quantity,
        });

        roomSubtotal += lineSubtotal;
        roomTax += lineTaxes;
    }

    const promoCode = typeof cartData.promoCode === 'string' && cartData.promoCode.trim()
        ? cartData.promoCode.trim()
        : null;

    const selectedAddOns = sanitizeSelectedAddOns(cartData.selectedAddOns);
    const selectedAddOnIds = Array.from(new Set(selectedAddOns.map((entry) => entry.addOnId)));

    if (!selectedAddOnIds.length) {
        return { base: { roomSubtotal, roomTax, addOnSubtotal: 0, addOnTax: 0 }, promoCode };
    }

    const addOnRows = await db
        .select({
            id: addOns.id,
            price: addOns.price,
            taxRate: addOns.taxRate,
        })
        .from(addOns)
        .where(and(
            inArray(addOns.id, selectedAddOnIds),
            eq(addOns.isActive, true),
        ));

    const addOnMap = new Map(addOnRows.map((row) => [row.id, row]));
    const addOnLines = selectedAddOns
        .map((selected) => {
            const addOn = addOnMap.get(selected.addOnId);
            if (!addOn?.price) return null;
            return { subtotal: addOn.price * selected.quantity, taxRate: addOn.taxRate };
        })
        .filter((line): line is { subtotal: number; taxRate: number | null } => line !== null);

    const addOnSubtotal = addOnLines.reduce((sum, line) => sum + line.subtotal, 0);
    // Add-ons carry their own GST rate (they are separate from room taxes), and a
    // promo code never touches them. Same helper the charge itself uses, so the
    // amount verified here cannot drift from the amount collected.
    const addOnTax = calculateAddOnTax(addOnLines);
    return { base: { roomSubtotal, roomTax, addOnSubtotal, addOnTax }, promoCode };
}

export async function startBookingSession(
    roomSlug: string,
    searchParams: { checkIn: string; checkOut: string; adults: number; children: number },
    quoteSnapshot?: {
        pricePerNight: number;
        totalPrice: number;
        nightlyRates?: number[];
        taxesAndFees: number;
        externalRatePlanId?: string;
    },
    roomCount = 1
): Promise<{ error: string } | void> {
    try {
        await ensureRoomTypeMinOccupancyColumn();
        const safeRoomCount = sanitizeRoomCount(roomCount);
        const checkInDate = new Date(searchParams.checkIn);
        const checkOutDate = new Date(searchParams.checkOut);
        const checkInDateOnly = toDateOnlyString(checkInDate);
        const checkOutDateOnly = toDateOnlyString(checkOutDate);
        const sessionNights = Math.max(1, Math.ceil(
            (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
        ));
        const cookieStore = await cookies();

        let session = null as (typeof bookingSessions.$inferSelect | null);
        const existingSessionId = cookieStore.get('booking_session')?.value;
        if (existingSessionId) {
            const existing = await db.query.bookingSessions.findFirst({
                where: eq(bookingSessions.id, existingSessionId),
            });

            if (existing) {
                const isNotExpired = !existing.expiresAt || new Date(existing.expiresAt).getTime() > Date.now();
                const isSameSearch =
                    toDateOnlyString(existing.checkIn) === checkInDateOnly &&
                    toDateOnlyString(existing.checkOut) === checkOutDateOnly &&
                    (existing.adults || 1) === searchParams.adults &&
                    (existing.children || 0) === searchParams.children;

                if (isNotExpired && isSameSearch) {
                    session = existing;
                }
            }
        }

        if (!session) {
            session = await bookingService.createSession({
                checkIn: checkInDate,
                checkOut: checkOutDate,
                adults: searchParams.adults,
                children: searchParams.children,
            });
        }

        // 2. Resolve Room & Rate Plan
        // Instead of hardcoding 'rp_standard', we find the default rate plan for this room.

        // First find room by slug to get ID
        const roomType = await db.query.roomTypes.findFirst({
            where: eq(roomTypes.slug, roomSlug),
        });
        if (!roomType) {
            return { error: `Room type not found: ${roomSlug}` };
        }

        const ratePlan = await db.query.ratePlans.findFirst({
            where: eq(ratePlans.roomTypeId, roomType.id),
            orderBy: (ratePlans, { asc, desc }) => [desc(ratePlans.isDefault), asc(ratePlans.displayOrder)],
        });
        if (!ratePlan) {
            return { error: `No rate plan available for room: ${roomSlug}` };
        }

        const cartData = (session.cartData as SessionCartData | null) || {};
        const existingSelections = getSessionRoomSelections(session, cartData).filter(
            (selection) => selection.roomTypeId !== roomType.id
        );
        const cartRoomCount = existingSelections.reduce(
            (sum, selection) => sum + sanitizeRoomCount(selection.quantity),
            0
        ) + safeRoomCount;

        // The browser's quoteSnapshot argument is ignored: the price is ours to
        // set, not the request's. See lib/services/server-quote.ts.
        void quoteSnapshot;
        const priced = await quoteRoomFromServer({
            checkIn: checkInDateOnly,
            checkOut: checkOutDateOnly,
            adults: searchParams.adults,
            children: searchParams.children,
            roomTypeId: roomType.id,
            ratePlanId: ratePlan.id,
            totalRooms: cartRoomCount,
        });
        if (!priced.ok) {
            return { error: priced.message };
        }
        if (priced.quote.availableRooms < safeRoomCount) {
            return { error: `Only ${priced.quote.availableRooms} room(s) available for ${formatRoomName(roomType.name)}.` };
        }

        // totalPrice/taxesAndFees cover every room; nightlyRates stays per-room and
        // is deliberately not scaled — quantity is applied when the tax is computed.
        const normalizedQuoteSnapshot = snapshotForRooms(priced.quote, safeRoomCount, sessionNights);

        const nextSelections: RoomSelectionInput[] = [
            ...existingSelections,
            {
                roomTypeId: roomType.id,
                roomSlug: roomType.slug,
                ratePlanId: ratePlan.id,
                quantity: safeRoomCount,
                quoteSnapshot: normalizedQuoteSnapshot,
            },
        ];

        const totalSelectedRooms = nextSelections.reduce(
            (sum, selection) => sum + sanitizeRoomCount(selection.quantity),
            0
        );
        if (totalSelectedRooms > searchParams.adults + searchParams.children) {
            return { error: 'At least one guest is required per room. Please increase the number of guests or reduce the number of selected rooms.' };
        }

        // A guest who arrived through a WhatsApp campaign link gets that
        // campaign's promo code applied for them. Only if they have not already
        // entered one of their own — a code they typed is a deliberate choice and
        // must not be silently overwritten, even by a better one.
        const existingPromo = typeof cartData.promoCode === 'string' ? cartData.promoCode : null;
        const campaignPromo = existingPromo
            ? null
            : await offerCodeForClick(cookieStore.get(CLICK_COOKIE)?.value ?? null);

        await db.update(bookingSessions).set({
            selectedRoomTypeId: roomType.id,
            selectedRatePlanId: ratePlan.id,
            step: 'details',
            expiresAt: new Date(Date.now() + 15 * 60 * 1000),
            cartData: {
                ...cartData,
                promoCode: existingPromo ?? campaignPromo ?? null,
                roomSelections: nextSelections,
                roomSelection: {
                    roomTypeId: roomType.id,
                    roomSlug: roomType.slug,
                    ratePlanId: ratePlan.id,
                    quantity: safeRoomCount,
                },
                quoteSnapshot: normalizedQuoteSnapshot,
            },
        }).where(eq(bookingSessions.id, session.id));

        // The cookie only carries the session id; how long the session lives is
        // bookingSessions.expiresAt, which the checkout page enforces and which
        // is extended as the guest works through checkout. A 15-minute cookie
        // set once here outran that: a guest who changed rooms at minute 14 was
        // shown "15 minutes left" and bounced to search a minute later.
        cookieStore.set('booking_session', session.id, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 2,
        });

        // 4. Redirect to unified checkout
        redirect('/book/checkout');
    } catch (error: unknown) {
        if (
            error &&
            typeof error === 'object' &&
            'digest' in error &&
            typeof (error as { digest?: string }).digest === 'string' &&
            (error as { digest: string }).digest.startsWith('NEXT_REDIRECT')
        ) {
            throw error;
        }
        console.error('Failed to start booking session:', error);
        return { error: 'An unexpected error occurred while booking. Please try again.' };
    }
}

export async function updateGuestDetails(formData: FormData) {
    const sessionId = (await cookies()).get('booking_session')?.value;
    if (!sessionId) redirect('/book/search');

    const guestDetails = {
        firstName: formData.get('firstName') as string,
        lastName: formData.get('lastName') as string,
        email: formData.get('email') as string,
        phone: formData.get('phone') as string,
        address: formData.get('address') as string,
        requests: formData.get('requests') as string,
    };

    // Update Session in DB (We need a method in BookingService for this or just direct DB update)
    // For now, I'll direct DB update here or better add method to BookingService
    // Let's use direct DB for speed in shell, or better:
    // await bookingService.updateGuestDetails(sessionId, guestDetails);

    // I'll add this method to BookingService later or just do it here:
    /*
    await db.update(bookingSessions).set({
        cartData: { ...currentCart, guestDetails } // strictly we should type this
    }).where(eq(bookingSessions.id, sessionId));
    */

    // But `cartData` is json. 
    // I'll leave it for now and handle in `finalizeBooking` which takes `guestDetails`.
    // Actually `finalizeBooking` takes `guestDetails` as arg.
    // But how do we pass it to payment page?
    // We should store it in session.

    // Quick fix: Update session metadata/cartData
    await bookingService.updateSessionCart(sessionId, { guestDetails });

    redirect('/book/checkout');
}

export async function updateSessionAddOns(selectedAddOns: SelectedAddOnInput[]) {
    const sessionId = (await cookies()).get('booking_session')?.value;
    if (!sessionId) {
        return { success: false, message: 'Booking session expired. Please search again.' };
    }

    const sanitized = sanitizeSelectedAddOns(selectedAddOns);
    await bookingService.updateSessionCart(sessionId, { selectedAddOns: sanitized });

    return { success: true };
}

export async function updateSessionRoomSelectionQuantity(roomTypeId: string, quantity: number) {
    const sessionId = (await cookies()).get('booking_session')?.value;
    if (!sessionId) {
        return { success: false, message: 'Booking session expired. Please search again.' };
    }

    const normalizedRoomTypeId = roomTypeId?.trim();
    if (!normalizedRoomTypeId) {
        return { success: false, message: 'Room type is required.' };
    }

    const session = await db.query.bookingSessions.findFirst({
        where: eq(bookingSessions.id, sessionId),
    });
    if (!session) {
        return { success: false, message: 'Booking session expired. Please search again.' };
    }

    const cartData = (session.cartData as SessionCartData | null) || {};
    const existingSelections = getSessionRoomSelections(session, cartData);
    if (!existingSelections.length) {
        return { success: false, message: 'No room selections found. Please select room types again.' };
    }

    const nextQuantity = sanitizeRoomCount(quantity);
    const sessionNights = Math.max(1, Math.ceil(
        (new Date(toDateOnlyString(session.checkOut)).getTime()
            - new Date(toDateOnlyString(session.checkIn)).getTime()) / (1000 * 60 * 60 * 24)
    ));
    let didUpdate = false;
    const nextSelections = existingSelections.map((selection) => {
        if (selection.roomTypeId !== normalizedRoomTypeId) {
            return selection;
        }

        didUpdate = true;
        const previousQuantity = sanitizeRoomCount(selection.quantity);
        return {
            ...selection,
            quantity: nextQuantity,
            quoteSnapshot: normalizeQuoteSnapshotForQuantity(
                selection.quoteSnapshot,
                previousQuantity,
                nextQuantity,
                sessionNights,
            ),
        };
    });

    if (!didUpdate) {
        return { success: false, message: 'Selected room type was not found in your cart.' };
    }

    return persistSessionRoomSelections(session, cartData, nextSelections);
}

export async function removeSessionRoomSelection(roomTypeId: string) {
    const sessionId = (await cookies()).get('booking_session')?.value;
    if (!sessionId) {
        return { success: false, message: 'Booking session expired. Please search again.' };
    }

    const normalizedRoomTypeId = roomTypeId?.trim();
    if (!normalizedRoomTypeId) {
        return { success: false, message: 'Room type is required.' };
    }

    const session = await db.query.bookingSessions.findFirst({
        where: eq(bookingSessions.id, sessionId),
    });
    if (!session) {
        return { success: false, message: 'Booking session expired. Please search again.' };
    }

    const cartData = (session.cartData as SessionCartData | null) || {};
    const existingSelections = getSessionRoomSelections(session, cartData);
    if (!existingSelections.length) {
        return { success: false, message: 'No room selections found. Please select room types again.' };
    }

    const nextSelections = existingSelections.filter(
        (selection) => selection.roomTypeId !== normalizedRoomTypeId
    );
    if (nextSelections.length === existingSelections.length) {
        return { success: false, message: 'Selected room type was not found in your cart.' };
    }
    if (!nextSelections.length) {
        return { success: false, message: 'At least one room type is required to continue.' };
    }

    return persistSessionRoomSelections(session, cartData, nextSelections);
}

/**
 * Payment initiation, on the gateway the guest picked:
 * 1. Creates pending booking in DB
 * 2. Calls that gateway's server-side API
 * 3. Returns the pay URL — frontend just does window.location = payUrl
 */
export async function initiatePaymentAction(choice: string): Promise<{
    success: boolean;
    error?: string;
    payUrl?: string;
}> {
    const sessionId = (await cookies()).get('booking_session')?.value;
    if (!sessionId) return { success: false, error: 'Session expired. Please search again.' };

    const ip = (await headers()).get('x-forwarded-for') || 'unknown';
    const limit = await RateLimiter.check(ip, 'initiatePaymentAction');
    if (!limit.allowed) return { success: false, error: 'Too many attempts. Please try again.' };

    // Refuse an unusable choice before a booking or payment row exists.
    const gateway = parseGateway(choice);
    if (!gateway || !isGatewayConfigured(gateway)) {
        return { success: false, error: 'That payment option is not available right now. Please use the other one.' };
    }

    // Claim the session for payment. This UPDATE is the lock: a double-click or a
    // second tab finds step already 'payment' and gets no row back. Without it
    // each click created its own booking and payment row — finalizeBooking's
    // idempotency key includes a fresh `OL-${Date.now()}` txnid, so it never
    // matched. A claim older than two minutes is treated as abandoned, so a
    // request that died mid-way cannot lock the guest out of paying.
    const staleClaim = new Date(Date.now() - 2 * 60 * 1000);
    const claimed = await db.update(bookingSessions)
        .set({ step: 'payment', updatedAt: new Date() })
        .where(and(
            eq(bookingSessions.id, sessionId),
            or(
                isNull(bookingSessions.step),
                ne(bookingSessions.step, 'payment'),
                lt(bookingSessions.updatedAt, staleClaim),
            ),
        ))
        .returning({ id: bookingSessions.id });
    if (!claimed.length) {
        return { success: false, error: 'Your payment is already being set up. Please wait a moment.' };
    }

    // Hand the claim back on any failure, so the guest can simply try again.
    const releaseClaim = () => db.update(bookingSessions)
        .set({ step: 'details', updatedAt: new Date() })
        .where(eq(bookingSessions.id, sessionId))
        .catch((e) => console.error('Failed to release payment claim:', e));

    try {
        const expectedAmount = await calculateSessionPayableAmount(sessionId);

        const session = await db.query.bookingSessions.findFirst({ where: eq(bookingSessions.id, sessionId) });
        if (!session) return { success: false, error: 'Session not found.' };

        const cartData = session.cartData as Record<string, any> | null;
        const guestDetails = cartData?.guestDetails as { firstName?: string; lastName?: string; email?: string; phone?: string } | undefined;

        if (!guestDetails?.firstName || !guestDetails?.email || !guestDetails?.phone) {
            await releaseClaim();
            return { success: false, error: 'Guest details are incomplete. Please fill in the guest form again.' };
        }

        // Create the pending booking record in DB
        const txnId = gateway === 'hdfc' ? newOrderId(gateway) : `OL-${Date.now()}`;
        const booking = await bookingService.finalizeSession(sessionId, {
            method: gateway,
            amount: expectedAmount,
            orderId: txnId,
        });

        if (!booking) {
            await releaseClaim();
            return { success: false, error: 'Failed to create booking record.' };
        }

        await captureWhatsAppAttribution(booking.id);

        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || process.env.NEXT_PUBLIC_APP_URL || process.env.NEXTAUTH_URL || 'https://oliviaalleppey.com';

        // The phone stored in session may include a dial code prefix e.g. "+91 9876543210";
        // the gateway layer reduces it to the last 10 digits.
        const { payUrl } = await initiateGatewayPayment({
            orderId: txnId,
            amount: expectedAmount,
            name: `${guestDetails.firstName} ${guestDetails.lastName || ''}`.trim(),
            email: guestDetails.email,
            phone: guestDetails.phone || '',
            baseUrl,
            gateway,
        });

        // Clean up session cookie
        (await cookies()).delete('booking_session');

        // HDFC can send the browser back with nothing on the request that names
        // the order (its UAT simulator does). Remember which order this browser
        // just started so the return route can still find it. It only names the
        // order; the outcome always comes from the Order Status API.
        if (gateway === 'hdfc') {
            (await cookies()).set('hdfc_last_order', txnId, {
                httpOnly: true,
                secure: true,
                sameSite: 'none',
                maxAge: 60 * 60,
                path: '/api/payment/hdfc',
            });
        }

        return { success: true, payUrl };
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Payment initiation failed.';
        console.error(`${gateway} payment initiation failed:`, message);
        await releaseClaim();
        return { success: false, error: message };
    }
}

/**
 * Dates are the guest's calendar days as 'yyyy-MM-dd' strings. They used to be
 * Date objects built from the picker at local midnight, which toDateOnlyString()
 * read back in UTC — so in IST every edited stay moved one day earlier, and the
 * guest was charged for, and Hotsoft was sent, nights they never chose.
 */
export async function updateSessionSearch(input: { checkIn: string; checkOut: string; adults: number; children: number }) {
    const sessionId = (await cookies()).get('booking_session')?.value;
    if (!sessionId) {
        return { success: false, message: 'Booking session expired. Please search again.' };
    }

    const parsed = parseStayDates(input);
    if (!parsed.ok) {
        return { success: false, message: parsed.message };
    }
    const params = parsed.stay;

    const session = await db.query.bookingSessions.findFirst({
        where: eq(bookingSessions.id, sessionId),
    });
    if (!session) {
        return { success: false, message: 'Booking session expired. Please search again.' };
    }

    const cartData = (session.cartData as SessionCartData | null) || {};
    
    // Check if the dates are actually different
    const checkInDateOnly = toDateOnlyString(params.checkIn);
    const checkOutDateOnly = toDateOnlyString(params.checkOut);
    const oldCheckInDateOnly = toDateOnlyString(session.checkIn);
    const oldCheckOutDateOnly = toDateOnlyString(session.checkOut);
    const didChange = checkInDateOnly !== oldCheckInDateOnly || checkOutDateOnly !== oldCheckOutDateOnly || params.adults !== session.adults || params.children !== session.children;

    if (!didChange) {
        return { success: true };
    }

    // Changing search params invalidates current room prices/availability, so we Auto-Requote
    const nights = Math.max(1, Math.ceil(
        (params.checkOut.getTime() - params.checkIn.getTime()) / (1000 * 60 * 60 * 24)
    ));
    let autoRequoteSnapshot: any = undefined;
    let autoSelectRatePlanId: string | null = session.selectedRatePlanId;
    let autoSelectRoomTypeId: string | null = session.selectedRoomTypeId;

    if (session.selectedRoomTypeId) {
        try {
            const searchResult = await getAvailableRoomsForSearch(
                params.checkIn,
                params.checkOut,
                { adults: params.adults, children: params.children },
                1
            );
            
            if (searchResult.rooms.length > 0) {
                const matchedRoom = searchResult.rooms.find(r => r.roomType.id === session.selectedRoomTypeId);
                
                if (matchedRoom && matchedRoom.bookable && matchedRoom.availableRooms >= 1) {
                    let matchedRatePlan = matchedRoom.ratePlans.find(rp => rp.id === session.selectedRatePlanId);
                    if (!matchedRatePlan && matchedRoom.ratePlans.length > 0) {
                        matchedRatePlan = matchedRoom.ratePlans[0];
                        autoSelectRatePlanId = matchedRatePlan.id;
                    }
                    
                    if (matchedRatePlan) {
                        const planNightlyRates = matchedRatePlan.nightlyRates
                            ?? new Array(nights).fill(matchedRatePlan.amount);
                        autoRequoteSnapshot = {
                            pricePerNight: matchedRatePlan.amount,
                            // `amount` is per night, so the stay total is amount × nights.
                            // Storing the per-night figure here understated multi-night stays.
                            totalPrice: planNightlyRates.reduce((sum, rate) => sum + rate, 0),
                            nightlyRates: planNightlyRates,
                            taxesAndFees: calculateRoomTax({
                                nightlyRates: planNightlyRates,
                                pricePerNight: matchedRatePlan.amount,
                                nights,
                            }),
                            externalRatePlanId: matchedRatePlan.id,
                            capturedAt: new Date().toISOString()
                        };
                    } else {
                        autoSelectRoomTypeId = null;
                        autoSelectRatePlanId = null;
                    }
                } else {
                    autoSelectRoomTypeId = null;
                    autoSelectRatePlanId = null;
                }
            } else {
                autoSelectRoomTypeId = null;
                autoSelectRatePlanId = null;
            }
        } catch (err) {
            console.error('Failed to auto-requote room in updateSessionSearch:', err);
            autoSelectRoomTypeId = null;
            autoSelectRatePlanId = null;
        }
    }

    const nextCartData = {
        ...cartData,
        roomSelections: [],
        quoteSnapshot: autoRequoteSnapshot || undefined,
    };

    await db.update(bookingSessions).set({
        checkIn: checkInDateOnly,
        checkOut: checkOutDateOnly,
        adults: params.adults,
        children: params.children,
        selectedRoomTypeId: autoSelectRoomTypeId,
        selectedRatePlanId: autoSelectRatePlanId,
        cartData: nextCartData,
        updatedAt: new Date(),
    }).where(eq(bookingSessions.id, sessionId));

    revalidatePath('/book/checkout');
    return { success: true };
}

export async function updateSessionRoom(
    roomTypeId: string, 
    quantity: number, 
    ratePlanId?: string,
    quoteSnapshot?: { pricePerNight: number; totalPrice: number; nightlyRates?: number[]; taxesAndFees: number; externalRatePlanId?: string; }
) {
    const sessionId = (await cookies()).get('booking_session')?.value;
    if (!sessionId) {
        return { success: false, message: 'Booking session expired.' };
    }

    const session = await db.query.bookingSessions.findFirst({
        where: eq(bookingSessions.id, sessionId),
    });
    if (!session) return { success: false, message: 'Booking session expired.' };

    const cartData = (session.cartData as SessionCartData | null) || {};

    const roomType = await db.query.roomTypes.findFirst({
        where: eq(roomTypes.id, roomTypeId),
    });
    if (!roomType) return { success: false, message: `Room type not found.` };

    let ratePlan;
    if (ratePlanId) {
        ratePlan = await db.query.ratePlans.findFirst({
            where: eq(ratePlans.id, ratePlanId),
        });
    } else {
        ratePlan = await db.query.ratePlans.findFirst({
            where: eq(ratePlans.roomTypeId, roomType.id),
            orderBy: (ratePlans, { asc, desc }) => [desc(ratePlans.isDefault), asc(ratePlans.displayOrder)],
        });
    }
    if (!ratePlan) return { success: false, message: `No rate plan available.` };

    // A rate plan id from the browser is only honoured if it belongs to this room.
    if (ratePlan.roomTypeId !== roomType.id) return { success: false, message: `No rate plan available.` };

    const safeQuantity = sanitizeRoomCount(quantity);
    const checkInDateOnly = toDateOnlyString(session.checkIn);
    const checkOutDateOnly = toDateOnlyString(session.checkOut);
    const nights = Math.max(1, Math.ceil(
        (new Date(checkOutDateOnly).getTime() - new Date(checkInDateOnly).getTime()) / (1000 * 60 * 60 * 24)
    ));

    // The browser's quoteSnapshot argument is ignored — see lib/services/server-quote.ts.
    void quoteSnapshot;
    const priced = await quoteRoomFromServer({
        checkIn: checkInDateOnly,
        checkOut: checkOutDateOnly,
        adults: session.adults || 1,
        children: session.children || 0,
        roomTypeId: roomType.id,
        ratePlanId: ratePlan.id,
        totalRooms: safeQuantity,
    });
    if (!priced.ok) {
        return { success: false, message: priced.message };
    }
    if (priced.quote.availableRooms < safeQuantity) {
        return { success: false, message: `Only ${priced.quote.availableRooms} room(s) available.` };
    }

    const nextSelections: RoomSelectionInput[] = [
        {
            roomTypeId: roomType.id,
            roomSlug: roomType.slug,
            ratePlanId: ratePlan.id,
            quantity: safeQuantity,
            quoteSnapshot: snapshotForRooms(priced.quote, safeQuantity, nights, ratePlan.id),
        },
    ];

    const result = await persistSessionRoomSelections(session, cartData, nextSelections);
    if (result.success) revalidatePath('/book/checkout');
    return result;
}

