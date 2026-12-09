import type { Guide } from "./guides";

/**
 * "Stay at Olivia" guides: reasons and occasions to stay, written to rank for
 * the searches that come before a booking. Claims stay general; ask the team
 * for current prices and availability.
 */
export const STAY_GUIDES: Guide[] = [
    {
        slug: "where-to-stay-in-alleppey",
        category: "Stay at Olivia",
        title: "Where to Stay in Alleppey: Areas and Options",
        h1: "Where to Stay in Alleppey",
        description:
            "Where to stay in Alleppey: the lakeshore at Punnamada, the town centre, the beach and a houseboat. Which area suits which kind of trip.",
        intro:
            "Alleppey is small, but where you stay changes your trip. These are the main choices.",
        sections: [
            {
                heading: "On the lakeshore at Punnamada",
                paragraphs: [
                    "Punnamada is where the Nehru Trophy Boat Race finishes and where many cruises begin. Staying here puts you at the water with views of the lake, away from the town traffic. Olivia Alleppey is at Finishing Point, Punnamada.",
                ],
            },
            {
                heading: "In the town centre",
                paragraphs: [
                    "Good for markets, canals and budget stays, but busier and further from open water.",
                ],
            },
            {
                heading: "At the beach or on a houseboat",
                paragraphs: [
                    "Beach stays suit short seaside breaks. A houseboat gives a night on the water but fewer comforts than a hotel.",
                ],
            },
        ],
        faqs: [
            {
                question: "Which area is best for first-time visitors?",
                answer: "The Punnamada lakeshore, for water views and easy access to cruises.",
            },
            {
                question: "Can I do both a hotel and a houseboat?",
                answer: "Yes. Many guests stay in a hotel and take a day cruise, or add one night on a boat.",
            },
        ],
        updated: "2026-12-10",
        cta: { label: "See rooms and suites", href: "/rooms" },
    },
    {
        slug: "how-to-choose-a-luxury-hotel-in-alleppey",
        category: "Stay at Olivia",
        title: "How to Choose a Luxury Hotel in Alleppey",
        h1: "How to Choose a Luxury Hotel in Alleppey",
        description:
            "What to look for in a luxury hotel in Alleppey: water views, location, rooms, spa, dining, service and honest reviews. A checklist before you book.",
        intro:
            "Star ratings vary widely across Alleppey. A short checklist helps you separate genuine luxury from a good photo.",
        sections: [
            {
                heading: "Location and views",
                paragraphs: [
                    "Check the map. A hotel on the lakeshore is quite different from one in the town. Ask whether your room has a lake view or looks at a car park.",
                ],
            },
            {
                heading: "Rooms and facilities",
                paragraphs: [
                    "Look for room sizes, a balcony if you want one, a pool, a spa and several places to eat. Recent photos and reviews matter more than the brochure.",
                ],
            },
            {
                heading: "Booking direct",
                paragraphs: [
                    "Compare the hotel's own site with booking sites. Direct bookings often come with the hotel's best rates and easier changes.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is a 5-star hotel worth it in Alleppey?",
                answer: "If you value space, service and a pool, yes. Otherwise a smaller guesthouse can also work.",
            },
            {
                question: "Should I trust ratings on booking sites?",
                answer: "Use them as a guide and read recent reviews, not just the score.",
            },
        ],
        updated: "2027-01-01",
        publishAt: "2027-01-01T09:00:00+05:30",
        cta: { label: "View our rooms", href: "/rooms" },
    },
    {
        slug: "alleppey-ayurveda-and-spa-guide",
        category: "Stay at Olivia",
        title: "Ayurveda and Spa in Alleppey: A Guide",
        h1: "Ayurveda and Spa Treatments in Alleppey",
        description:
            "A guide to Ayurveda and spa treatments in Alleppey: abhyanga, shirodhara, how long to book and what to know before your first session at Olivia Alleppey.",
        intro:
            "Ayurveda is Kerala's traditional system of medicine, and a treatment is a natural fit for a stay on the backwaters.",
        sections: [
            {
                heading: "Common treatments",
                paragraphs: [
                    "Abhyanga is a full-body oil massage. Shirodhara is a stream of warm oil poured on the forehead. Longer programmes such as panchakarma are cleansing courses taken over several days under supervision.",
                ],
            },
            {
                heading: "How long to book",
                paragraphs: [
                    "A single treatment takes about an hour. If you want a more thorough experience, plan a few days. Book ahead in peak season.",
                ],
            },
            {
                heading: "Before your session",
                paragraphs: [
                    "Tell the therapist about any health conditions, pregnancy or allergies. Avoid heavy meals just before. Olivia Alleppey has a spa, a fitness centre and an indoor atrium pool.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is Ayurveda safe for everyone?",
                answer: "Not always. Speak to a doctor first if you are pregnant or have a medical condition.",
            },
            {
                question: "Can I book a treatment on arrival?",
                answer: "Often, but it is better to book ahead, especially in the busy season.",
            },
        ],
        updated: "2026-12-18",
        publishAt: "2026-12-18T09:00:00+05:30",
        cta: { label: "Explore wellness", href: "/wellness" },
    },
    {
        slug: "destination-wedding-in-alleppey",
        category: "Stay at Olivia",
        title: "Destination Wedding in Alleppey: A Planning Guide",
        h1: "Planning a Destination Wedding in Alleppey",
        description:
            "Plan a destination wedding in Alleppey: venues, backwater settings, guest rooms, catering and the best season. A guide from Olivia Alleppey.",
        intro:
            "Alleppey offers a setting few cities can: backwater views, mild winter weather and a venue that can host hundreds. This guide covers the basics.",
        sections: [
            {
                heading: "Choosing the season",
                paragraphs: [
                    "November to February has the best weather. It is also the busiest, so book your date and rooms as early as you can.",
                ],
            },
            {
                heading: "Venue and rooms",
                paragraphs: [
                    "Olivia Alleppey has backwater-facing lawns and a Grand Ballroom for up to 550 guests. Block rooms for family and out-of-town guests early.",
                ],
            },
            {
                heading: "Planning support",
                paragraphs: [
                    "Ask for a site visit and a dedicated planner. Confirm catering, decor, licences, music timings and a plan for rain before you commit.",
                ],
            },
        ],
        faqs: [
            {
                question: "How far ahead should I book?",
                answer: "Six to twelve months for peak-season dates is sensible.",
            },
            {
                question: "Can I hold both indoor and outdoor ceremonies?",
                answer: "Yes. Ask about the lawns and the ballroom, and plan an indoor fallback.",
            },
        ],
        updated: "2026-12-10",
        cta: { label: "Explore weddings", href: "/wedding" },
    },
    {
        slug: "corporate-offsite-in-alleppey",
        category: "Stay at Olivia",
        title: "Corporate Offsite and Conference in Alleppey",
        h1: "Hosting a Corporate Offsite in Alleppey",
        description:
            "Host a corporate offsite or conference in Alleppey: venues, capacity, team activities on the backwaters and tips for planning. From Olivia Alleppey.",
        intro:
            "A change of setting helps teams think. Alleppey combines meeting space with the kind of downtime that makes an offsite worthwhile.",
        sections: [
            {
                heading: "Meeting spaces",
                paragraphs: [
                    "Olivia Alleppey offers a Grand Ballroom seating up to 550, divisible meeting rooms, a board room and a poolside venue. Match the room to your format: theatre, classroom or round tables.",
                ],
            },
            {
                heading: "Beyond the agenda",
                paragraphs: [
                    "A backwater cruise, a cookery session or a morning of yoga turns a work trip into team time. Leave room in the schedule.",
                ],
            },
            {
                heading: "Planning checklist",
                paragraphs: [
                    "Confirm headcount, equipment, catering, accommodation and transfers. Share your run-of-show early so the team can plan.",
                ],
            },
        ],
        faqs: [
            {
                question: "How many people can you host?",
                answer: "Our ballroom seats up to 550. Smaller rooms suit workshops and board meetings.",
            },
            {
                question: "Can you arrange team activities?",
                answer: "Yes. Talk to the events team about cruises and other options.",
            },
        ],
        updated: "2027-01-15",
        publishAt: "2027-01-15T09:00:00+05:30",
        cta: { label: "Explore events", href: "/conference-events" },
    },
    {
        slug: "alleppey-staycation-pool-and-spa",
        category: "Stay at Olivia",
        title: "An Alleppey Staycation: Pool, Spa and Slow Days",
        h1: "A Slow Staycation in Alleppey",
        description:
            "A staycation in Alleppey built around the pool, spa and lakeside dining. How to plan one or two quiet nights with minimal travel.",
        intro:
            "Not every trip needs an itinerary. A night or two at a lakeside hotel, with a pool and a spa, can be the whole plan.",
        sections: [
            {
                heading: "Build the day around rest",
                paragraphs: [
                    "Start late, swim, book one treatment and have a long lunch. Keep the afternoon free.",
                ],
            },
            {
                heading: "Add one outing",
                paragraphs: [
                    "A sunset boat ride on the lake is enough. It gives you the backwaters without a full day's effort.",
                ],
            },
            {
                heading: "Who it suits",
                paragraphs: [
                    "Couples, friends who want to catch up and anyone who needs a pause. Olivia Alleppey has an indoor atrium pool, a spa, a fitness centre and 24-hour in-room dining.",
                ],
            },
        ],
        faqs: [
            {
                question: "How many nights for a staycation?",
                answer: "One or two nights is enough.",
            },
            {
                question: "Is in-room dining available?",
                answer: "Yes, 24 hours a day at Olivia Alleppey.",
            },
        ],
        updated: "2027-01-20",
        publishAt: "2027-01-20T09:00:00+05:30",
        cta: { label: "Book a room", href: "/rooms" },
    },
    {
        slug: "alleppey-anniversary-stay",
        category: "Stay at Olivia",
        title: "An Anniversary Stay in Alleppey",
        h1: "Celebrating an Anniversary in Alleppey",
        description:
            "Plan an anniversary in Alleppey: a lake-view suite, a private cruise, a couples' spa treatment and a dinner to remember. Ideas and booking tips.",
        intro:
            "A quiet place by the water is a good setting for an anniversary. These ideas keep it simple and personal.",
        sections: [
            {
                heading: "Pick the room",
                paragraphs: [
                    "Choose a lake-view room or suite, ideally with a balcony. Tell reservations it is an anniversary so we can note it.",
                ],
            },
            {
                heading: "Plan one special thing",
                paragraphs: [
                    "A private sunset cruise or a couples' spa treatment. One well-planned moment beats a packed schedule.",
                ],
            },
            {
                heading: "Dinner",
                paragraphs: [
                    "Ask the restaurant about a quiet table and any special menu or cake. Book ahead for peak evenings.",
                ],
            },
        ],
        faqs: [
            {
                question: "Can you arrange a cake or flowers?",
                answer: "Contact reservations in advance and we will help where we can.",
            },
            {
                question: "How many nights should we stay?",
                answer: "Two nights gives time for a cruise, the spa and a slow dinner.",
            },
        ],
        updated: "2027-02-03",
        publishAt: "2027-02-03T09:00:00+05:30",
        cta: { label: "See suites", href: "/rooms" },
    },
    {
        slug: "alleppey-with-elderly-parents",
        category: "Stay at Olivia",
        title: "Alleppey with Elderly Parents: A Comfortable Plan",
        h1: "Visiting Alleppey with Elderly Parents",
        description:
            "Travelling to Alleppey with elderly parents: accessible rooms, gentle cruises, short days and comfortable stays. A practical plan for a slow, easy trip.",
        intro:
            "Alleppey is a gentle destination for older travellers, as long as you plan for comfort and a slower pace.",
        sections: [
            {
                heading: "Choose the room carefully",
                paragraphs: [
                    "Ask about lift access, room position and bathroom layout. A room close to the restaurant and the lobby saves walking.",
                ],
            },
            {
                heading: "Keep days short",
                paragraphs: [
                    "One outing a day, with rest in between. A short cruise or a visit to a temple is plenty.",
                ],
            },
            {
                heading: "Practical tips",
                paragraphs: [
                    "Carry medicines, avoid midday heat and book transfers. Let the hotel know of any dietary needs in advance.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is Alleppey easy for older travellers?",
                answer: "Yes, with short outings and a comfortable base.",
            },
            {
                question: "Can the hotel arrange transport?",
                answer: "Contact reservations and we can help arrange transfers.",
            },
        ],
        updated: "2027-02-12",
        publishAt: "2027-02-12T09:00:00+05:30",
        cta: { label: "Plan your stay", href: "/contact" },
    },
    {
        slug: "alleppey-rainy-day-things-to-do",
        category: "Stay at Olivia",
        title: "Rainy Day Things to Do in Alleppey",
        h1: "What to Do in Alleppey When It Rains",
        description:
            "Rainy day ideas in Alleppey: spa treatments, a long lunch, a temple visit, a museum or a quiet cruise between showers. Plans that make the most of the rain.",
        intro:
            "Rain in Alleppey comes in bursts. With a few indoor plans in reserve, a wet day can be the best part of the trip.",
        sections: [
            {
                heading: "Indoors",
                paragraphs: [
                    "Book a spa or Ayurvedic treatment, swim in an indoor pool or enjoy a long meal at a restaurant. A fitness centre helps if you need to move.",
                ],
            },
            {
                heading: "Between showers",
                paragraphs: [
                    "Temples, churches and a quick walk by the lake are easy to fit into dry spells. Carry an umbrella.",
                ],
            },
            {
                heading: "A rainy-day cruise",
                paragraphs: [
                    "A covered boat on the backwaters in light rain is a quiet, atmospheric experience. Ask the operator before you go.",
                ],
            },
        ],
        faqs: [
            {
                question: "Does rain cancel cruises?",
                answer: "Heavy rain can. Light rain usually does not.",
            },
            {
                question: "What should I pack for rain?",
                answer: "A light rain jacket or umbrella, quick-drying clothes and waterproof footwear.",
            },
        ],
        updated: "2027-02-26",
        publishAt: "2027-02-26T09:00:00+05:30",
        cta: { label: "Explore wellness", href: "/wellness" },
    },
];
