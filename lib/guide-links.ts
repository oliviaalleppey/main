import { liveGuides, type Guide } from "@/lib/guides";

/**
 * Which guides to feature on which page, in priority order. Slugs that are not
 * live yet (scheduled or expired) are skipped, and evergreen guides fill any
 * gap, so a page always shows a few links and never a dead one.
 */
export type GuideTopic = "rooms" | "dining" | "wellness" | "wedding" | "events";

const TOPIC_GUIDES: Record<GuideTopic, string[]> = {
    rooms: [
        "where-to-stay-in-alleppey",
        "lake-view-hotel-in-alleppey",
        "alleppey-honeymoon-guide",
        "alleppey-family-stay",
        "alleppey-houseboat-vs-resort",
        "how-to-choose-a-luxury-hotel-in-alleppey",
        "alleppey-anniversary-stay",
    ],
    dining: ["alleppey-food-guide", "kerala-sadya-guide", "story-karimeen-the-pearl-spot-of-the-backwaters"],
    wellness: [
        "alleppey-ayurveda-and-spa-guide",
        "alleppey-yoga-and-wellness-ideas",
        "alleppey-staycation-pool-and-spa",
        "alleppey-in-monsoon",
    ],
    wedding: [
        "destination-wedding-in-alleppey",
        "alleppey-wedding-guest-guide",
        "best-time-to-visit-alleppey",
        "alleppey-in-december",
    ],
    events: [
        "corporate-offsite-in-alleppey",
        "alleppey-for-business-travellers",
        "kochi-airport-to-alleppey",
        "destination-wedding-in-alleppey",
    ],
};

/** Always-live guides that fill the list when the topical ones are not published yet. */
const EVERGREEN = [
    "things-to-do-in-alleppey",
    "best-time-to-visit-alleppey",
    "alleppey-3-day-itinerary",
    "kochi-airport-to-alleppey",
];

export function guidesForTopic(topic: GuideTopic, count = 4): Guide[] {
    const live = liveGuides();
    const bySlug = new Map(live.map((guide) => [guide.slug, guide]));
    const picked: Guide[] = [];
    for (const slug of [...TOPIC_GUIDES[topic], ...EVERGREEN]) {
        const guide = bySlug.get(slug);
        if (guide && !picked.includes(guide)) picked.push(guide);
        if (picked.length === count) break;
    }
    return picked;
}

export type ServiceLink = { label: string; href: string; blurb: string };

const SERVICES: Record<string, ServiceLink> = {
    rooms: { label: "Rooms & Suites", href: "/rooms", blurb: "Lake-view rooms and suites at Finishing Point, Punnamada." },
    dining: { label: "Dining", href: "/dining", blurb: "Finishing Point, in-room dining and the pool lounge." },
    wellness: { label: "Spa & Wellness", href: "/wellness", blurb: "Ayurvedic therapies, the spa and the indoor atrium pool." },
    wedding: { label: "Weddings", href: "/wedding", blurb: "Backwater-facing lawns and a Grand Ballroom for 550 guests." },
    events: { label: "Conference & Events", href: "/conference-events", blurb: "A Grand Ballroom, meeting rooms, a board room and a poolside venue." },
    contact: { label: "Contact & Reservations", href: "/contact", blurb: "Ask the reservations team about dates and transfers." },
};

/** The hotel pages that go with a guide, for the "On our site" links under it. */
export function servicePagesFor(guide: Guide): ServiceLink[] {
    const slug = guide.slug;
    const has = (re: RegExp) => re.test(slug);
    let keys: string[];
    if (has(/wedding/)) keys = ["wedding", "rooms", "events"];
    else if (has(/corporate|business|conference/)) keys = ["events", "rooms", "dining"];
    else if (has(/ayurveda|spa|yoga|wellness|staycation|rainy-day/)) keys = ["wellness", "rooms", "dining"];
    else if (has(/food|sadya|karimeen/)) keys = ["dining", "rooms", "wellness"];
    else if (has(/airport|train|getting-around|munnar|thekkady/)) keys = ["rooms", "contact", "dining"];
    else keys = ["rooms", "dining", "wellness"];
    return keys.map((key) => SERVICES[key]);
}
