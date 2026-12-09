/**
 * Destination guides: long-form pages that target the searches travellers make
 * before they pick a hotel ("things to do in Alleppey", "Nehru Trophy Boat Race
 * stay"). Content lives here so the page, sitemap and structured data share one
 * source.
 *
 * Keep claims general and checkable. Event dates and distances change, so the
 * copy tells readers to confirm them instead of stating a fixed figure.
 */

import { PLAN_GUIDES } from "./guides-plan";
import { NATURE_GUIDES } from "./guides-nature";
import { CULTURE_GUIDES } from "./guides-culture";
import { STAY_GUIDES } from "./guides-stay";
import { MORE_GUIDES } from "./guides-more";
import { STORY_GUIDES } from "./guides-stories";

export type GuideCategory = "Plan your trip" | "Backwaters & nature" | "Culture & food" | "Stay at Olivia" | "Stories";

export const GUIDE_CATEGORIES: GuideCategory[] = [
    "Plan your trip",
    "Backwaters & nature",
    "Culture & food",
    "Stay at Olivia",
    "Stories",
];

export type GuideSection = { heading: string; paragraphs: string[] };

export type Guide = {
    slug: string;
    /** Page title, without the brand (the layout template adds it). */
    title: string;
    /** On-page H1. */
    h1: string;
    /** Snippet text, already under ~158 characters. */
    description: string;
    intro: string;
    sections: GuideSection[];
    faqs: { question: string; answer: string }[];
    /** ISO date, used in Article schema and the sitemap. */
    updated: string;
    /** Where the closing call-to-action points. */
    cta: { label: string; href: string };
    /**
     * Optional ISO timestamp (with offset) after which the guide is gone: it
     * 404s and drops out of the guides index and the sitemap. For event pages.
     */
    expires?: string;
    /**
     * Optional ISO timestamp (with offset) before which the guide is hidden. Lets a
     * batch of posts be written up front and go live a few at a time.
     */
    publishAt?: string;
    /** Group on the guides index and "more guides" links. Defaults to "Plan your trip". */
    category?: GuideCategory;
};

/** Categories for the original guides, which predate the `category` field. */
const LEGACY_CATEGORY: Record<string, GuideCategory> = {
    "nehru-trophy-boat-race-stay": "Culture & food",
    "alleppey-houseboat-vs-resort": "Stay at Olivia",
    "new-years-eve-in-alleppey": "Stay at Olivia",
    "alleppey-honeymoon-guide": "Stay at Olivia",
    "alleppey-family-stay": "Stay at Olivia",
};

const CORE_GUIDES: Guide[] = [
    {
        slug: "nehru-trophy-boat-race-stay",
        title: "Nehru Trophy Boat Race: Where to Stay",
        h1: "Where to Stay for the Nehru Trophy Boat Race",
        description:
            "Stay beside the Nehru Trophy Boat Race finishing point in Alappuzha. Lake-view rooms at Olivia Alleppey, Punnamada, with tips on booking and getting there.",
        intro:
            "The Nehru Trophy Boat Race is the biggest day in Alappuzha's calendar: snake boats with over a hundred rowers racing down Punnamada Lake while thousands watch from the banks. Olivia Alleppey stands at Finishing Point, Punnamada, the stretch of shore where the race ends.",
        sections: [
            {
                heading: "About the race",
                paragraphs: [
                    "The Nehru Trophy Boat Race is a snake-boat (chundan vallam) regatta held on Punnamada Lake in Alappuzha, usually in August. Village crews train for months, and the heats build to a final at the finishing point.",
                    "The date is set each year by the organisers and can move with the monsoon and the state calendar, so confirm it with the Nehru Trophy Boat Race Society or Kerala Tourism before you book travel.",
                ],
            },
            {
                heading: "Why the location matters",
                paragraphs: [
                    "Race day closes roads and fills the town. Staying at Finishing Point, Punnamada, means you are already at the lakeshore instead of crossing a crowded town to reach it.",
                    "Our lake-view rooms and suites look over the Punnamada backwaters. Ask the reservations team which rooms have the best view of the water on your dates.",
                ],
            },
            {
                heading: "Booking tips",
                paragraphs: [
                    "Rooms near the race sell out first, so book as soon as the date is announced and keep your plans flexible until it is confirmed.",
                    "Arrive the day before. Traffic into Alappuzha on race day is slow, and a night in place saves you the queue.",
                    "Expect a heat: it is monsoon season, so carry rain cover, and plan indoor time at the spa or the restaurants between heats.",
                ],
            },
            {
                heading: "How race day unfolds",
                paragraphs: [
                    "Gates to the viewing areas open in the morning, and the first heats begin around midday. Heats narrow the field until the final, which is held near the finishing point on Punnamada Lake. Between races, crews, officials and spectators move along the bank, and there is a festival atmosphere with music, food stalls and flag-waving crowds. Plan to be in place before the first heats, since access roads fill quickly.",
                    "A hotel at the finishing point lets you step out, watch, and step back in for lunch, a rest or a shower, which is hard to do from a seat in the stands. If you are not staying at the lake, ask how you will get to and from the viewing area when roads close.",
                ],
            },
            {
                heading: "What to carry on the day",
                paragraphs: [
                    "Carry a hat, sun cream, a light rain cover and a bottle of water, since the day can swing between strong sun and a sudden shower. Keep your phone and camera in a waterproof pouch. Wear shoes that can get wet, and carry small cash for stalls. If you are bringing children, plan breaks, shade and a meeting point in case of crowds.",
                ],
            },
            {
                heading: "Beyond the race",
                paragraphs: [
                    "The days around the race are a good time to see the town. Visit the old canals and markets, take a canoe through a village canal, and try the local food. Many hotels extend their programmes around race weekend, with special dining and entertainment. Ask what is on, and book a spa treatment for the day after, when the crowds have gone.",
                ],
            },
            {
                heading: "Choosing your dates",
                paragraphs: [
                    "Arrive the day before the race and leave the day after if you can. Early arrival avoids race-day traffic, and a later departure avoids the rush home. If the race falls on a Saturday, as it often does, expect the whole weekend to be busy, and book transfers in advance.",
                ],
            },
        ],
        faqs: [
            {
                question: "When is the Nehru Trophy Boat Race?",
                answer:
                    "It is usually held in August on Punnamada Lake, Alappuzha. The exact date is announced each year, so check with the organisers or Kerala Tourism before booking.",
            },
            {
                question: "Where is Olivia Alleppey in relation to the race?",
                answer:
                    "Olivia Alleppey is at Finishing Point, Punnamada, Alappuzha, on the lakeshore where the Nehru Trophy Boat Race finishes.",
            },
            {
                question: "How early should I book a room for race weekend?",
                answer:
                    "As early as you can once the date is confirmed. Rooms near Punnamada are in highest demand around the race.",
            },
            {
                question: "Can I watch the race from the hotel?",
                answer:
                    "From a hotel on the shore near the finishing point you may see part of the race from the waterfront. For a full view, tickets for the stands are available through the organisers.",
            },
            {
                question: "Is it suitable for children?",
                answer:
                    "Yes, with shade, water and a plan for crowds. Noise from the crowds can be loud, so bring ear protection for small children if needed.",
            },
            {
                question: "What if it rains?",
                answer:
                    "Races usually continue in light rain. Heavy rain or high water can delay or change the schedule. Keep your plans flexible.",
            },
        ],
        updated: "2026-10-24",
        cta: { label: "View lake-view rooms", href: "/rooms" },
    },
    {
        slug: "things-to-do-in-alleppey",
        title: "Things to Do in Alleppey: A Local Guide",
        h1: "Things to Do in Alleppey",
        description:
            "The best things to do in Alleppey: backwater cruises, Alappuzha and Marari beaches, Kuttanad, Pathiramanal and more, from a hotel on Punnamada Lake.",
        intro:
            "Alleppey, officially Alappuzha, is a town built around water: canals, lagoons and the broad Vembanad Lake. Most visitors arrive for a backwater cruise, and it is worth doing, but the town and the countryside around it have enough to fill three or four days. This guide lists the best things to do, grouped by the kind of day you want, with practical notes on timing and getting around.",
        sections: [
            {
                heading: "Cruise the backwaters",
                paragraphs: [
                    "A backwater cruise is the reason most people come, and there are three main ways to do it. A houseboat, or kettuvallam, covers the open lake and the larger canals and can be hired for a few hours, a day or overnight. A motorboat is faster and cheaper but less atmospheric. A small canoe, often poled by a local boatman, reaches the narrow village canals that a houseboat cannot enter, and is the best way to see daily life up close.",
                    "Many visitors do a houseboat in the morning and a canoe in the late afternoon. Agree the route, the length and what is included before you set off.",
                ],
            },
            {
                heading: "Beaches and the old town",
                paragraphs: [
                    "Alappuzha Beach has a long stretch of sand, an old pier and a lighthouse, and is at its best around sunset. The sea can be rough, so swim only where it is advised. Marari Beach, a short drive north, is quieter and suits a long walk or a slow afternoon.",
                    "The town centre has canals, markets and old warehouses left from the days when Alappuzha was a busy trading port. An hour or two on foot gives a feel for everyday life that a cruise does not.",
                ],
            },
            {
                heading: "Kuttanad and the countryside",
                paragraphs: [
                    "Kuttanad, the rice-growing region around Alleppey, is farmed below sea level behind earth bunds, which is unusual in India. A bicycle ride or a boat trip through the canals shows the paddy fields, small houses and coconut palms side by side. The fields are greenest after planting and golden near harvest.",
                    "Early morning is the best time, when it is cool and birds are active along the canal banks.",
                ],
            },
            {
                heading: "Temples, churches and heritage",
                paragraphs: [
                    "The Sree Krishna temple at Ambalappuzha, a short drive south of town, is known across Kerala for its palpayasam, a sweet rice and milk offering. Mannarasala, near Haripad, is a forest temple dedicated to the serpent deity. To the north, St. Andrew's Basilica at Arthunkal is a well-known pilgrimage church by the sea. Krishnapuram Palace, near Kayamkulam, is a restored royal home known for a large mural.",
                    "Dress modestly, remove your shoes where required and check opening hours. Some temple areas are open only to Hindus, so follow signs and ask staff if you are unsure.",
                ],
            },
            {
                heading: "Islands, birds and boat races",
                paragraphs: [
                    "Pathiramanal is a small island on Vembanad Lake, reached by boat and known for its birdlife. Kumarakom, about an hour away, has a bird sanctuary that is best in the cooler months. If you visit in August, the Nehru Trophy Boat Race on Punnamada Lake is the biggest event of the year, and the Champakulam Moolam boat race, usually in June or July, is older and more traditional. Dates are set each year, so confirm them before you plan.",
                ],
            },
            {
                heading: "Eat and unwind",
                paragraphs: [
                    "Try Kerala fish curry, karimeen (pearl spot) and appam with stew. Karimeen pollichathu, fish marinated in spices and cooked in banana leaf, is the local favourite. Kuttanad duck roast is a regional speciality, and puttu with kadala curry is a classic breakfast.",
                    "After a day out, a spa or Ayurvedic treatment is a good way to reset. Olivia Alleppey has a spa, an indoor atrium pool, a fitness centre and several restaurants at Finishing Point, Punnamada.",
                ],
            },
            {
                heading: "How to plan your days",
                paragraphs: [
                    "Two nights covers a cruise and the main sights. Three or four nights lets you add Kuttanad, a temple or two and the beaches at a gentler pace. Keep the middle of the day free for rest, since it is hot and humid, and book cruises in advance from December to February.",
                ],
            },
            {
                heading: "Sunset, sunrise and the lakeshore",
                paragraphs: [
                    "Punnamada Lake, by the Finishing Point, has open views over the water, and the shore is a pleasant place to walk at either end of the day. At dawn, a mist often sits on the lake, fishermen cast their nets and the first houseboats move out. At sunset, the sky turns gold and boats head home. Both are free and need only a little planning.",
                    "If you want a quieter sunset, Marari Beach to the north is calmer than the town beach, and a small boat on Vembanad Lake in the late afternoon is the most memorable way to see it.",
                ],
            },
            {
                heading: "Things to do in the rain",
                paragraphs: [
                    "Rain comes in bursts, especially from June to September. Keep the spa, a long lunch and a temple or museum visit in reserve, and take a boat ride between showers. A light rain on the backwaters can be atmospheric, but heavy rain can stop sailing, so ask the operator on the morning.",
                ],
            },
        ],
        faqs: [
            {
                question: "How many days do you need in Alleppey?",
                answer:
                    "Two nights covers a backwater cruise and the main sights. Three or four nights lets you add Kuttanad, the beaches and temples at a slower pace.",
            },
            {
                question: "What is the best way to see the Alleppey backwaters?",
                answer:
                    "A houseboat for a full day or overnight, or a small canoe for narrow village canals. Many visitors do one of each.",
            },
            {
                question: "Is Alleppey worth visiting?",
                answer:
                    "Yes. It is one of Kerala's most popular destinations for the backwaters and works well as a base for two to four days.",
            },
            {
                question: "What is the best time of day for a cruise?",
                answer:
                    "Early morning and late afternoon, when it is cooler and the light is soft.",
            },
            {
                question: "Can I visit Alleppey on a day trip from Kochi?",
                answer:
                    "You can, but the drive is about two hours each way. A night in Alleppey is far more relaxing.",
            },
            {
                question: "What should I do first?",
                answer:
                    "Book a cruise and a room, then fill in the rest. Those two sell out first.",
            },
        ],
        updated: "2026-10-24",
        cta: { label: "Plan your stay", href: "/rooms" },
    },
    {
        slug: "best-time-to-visit-alleppey",
        title: "Best Time to Visit Alleppey: Season Guide",
        h1: "Best Time to Visit Alleppey",
        description:
            "When to visit Alleppey (Alappuzha): November to February for cool weather, the monsoon for lower rates, and August for the Nehru Trophy Boat Race.",
        intro:
            "The best time to visit Alleppey depends on what you want from the trip. The backwaters are beautiful all year, but the weather, the crowds and the prices change a lot with the season. This guide explains each season, with notes on festivals and boat races, so you can choose the months that suit you.",
        sections: [
            {
                heading: "The short answer",
                paragraphs: [
                    "October to March is the best season: dry, comfortable and calm on the water. December to February is the peak, with the best weather and the highest prices. If you prefer fewer people, lower rates and a green landscape, the monsoon months can work, and the pre-monsoon summer is quiet but hot.",
                ],
            },
            {
                heading: "October to November: the season begins",
                paragraphs: [
                    "The rains ease in October and the countryside is lush and green. You may still get showers, especially in the evenings, since the northeast monsoon brings some rain to Kerala in October and November. Crowds are thinner than in December, rooms are easier to book and rates are often lower. It is a good time for a relaxed trip if you can accept a little rain.",
                ],
            },
            {
                heading: "December to February: peak season",
                paragraphs: [
                    "Days are warm and dry, mornings are cooler and the backwaters are at their calmest. It is the best time for long cruises, cycling in Kuttanad and sunset on the lake. It is also the busiest, especially around Christmas and New Year, so book rooms and cruises well ahead. Many hotels host special evenings at the end of December, and rooms for those dates sell out first.",
                ],
            },
            {
                heading: "March to May: summer",
                paragraphs: [
                    "It gets hot and humid, so plan outdoor activities for early morning and late afternoon and keep the middle of the day for the pool, the spa or a long lunch. The trade-off is fewer visitors and often better value. School holidays bring families, so weekends can be busy. Late in the season you may see short thunderstorms that cool the air.",
                ],
            },
            {
                heading: "June to September: the monsoon",
                paragraphs: [
                    "The southwest monsoon brings heavy rain, usually from early June, and the landscape turns a deep green. Some cruises pause or run shorter in bad weather, so keep your plans flexible. Many Ayurvedic centres promote the monsoon as the traditional season for treatments. Rates are often lower than in peak season, and the Nehru Trophy Boat Race in August is a strong reason to visit during the rains.",
                ],
            },
            {
                heading: "Festivals and events",
                paragraphs: [
                    "The Champakulam Moolam boat race is usually in June or July, the Nehru Trophy Boat Race in August, and Onam in August or September. Christmas and New Year fall in the peak season. Dates vary each year, so check with the organisers or Kerala Tourism. Rooms near the races fill early.",
                ],
            },
            {
                heading: "How to choose",
                paragraphs: [
                    "For the best weather, choose December to February and book early. For value and quiet, try October, November or March. For green landscapes and Ayurveda, consider the monsoon, but go with flexible plans and a hotel with a spa and a pool.",
                ],
            },
            {
                heading: "Weather in a nutshell",
                paragraphs: [
                    "Alleppey is warm all year, with temperatures usually in the high twenties to low thirties Celsius, and humidity is high. The difference between seasons is mostly rain: the dry months are comfortable for outdoor plans, the summer is hotter and the monsoon is wet. Always check the forecast a few days before you travel, since patterns vary from year to year.",
                ],
            },
            {
                heading: "Month-by-month snapshot",
                paragraphs: [
                    "October and November: green, occasional showers, thinner crowds. December and January: dry, cool mornings, busiest. February: still dry and pleasant, a little quieter. March: warming up, good value. April and May: hot and humid, quiet. June and July: heavy monsoon, very green, lower rates. August: the Nehru Trophy Boat Race and Onam season. September: rain eases, and the season starts to turn.",
                    "These are general patterns, and the exact weather changes from year to year.",
                ],
            },
            {
                heading: "Booking tips for each season",
                paragraphs: [
                    "In peak season, book rooms and cruises as early as you can and be ready to pay more. In the shoulder months, you can book closer to the date and ask about offers. In the monsoon, keep your plans flexible, choose a hotel with a spa and a pool, and confirm cruises on the day.",
                ],
            },
        ],
        faqs: [
            {
                question: "What is the best month to visit Alleppey?",
                answer:
                    "December and January have the best weather, but they are also the busiest and most expensive. November and February are a good balance.",
            },
            {
                question: "Is Alleppey worth visiting in the monsoon?",
                answer:
                    "Yes, for green scenery, lower rates and Ayurveda, if you are flexible. Heavy rain can affect cruises.",
            },
            {
                question: "Is Alleppey too hot in summer?",
                answer:
                    "March to May is hot and humid. Plan around the heat and use the pool and spa in the afternoon.",
            },
            {
                question: "When is the Nehru Trophy Boat Race?",
                answer:
                    "Usually in August on Punnamada Lake. The exact date is set each year.",
            },
            {
                question: "When should I book for December?",
                answer:
                    "As early as you can. Rooms and cruises fill quickly in the second half of the month.",
            },
            {
                question: "Is it better to visit in the dry season?",
                answer:
                    "For long cruises, beaches and cycling, yes. For green scenery, lower prices and Ayurveda, the monsoon has its own appeal.",
            },
        ],
        updated: "2026-10-24",
        cta: { label: "Check availability", href: "/rooms" },
    },
    {
        slug: "alleppey-houseboat-vs-resort",
        title: "Houseboat or Backwater Resort in Alleppey?",
        h1: "Alleppey Houseboat vs Backwater Resort",
        description:
            "Houseboat or resort in Alleppey? Compare comfort, cost, privacy and flexibility, and see how to combine a lakeside hotel stay with a backwater cruise.",
        intro:
            "The first question for most Alleppey trips is where to sleep. A houseboat is the classic choice, but a lakeside resort or hotel has its own advantages. Many travellers do both.",
        sections: [
            {
                heading: "The houseboat",
                paragraphs: [
                    "You drift through the backwaters with meals cooked on board. It is memorable and quiet, but space is limited, air-conditioning and power depend on the boat, and routes are restricted to certain waters.",
                    "Cruise hours and overnight rules vary by operator and season, so ask what is included.",
                ],
            },
            {
                heading: "The resort or hotel",
                paragraphs: [
                    "A hotel gives you more space, reliable air-conditioning, a pool, a spa and several restaurants, and is easier for families, long stays and travellers who want flexibility.",
                    "You can still go out on the water: day cruises leave from the lakeshore, and you return to a proper room at night.",
                ],
            },
            {
                heading: "The best of both",
                paragraphs: [
                    "A common plan is one night on a houseboat and the rest at a hotel. Olivia Alleppey is on the Punnamada lakeshore, where houseboats and shikara boats operate, so a cruise is easy to add to a stay.",
                    "Our team can help arrange a cruise. Contact reservations when you book.",
                ],
            },
            {
                heading: "Comfort and space",
                paragraphs: [
                    "A resort or hotel room is larger, cooler and quieter than a houseboat cabin, with a proper bathroom, reliable air conditioning, a wardrobe and a bed that is the same every night. A houseboat is a small floating home: the rooms are compact, the power comes from a generator and the air conditioning often runs only for part of the night. If comfort is your priority, a hotel wins. If novelty is your priority, a houseboat does.",
                ],
            },
            {
                heading: "Food and facilities",
                paragraphs: [
                    "A hotel has several restaurants, a pool, a spa and a gym, plus staff available at all hours. A houseboat has a cook, a small kitchen and set meals, usually Kerala home cooking, which many guests count among the best food of their trip. If you like choice and flexibility, choose a hotel. If you like a single, excellent home-cooked meal at the water's edge, choose a houseboat.",
                ],
            },
            {
                heading: "Cost and value",
                paragraphs: [
                    "Houseboats are priced by the boat and by the hour or night, and prices vary widely by season and by the size and quality of the boat. Hotels price by the room. For two people, a day cruise on a houseboat plus a night in a hotel is often better value than a night on a houseboat, since you see the same water and sleep in more comfort.",
                ],
            },
            {
                heading: "A sensible way to combine both",
                paragraphs: [
                    "Many guests book a hotel for the whole stay and add a day cruise on a houseboat, usually from morning to late afternoon, with lunch on board. Others add one night on a houseboat in the middle of a longer stay. Both give you the experience of the boat without the compromise of sleeping on it for every night.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is a houseboat better than a hotel in Alleppey?",
                answer:
                    "It depends on what you want. A houseboat is the iconic experience; a hotel offers more space, facilities and flexibility. Many guests combine a night on a houseboat with the rest of the stay at a hotel.",
            },
            {
                question: "Can I arrange a backwater cruise from Olivia Alleppey?",
                answer:
                    "Yes. Contact our reservations team when booking and we can help arrange a cruise.",
            },
            {
                question: "Is a houseboat or a resort better for families?",
                answer:
                    "A resort is usually easier with children because of the pool, space and dining choices. A day cruise adds the boat experience.",
            },
            {
                question: "Can I do both?",
                answer:
                    "Yes. A hotel stay with a day cruise, or one houseboat night inside a longer hotel stay, is a popular combination.",
            },
            {
                question: "Is a houseboat night worth it?",
                answer:
                    "It is memorable, but think about heat, space and mosquitoes. Many guests find a day cruise enough.",
            },
        ],
        updated: "2026-10-24",
        cta: { label: "See rooms and suites", href: "/rooms" },
    },
    {
        slug: "new-years-eve-in-alleppey",
        title: "New Year's Eve in Alleppey: Masquerade",
        h1: "New Year's Eve in Alleppey",
        description:
            "Celebrate New Year's Eve in Alleppey at the Grand Masquerade, Olivia Alleppey, 31 December. Gala evening, room packages and how to book.",
        intro:
            "Alleppey is at its best at the turn of the year: cool, dry weather and the backwaters at their calmest. On 31 December, Olivia Alleppey hosts the Grand Masquerade, a gala New Year's Eve on the Alleppey backwaters.",
        sections: [
            {
                heading: "The Grand Masquerade, 31 December",
                paragraphs: [
                    "The Grand Masquerade is a themed New Year's Eve gala at Olivia Alleppey, Alappuzha. Guests are invited to come masked and dressed for the evening.",
                    "Visiting guests who are not staying can book a gala pass for the evening. Staying guests book a room package that includes the gala.",
                ],
            },
            {
                heading: "Staying for the night",
                paragraphs: [
                    "The room package covers one room for the night of 31 December, with the room price included. The package starts at \u20b949,999 plus 18% GST per room, and add-ons are available for additional guests and children.",
                    "Rooms are limited and are sold online. Book directly on this site to see what is still available for your party.",
                ],
            },
            {
                heading: "Planning your trip",
                paragraphs: [
                    "New Year week is peak season in Kerala. Book your room early, and allow extra travel time on the roads into Alappuzha on the 31st.",
                    "If you are staying more nights, the days around the 31st are good for a backwater cruise or a spa treatment.",
                ],
            },
        ],
        faqs: [
            {
                question: "Where can I celebrate New Year's Eve in Alleppey?",
                answer:
                    "Olivia Alleppey hosts the Grand Masquerade gala on 31 December in Alappuzha, Kerala, with room packages for staying guests and gala passes for visiting guests.",
            },
            {
                question: "How do I book the Grand Masquerade?",
                answer:
                    "Book online on oliviaalleppey.com. Staying guests choose a room package; visiting guests can book a gala pass.",
            },
            {
                question: "What does the room package cost?",
                answer:
                    "The package starts at \u20b949,999 plus 18% GST per room for the night of 31 December, room price included.",
            },
            {
                question: "Is there a dress code?",
                answer:
                    "Guests are invited to come masked and in evening wear. A mask is part of the theme, so bring your own or pick one up before you travel.",
            },
            {
                question: "Can children attend?",
                answer:
                    "Yes. There are add-ons for children aged 6 to 11 and for little ones under 6, and a young guest gala pass for visiting children aged 6 to 11.",
            },
            {
                question: "Can I attend the gala without staying at the hotel?",
                answer:
                    "Yes. Visiting guests can book a gala evening pass for a couple or a single guest.",
            },
            {
                question: "Is Alleppey a good place to spend New Year's Eve?",
                answer:
                    "Yes. December has cool, dry weather and calm backwaters, and a stay combines a gala night with cruises, beaches and spa time.",
            },
            {
                question: "How far is Alleppey from Kochi airport?",
                answer:
                    "Roughly 80 to 90 km by road, about two to two and a half hours by car. See our Kochi airport to Alleppey guide.",
            },
            {
                question: "What if I want to stay more than one night?",
                answer:
                    "You can book additional nights around the 31st through the normal booking page, subject to availability.",
            },
        ],
        updated: "2026-10-24",
        cta: { label: "Book the 31st Night", href: "/" },
        // Event page: it comes down at noon IST on 1 January 2027, after the night.
        expires: "2027-01-01T12:00:00+05:30",
    },
    {
        slug: "kochi-airport-to-alleppey",
        title: "Kochi Airport to Alleppey: How to Get There",
        h1: "Getting from Kochi Airport to Alleppey",
        description:
            "How to travel from Cochin International Airport to Alleppey (Alappuzha): taxi, train and bus options, journey time and tips for reaching Punnamada.",
        intro:
            "Cochin International Airport (COK) is the main gateway to Alleppey. It is roughly 80 to 90 kilometres away, and the journey takes around two to two and a half hours by road, depending on traffic and the time of day. There are several ways to make the trip, from a pre-booked taxi to a train from Ernakulam. This guide explains each, with tips for tired travellers arriving after a long flight.",
        sections: [
            {
                heading: "By taxi: the simplest option",
                paragraphs: [
                    "A pre-booked taxi is the easiest way to reach Alleppey. The driver meets you at arrivals and takes you to the hotel door, and you never have to handle luggage on a train. The journey takes about two to two and a half hours. Traffic is heavier on weekday mornings and evenings and in the peak season from December to February, so allow extra time.",
                    "Our reservations team can help arrange a pick-up if you share your flight details. Agree on the fare before you travel, or ask for a prepaid taxi at the airport.",
                ],
            },
            {
                heading: "By train from Ernakulam",
                paragraphs: [
                    "If you prefer the train, take a taxi or the airport bus to Ernakulam, the main railway junction in Kochi, then a train to Alappuzha station. The train takes a little over an hour, and Alappuzha is on the coastal line between Ernakulam and Thiruvananthapuram.",
                    "Alappuzha station is a short taxi or auto-rickshaw ride from Punnamada. Check timings on the Indian Railways website, as they change by season, and book ahead on busy days.",
                ],
            },
            {
                heading: "By bus",
                paragraphs: [
                    "State and private buses run between Ernakulam and Alappuzha. They are cheap but slower and less comfortable with luggage. They suit light travellers on a budget, and not guests arriving late at night.",
                ],
            },
            {
                heading: "Arriving late at night",
                paragraphs: [
                    "If your flight lands late, pre-book a taxi and tell the hotel your arrival time. Most hotels, including ours, can check you in late. Avoid arranging transport at the airport with strangers, and use official or pre-booked taxis.",
                ],
            },
            {
                heading: "Before you go",
                paragraphs: [
                    "Keep the hotel's number handy, carry some cash and download an offline map. If you are visiting in the peak season, book your taxi in advance, since demand is high at the airport. If you are also visiting Kochi, consider a night there before Alleppey to recover from your flight.",
                ],
            },
            {
                heading: "What the road is like",
                paragraphs: [
                    "The route runs south from Kochi along the coast, passing through towns, bridges and stretches of paddy and backwater. It is a main road, with trucks, buses and many junctions, so average speeds are lower than the distance suggests. Drivers who know the route can avoid the worst bottlenecks, which is another reason to use a taxi arranged through your hotel.",
                    "If you are prone to travel sickness, sit at the front and break the journey with a stop. Carry water and a snack.",
                ],
            },
            {
                heading: "Costs and what to expect",
                paragraphs: [
                    "Taxi fares depend on the vehicle, the season and the time of day. Ask for a fixed price in advance and check what is included, such as tolls and waiting time. Trains and buses are much cheaper, but you will pay in time and effort if you have luggage. For a family or a group, a taxi is usually the better value once you add up the cost of individual tickets and local transfers.",
                ],
            },
            {
                heading: "Planning your arrival day",
                paragraphs: [
                    "Try to arrive in Alleppey by mid-afternoon, so you have time to rest, take a short walk or boat ride by the lake and eat a relaxed dinner. If your flight arrives in the early hours, ask the hotel about early check-in, or about a day-use arrangement so you can rest before the room is ready. For departures, allow at least four hours before an international flight and three before a domestic one, since the road to the airport can be slow.",
                ],
            },
        ],
        faqs: [
            {
                question: "How far is Alleppey from Kochi airport?",
                answer:
                    "Roughly 80 to 90 km by road, about two to two and a half hours by car.",
            },
            {
                question: "Does Olivia Alleppey arrange airport transfers?",
                answer:
                    "Contact our reservations team with your flight details and we can help arrange a transfer.",
            },
            {
                question: "Is the train a good option from the airport?",
                answer:
                    "It works if you travel light and are happy to change at Ernakulam. A taxi is easier with luggage or a late arrival.",
            },
            {
                question: "Which airport is nearer, Kochi or Trivandrum?",
                answer:
                    "Kochi is nearer, at roughly two hours. Trivandrum is three to four hours away.",
            },
            {
                question: "Can I check in late?",
                answer:
                    "Tell the hotel your arrival time. Most hotels can check you in late with notice.",
            },
            {
                question: "What is the best time to travel from the airport?",
                answer:
                    "Mid-morning and early afternoon avoid the heaviest weekday traffic. Late evening is quieter but tiring after a long flight.",
            },
            {
                question: "Are there prepaid taxis at the airport?",
                answer:
                    "Prepaid taxi services usually operate at arrivals, but confirm at the airport. Pre-booking through your hotel is also an option.",
            },
            {
                question: "Can I stop on the way?",
                answer:
                    "Yes. Fort Kochi and Kumarakom are common stops if you have time. Tell your driver when you book.",
            },
            {
                question: "How much luggage can a taxi carry?",
                answer:
                    "A standard sedan fits two large bags and a few small ones. Tell the driver your luggage and group size when you book, so they send a larger car if needed.",
            },
        ],
        updated: "2026-10-24",
        cta: { label: "Plan your stay", href: "/contact" },
    },
    {
        slug: "alleppey-honeymoon-guide",
        title: "Alleppey Honeymoon Guide: Where to Stay",
        h1: "A Honeymoon in Alleppey",
        description:
            "Plan an Alleppey honeymoon: lake-view suites, a private backwater cruise, spa couples treatments and candlelit dining on the Punnamada lakeshore.",
        intro:
            "Quiet water, long evenings and very little to organise: the Alleppey backwaters suit a honeymoon well, especially as one stop on a longer Kerala trip.",
        sections: [
            {
                heading: "Where to stay",
                paragraphs: [
                    "Choose a room with a view of the water. Our lake-view rooms and suites at Punnamada look over the backwaters, and the suites give you extra space and a private balcony.",
                    "Tell reservations it is a honeymoon when you book, and we can note it for your stay.",
                ],
            },
            {
                heading: "What to do",
                paragraphs: [
                    "Spend a morning on a small boat through village canals, and an evening watching the light on Vembanad Lake.",
                    "A spa treatment for two is a good way to slow down after a few days of travel.",
                ],
            },
            {
                heading: "How long to stay",
                paragraphs: [
                    "Two or three nights is enough for the cruise, the spa and time to do nothing. Pair it with Munnar or Thekkady for a fuller Kerala itinerary.",
                ],
            },
            {
                heading: "A three-night honeymoon plan",
                paragraphs: [
                    "Night one: arrive, settle in and take a short sunset boat ride on the lake, then a quiet dinner. Night two: a morning canoe ride through the village canals, a long lunch, a couples' spa treatment in the afternoon and dinner by the water. Night three: a slow morning, Marari Beach or the Ambalappuzha temple, and a farewell dinner. The plan leaves space to do nothing, which is the point of a honeymoon.",
                ],
            },
            {
                heading: "Choosing the room",
                paragraphs: [
                    "A lake-view room or suite gives you the view and the quiet. A balcony adds a private place for tea in the morning and a drink in the evening. Ask about room position, noise and privacy, and tell the team that it is your honeymoon so they can note it. At Olivia Alleppey, you can ask about the lake-view balcony suites and the Boat Race Suite.",
                ],
            },
            {
                heading: "When to go",
                paragraphs: [
                    "December to February is the best weather and also the busiest. October, November and March are quieter and often better value. The monsoon is green and romantic in its own way, and a good time for couples' Ayurvedic treatments, but keep your plans flexible.",
                ],
            },
            {
                heading: "Combining Alleppey with other places",
                paragraphs: [
                    "Many couples pair Alleppey with Munnar for tea hills, Thekkady for spice country or Kochi for culture. End the trip by the water, so you finish with rest instead of long drives. If you are flying out of Kochi, allow about two hours by road from Alleppey, plus time at the airport.",
                ],
            },
        ],
        faqs: [
            {
                question: "How many nights should we spend in Alleppey on a honeymoon?",
                answer: "Two or three nights is ideal, combined with hill stations such as Munnar.",
            },
            {
                question: "Which rooms suit couples best?",
                answer:
                    "Rooms and suites with a lake view. See the rooms page for balcony and suite options.",
            },
            {
                question: "Is Alleppey good for a honeymoon?",
                answer:
                    "Yes, for the quiet, the water and the long evenings. It suits couples who want rest more than activity.",
            },
            {
                question: "Should we stay on a houseboat?",
                answer:
                    "A night on a houseboat is memorable, but many couples prefer a hotel for comfort and a day cruise for the boat.",
            },
            {
                question: "How do I tell the hotel it is our honeymoon?",
                answer:
                    "Mention it when you book or contact reservations, and we will note it for your stay.",
            },
        ],
        updated: "2026-10-24",
        cta: { label: "See suites", href: "/rooms" },
    },
    {
        slug: "alleppey-family-stay",
        title: "Alleppey with Family and Kids: A Stay Guide",
        h1: "Alleppey with Family and Kids",
        description:
            "Visiting Alleppey with children? Family rooms, pool time, gentle backwater cruises and kid-friendly dining at Olivia Alleppey, Punnamada.",
        intro:
            "Alleppey works well for families: short boat rides, open space and a relaxed pace. A hotel base with a pool and family rooms keeps the days easy.",
        sections: [
            {
                heading: "Room and space",
                paragraphs: [
                    "Our Canal View Superior Family room is designed for families. Check the rooms page for sizes and how many guests each room sleeps.",
                ],
            },
            {
                heading: "Things children enjoy",
                paragraphs: [
                    "A short canoe or boat ride through the canals, time in the pool and a walk on Alappuzha Beach at sunset are usually the highlights.",
                    "Houseboat cruises can be long for small children, so a half-day cruise is a good starting point.",
                ],
            },
            {
                heading: "Practical tips",
                paragraphs: [
                    "Carry sun protection and insect repellent, especially in the evening near water.",
                    "Ask reservations about extra beds and children's meals when you book.",
                ],
            },
            {
                heading: "Keeping children happy",
                paragraphs: [
                    "Children enjoy the water most, so plan a short boat ride on the first afternoon and a longer one later. Keep days short, with a rest after lunch and pool time in the afternoon. Carry snacks and water, hats and sun cream, and a change of clothes. A hotel with a pool and a restaurant that serves plain food makes everything easier.",
                ],
            },
            {
                heading: "Rooms and layout",
                paragraphs: [
                    "Ask about family rooms, connecting rooms and extra beds. A room close to the restaurant and the pool saves walking, and a balcony is a good place for a quiet moment while children nap. Check the age policy for extra beds, and ask about cots in advance.",
                ],
            },
            {
                heading: "Activities by age",
                paragraphs: [
                    "Toddlers like pool time and short boat rides. Primary-age children enjoy canoe rides, watching birds and fishing boats, and cycling on quiet roads. Teenagers often like a longer cruise, a cooking session or a trip to the beach. Match each outing to the youngest child's energy and plan the day around it.",
                ],
            },
            {
                heading: "Safety on the water",
                paragraphs: [
                    "Insist on life jackets that fit, keep children seated and supervised on boats and avoid swimming in the lake. Use a hotel pool with a lifeguard or close supervision. Apply sun cream often and keep children hydrated, since the heat and humidity tire them quickly.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is Alleppey suitable for young children?",
                answer:
                    "Yes, with shorter boat trips and a hotel base with a pool. Keep days light and avoid midday heat.",
            },
            {
                question: "Does Olivia Alleppey have family rooms?",
                answer: "Yes. See the Canal View Superior Family room on the rooms page.",
            },
            {
                question: "What is the best age to bring children?",
                answer:
                    "Any age works with planning. Older children enjoy the activities more, while toddlers need slower days.",
            },
            {
                question: "Are cots available?",
                answer:
                    "Ask the hotel in advance, and confirm any age or charge for extra beds.",
            },
            {
                question: "Is the food child-friendly?",
                answer:
                    "Plain rice, dal, appam and fruit are easy choices, and restaurants can adjust spice levels.",
            },
        ],
        updated: "2026-10-24",
        cta: { label: "View family rooms", href: "/rooms" },
    },
];

export const GUIDES: Guide[] = [
    ...CORE_GUIDES.map((guide) => ({ ...guide, category: guide.category ?? LEGACY_CATEGORY[guide.slug] ?? "Plan your trip" })),
    ...PLAN_GUIDES,
    ...NATURE_GUIDES,
    ...CULTURE_GUIDES,
    ...STAY_GUIDES,
    ...MORE_GUIDES,
    ...STORY_GUIDES,
];

/** False before a guide's `publishAt` and after its `expires`. */
export function isGuideLive(guide: Guide, now: Date = new Date()): boolean {
    const t = now.getTime();
    if (guide.publishAt && t < new Date(guide.publishAt).getTime()) return false;
    if (guide.expires && t >= new Date(guide.expires).getTime()) return false;
    return true;
}

/** Guides that should still be shown, linked and listed in the sitemap. */
export function liveGuides(now: Date = new Date()): Guide[] {
    return GUIDES.filter((guide) => isGuideLive(guide, now));
}

/** A guide by slug, or undefined if it does not exist or has expired. */
export function getGuide(slug: string): Guide | undefined {
    const guide = GUIDES.find((g) => g.slug === slug);
    return guide && isGuideLive(guide) ? guide : undefined;
}
