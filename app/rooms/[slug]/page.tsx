import PlanYourVisit from '@/components/seo/plan-your-visit';
// 'use client'; removed to allow generateMetadata and async component

import React from 'react';

import RoomHero from '@/components/rooms/room-hero';
import StickyBookingBar from '@/components/rooms/sticky-booking-bar';
import RoomContent from '@/components/rooms/room-content';
import RoomFeatures from '@/components/rooms/room-features';
import RoomFAQ from '@/components/rooms/room-faq';
import BookingCTA from '@/components/rooms/booking-cta';
import OffersCarousel from '@/components/rooms/offers-carousel';
import { notFound } from 'next/navigation';

import { db } from '@/lib/db';
import { roomTypes } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { ensureRoomTypeMinOccupancyColumn } from '@/lib/db/schema-guard';
import { formatRoomName } from '@/lib/utils';
import { pageMetadata, clipDescription } from '@/lib/seo';
import JsonLd from '@/components/seo/json-ld';
import { breadcrumbSchema, hotelRoomSchema } from '@/lib/structured-data';

export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    await ensureRoomTypeMinOccupancyColumn();

    const { slug } = await params;
    const room = await db.query.roomTypes.findFirst({
        where: eq(roomTypes.slug, slug),
    });

    if (!room) return { title: 'Room Not Found', robots: { index: false, follow: false } };

    const roomName = formatRoomName(room.name);
    const images = Array.isArray(room.images) ? room.images : [];
    // Falls back to the generated /opengraph-image when the room has no artwork.
    const ogImage = room.featuredImage || images[0] || undefined;

    // shortDescription holds the inclusions line ("Complimentary breakfast…"),
    // not a description, so the snippet leads with the room's facts and prose.
    const facts = [
        room.size && `${room.size} ${room.sizeUnit === 'sqm' ? 'sq m' : 'sq ft'}`,
        room.bedType && room.bedType.toLowerCase(),
        room.maxGuests && `sleeps up to ${room.maxGuests}`,
    ].filter(Boolean);
    const prose = room.description || `Experience luxury in our ${roomName}.`;

    return pageMetadata({
        title: roomName,
        description: clipDescription(
            `${roomName} at Olivia Alleppey, Alappuzha${facts.length ? `: ${facts.join(', ')}` : ''}. ${prose}`
        ),
        path: `/rooms/${slug}`,
        image: ogImage,
    });
}

export default async function RoomDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    await ensureRoomTypeMinOccupancyColumn();

    const { slug } = await params;

    const room = await db.query.roomTypes.findFirst({
        where: eq(roomTypes.slug, slug),
    });

    if (!room) {
        notFound();
    }

    const roomName = formatRoomName(room.name);

    // Dynamic images from DB
    const roomImages = room.images && room.images.length > 0
        ? room.images.map((src, index) => ({ id: index + 1, alt: `${roomName} view ${index + 1}`, src }))
        : [
            { id: 1, alt: 'Main room view', src: `/images/rooms/${slug}-1.jpg` },
            { id: 2, alt: 'Bathroom', src: `/images/rooms/${slug}-2.jpg` },
            { id: 3, alt: 'Balcony view', src: `/images/rooms/${slug}-3.jpg` },
            { id: 4, alt: 'Room amenities', src: `/images/rooms/${slug}-4.jpg` },
            { id: 5, alt: 'Room detail', src: `/images/rooms/${slug}-5.jpg` },
        ];

    const details = [
        { label: 'Size', value: `${room.size} sq ft` },
        { label: 'Occupancy', value: `${room.maxGuests} Guests` },
        { label: 'Bed', value: room.bedType || 'King Bed' },
        { label: 'View', value: 'Lake View' }, // Defaulting since view is not in DB schema yet
        { label: 'Check-in', value: '2:00 PM' },
        { label: 'Check-out', value: '11:00 AM' },
    ];

    // Map amenities to features structure expected by AmenitiesGrid
    const features = (room.amenities || []).map(amenity => ({
        icon: '✨', // Default icon
        title: amenity,
        description: 'Premium amenity included'
    }));

    return (
        <main className="min-h-screen bg-[var(--surface-cream)] font-sans selection:bg-[var(--text-dark)] selection:text-white pb-40 md:pb-0 pt-0 md:pt-8">
            <JsonLd
                data={[
                    hotelRoomSchema({
                        name: roomName,
                        slug,
                        description: room.description || room.shortDescription,
                        image: room.featuredImage || room.images?.[0],
                        // basePrice is stored in paise.
                        price: room.basePrice ? Math.round(room.basePrice / 100) : null,
                        maxOccupancy: room.maxGuests,
                        sizeSqft: room.size,
                    }),
                    breadcrumbSchema([
                        { name: 'Rooms & Suites', path: '/rooms' },
                        { name: roomName, path: `/rooms/${slug}` },
                    ]),
                ]}
            />

            {/* Booking Search Bar */}
            <section className="md:sticky md:top-[var(--site-header-height,80px)] z-40 max-w-[1400px] mx-auto md:px-6 md:mb-6 md:pt-4 pointer-events-none md:pointer-events-auto">
                <div className="md:pointer-events-auto">
                    <StickyBookingBar basePrice={room.basePrice} roomSlug={slug} />
                </div>
            </section>

            {/* Title Section (Above Grid) */}
            <section className="pt-6 pb-6 px-6 md:px-12 max-w-[1400px] mx-auto">
                <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-[var(--text-dark)] mb-1">
                    {roomName}
                </h1>
                <p className="text-lg text-[#59544D] font-light">
                    {room.shortDescription || 'Experience luxury in the heart of Alappuzha'}
                </p>
            </section>

            {/* Hero Grid - Fixed variable name */}
            <RoomHero images={roomImages} />

            {/* Content Blocks */}
            <RoomContent
                title="" // Title is now above grid
                tagline="" // Tagline above grid
                description={room.description || ''}
                details={details}
                amenities={features}
            />





            {/* FAQ Section */}
            <RoomFAQ />

            {/* Final Booking CTA */}
            <BookingCTA
                roomName={roomName}
                basePrice={room.basePrice}
                roomSlug={slug}
            />

            <PlanYourVisit topic="rooms" />
        </main>
    );
}
