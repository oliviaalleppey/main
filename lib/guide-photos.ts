import { db } from "@/lib/db";
import { galleryImages } from "@/lib/db/schema";
import { and, asc, eq } from "drizzle-orm";
import type { Guide } from "@/lib/guides";

/**
 * Photos for guide pages, taken from the hotel's own gallery.
 *
 * We only have photos of the property, so a guide gets a photo at the top only
 * when the property is the subject (rooms, dining, spa, events). Guides about
 * the wider area (temples, Kuttanad, beaches) show property photos only in the
 * "Stay at Finishing Point" strip, so no photo ever claims to show somewhere it
 * does not.
 */
export type PhotoTopic = "rooms" | "dining" | "wellness" | "events" | "property";

export type GuidePhoto = { url: string; alt: string; caption: string };

/** Outlets that are not open yet; their photos stay out of guides. */
const NOT_OPEN = /club 9|kaayal|oak room/i;

const TOPIC_FILTER: Record<PhotoTopic, (title: string, tabs: string[]) => boolean> = {
    rooms: (title, tabs) => tabs.includes("rooms") && !/bathroom|powder/i.test(title),
    dining: (_title, tabs) => tabs.includes("dining"),
    wellness: (title) => /wellness|spa|gym|pool/i.test(title),
    events: (title) => /grandball|forum|board room/i.test(title),
    property: (title) => /hero|lobby|pathway/i.test(title),
};

const CAPTION: Record<PhotoTopic, string> = {
    rooms: "Rooms and suites at Olivia Alleppey",
    dining: "Dining at Olivia Alleppey",
    wellness: "Spa, gym and pool at Olivia Alleppey",
    events: "Event spaces at Olivia Alleppey",
    property: "Olivia Alleppey, Finishing Point, Punnamada",
};

/** Which photos suit a guide, and whether the property is its subject. */
export function photoTopic(guide: Guide): { topic: PhotoTopic; featured: boolean } {
    const slug = guide.slug;
    const has = (re: RegExp) => re.test(slug);

    if (has(/wedding|corporate|business|conference/)) return { topic: "events", featured: true };
    if (has(/ayurveda|spa|yoga|wellness|staycation|rainy-day/)) return { topic: "wellness", featured: true };
    if (has(/food|sadya|karimeen|dining/)) return { topic: "dining", featured: true };
    if (
        has(/honeymoon|anniversary|romantic|family|toddlers|elderly|where-to-stay|luxury-hotel|houseboat-vs-resort|weekend/)
    ) {
        return { topic: "rooms", featured: true };
    }
    if (has(/finishing-point|morning-on-punnamada|nehru-trophy-boat-race-stay/)) {
        return { topic: "property", featured: true };
    }
    // Everything else is about the area, not the hotel.
    return { topic: "property", featured: false };
}

type Row = { title: string | null; imageUrl: string; tabs: string[] | null };

function hash(text: string): number {
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
    return h;
}

/** Up to `count` photos for a topic, chosen by slug so a guide keeps the same ones. */
export async function getGuidePhotos(slug: string, topic: PhotoTopic, count: number): Promise<GuidePhoto[]> {
    let rows: Row[] = [];
    try {
        rows = await db
            .select({ title: galleryImages.title, imageUrl: galleryImages.imageUrl, tabs: galleryImages.tabs })
            .from(galleryImages)
            .where(and(eq(galleryImages.category, "gallery"), eq(galleryImages.isActive, true)))
            .orderBy(asc(galleryImages.sortOrder));
    } catch (error) {
        console.error("[guide-photos] could not load gallery images:", error);
        return [];
    }

    const matching = rows.filter((row) => {
        const title = row.title ?? "";
        return !NOT_OPEN.test(title) && TOPIC_FILTER[topic](title, row.tabs ?? []);
    });
    if (matching.length === 0) return [];

    // Rotate from a slug-based start so different guides do not all show the same first photo.
    const start = hash(slug) % matching.length;
    const picked: Row[] = [];
    for (let i = 0; i < Math.min(count, matching.length); i++) {
        picked.push(matching[(start + i) % matching.length]);
    }

    return picked.map((row) => {
        const title = (row.title ?? "").trim();
        // Names like "Hero 2" or "Pathway" say nothing; use the topic caption instead.
        const descriptive = title.length > 0 && !/^(hero|pathway|olivia lobby)\b/i.test(title) && !/\d/.test(title);
        return {
            url: row.imageUrl,
            alt: descriptive ? `${title} at Olivia Alleppey, Alappuzha` : `${CAPTION[topic]}`,
            caption: CAPTION[topic],
        };
    });
}
