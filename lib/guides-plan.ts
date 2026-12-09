import type { Guide } from "./guides";

/**
 * "Plan your trip" guides: itineraries, seasons, getting there, practical tips.
 * Keep claims general and checkable; timings and distances are approximate and
 * the copy tells readers to confirm them.
 */
export const PLAN_GUIDES: Guide[] = [
    {
        slug: "alleppey-2-day-itinerary",
        category: "Plan your trip",
        title: "Alleppey 2-Day Itinerary",
        h1: "A 2-Day Itinerary for Alleppey",
        description:
            "Two days in Alleppey: a backwater cruise, Alappuzha Beach at sunset, local food and a slow evening by the lake. A simple plan from Olivia Alleppey, Punnamada.",
        intro:
            "Two days is enough to see the best of Alleppey without rushing. This plan keeps the days light: one big backwater outing, one slower day, and good food in between.",
        sections: [
            {
                heading: "Day 1: arrive and get on the water",
                paragraphs: [
                    "Check in by early afternoon and take a late-afternoon boat ride on Punnamada Lake or through the village canals. The light is softest in the last two hours before sunset.",
                    "Have dinner at a restaurant that serves Kerala fish dishes, such as karimeen pollichathu or fish curry with appam.",
                ],
            },
            {
                heading: "Day 2: backwaters, beach and a slow finish",
                paragraphs: [
                    "Spend the morning on a canoe or houseboat cruise. Smaller boats reach narrow canals where you can watch village life at close range.",
                    "After lunch, visit Alappuzha Beach and its pier, then return for a spa treatment or time by the pool before you leave.",
                ],
            },
            {
                heading: "Tips for a two-day stay",
                paragraphs: [
                    "Book the cruise in advance in peak season (December to February). Carry sun protection and water, and wear shoes you can take off easily when boarding.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is two days enough for Alleppey?",
                answer: "Yes, for the main backwater experience and the beach. Add a night if you want Kuttanad, temples or a slower pace.",
            },
            {
                question: "What should I book in advance?",
                answer: "Cruises and rooms, especially between December and February and around major festivals.",
            },
        ],
        updated: "2026-12-10",
        cta: { label: "Plan your stay", href: "/rooms" },
    },
    {
        slug: "alleppey-3-day-itinerary",
        category: "Plan your trip",
        title: "Alleppey 3-Day Itinerary",
        h1: "A 3-Day Itinerary for Alleppey",
        description:
            "Three days in Alleppey: backwaters, Kuttanad paddy fields, Alappuzha and Marari beaches, a temple visit and spa time. A relaxed plan from Punnamada.",
        intro:
            "Three days lets you add the countryside and a temple or two to the backwaters and beach. Here is a balanced plan with room to rest.",
        sections: [
            {
                heading: "Day 1: the lake and the town",
                paragraphs: [
                    "Arrive, settle in and take a sunset boat ride on Punnamada Lake. In the evening, walk the town centre if you like canals and old warehouses, or simply stay in and eat well.",
                ],
            },
            {
                heading: "Day 2: backwaters and Kuttanad",
                paragraphs: [
                    "Take a full-day or half-day cruise through the canals of Kuttanad, where rice is grown below sea level. Stop in a village for lunch if your boat operator offers it.",
                    "Cycling or walking along the paddy bunds in the late afternoon is a good, quiet way to end the day.",
                ],
            },
            {
                heading: "Day 3: beach, temple and spa",
                paragraphs: [
                    "Visit Marari Beach in the morning when it is quiet, or Alappuzha Beach later in the day. The Ambalappuzha temple, known for its palpayasam offering, is a short drive south.",
                    "Finish with an Ayurvedic or spa treatment before the journey home.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is three days too long for Alleppey?",
                answer: "No. Three days lets you do a long cruise, visit Kuttanad and the beaches, and still rest.",
            },
            {
                question: "Can I combine Alleppey with other places?",
                answer: "Yes. Kumarakom, Kochi, Munnar and Thekkady are all common additions on a Kerala trip.",
            },
        ],
        updated: "2026-12-10",
        cta: { label: "See rooms and suites", href: "/rooms" },
    },
    {
        slug: "alleppey-weekend-getaway",
        category: "Plan your trip",
        title: "Alleppey Weekend Getaway from Kochi and Bengaluru",
        h1: "An Alleppey Weekend Getaway",
        description:
            "Plan a weekend in Alleppey: how to get there from Kochi, Bengaluru and Chennai, what to do in 48 hours and where to stay on Punnamada Lake.",
        intro:
            "Alleppey is an easy weekend break from Kochi and a popular long weekend from Bengaluru, Chennai and Coimbatore. The trick is to arrive early and keep the plan short.",
        sections: [
            {
                heading: "Getting there",
                paragraphs: [
                    "From Kochi it is a drive of roughly two hours. From elsewhere, most people fly into Cochin International Airport or take a train to Alappuzha station, then a short taxi to Punnamada.",
                    "Check train timings and flight schedules before you book, as they change by season.",
                ],
            },
            {
                heading: "What to fit into 48 hours",
                paragraphs: [
                    "One backwater cruise, one beach evening and one slow, long meal cover most of what people come for. Resist the urge to add more.",
                ],
            },
            {
                heading: "Why a lakeside hotel helps",
                paragraphs: [
                    "On a short trip, travel time is the enemy. A hotel on the lakeshore means you step out to the water instead of crossing town, which gives you back an hour on each day.",
                ],
            },
        ],
        faqs: [
            {
                question: "Which day should I arrive?",
                answer: "Friday evening or Saturday morning. Weekends fill quickly from December to February, so book ahead.",
            },
            {
                question: "Is a weekend enough?",
                answer: "For one cruise, the beach and good food, yes. Plan three nights if you also want Kuttanad or a day trip.",
            },
        ],
        updated: "2026-12-16",
        publishAt: "2026-12-16T09:00:00+05:30",
        cta: { label: "Check availability", href: "/rooms" },
    },
    {
        slug: "alleppey-in-december",
        category: "Plan your trip",
        title: "Alleppey in December: Weather, Crowds and Events",
        h1: "Alleppey in December",
        description:
            "Visiting Alleppey in December: dry, pleasant weather, peak-season crowds, Christmas and New Year plans and how to book a room and a cruise early.",
        intro:
            "December is the start of Alleppey's peak season. The weather is dry and comfortable, the backwaters are calm, and everyone else has the same idea, so plan ahead.",
        sections: [
            {
                heading: "Weather and what to expect",
                paragraphs: [
                    "Days are warm and mornings are cooler, with little rain. It is the best season for long cruises and for walking in the paddy fields.",
                    "Expect busier roads and fuller hotels, especially in the last two weeks of the month.",
                ],
            },
            {
                heading: "Christmas and New Year",
                paragraphs: [
                    "Christmas is widely celebrated in Kerala, with churches lit up and special services. Many hotels host a New Year's Eve evening, and rooms for that night sell out first.",
                ],
            },
            {
                heading: "How to book",
                paragraphs: [
                    "Book rooms and cruises as early as you can for December dates. Keep flexible on the day of arrival if you can, as midweek is easier to confirm than weekends.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is December a good time to visit Alleppey?",
                answer: "Yes. It is one of the best months, with dry weather and calm water, but also one of the busiest.",
            },
            {
                question: "Do I need to book a houseboat in advance in December?",
                answer: "Yes. Cruises and rooms fill quickly in the second half of the month.",
            },
        ],
        updated: "2026-12-10",
        cta: { label: "Book your stay", href: "/rooms" },
    },
    {
        slug: "alleppey-in-monsoon",
        category: "Plan your trip",
        title: "Alleppey in the Monsoon: Is It Worth Visiting?",
        h1: "Alleppey in the Monsoon",
        description:
            "Is Alleppey worth visiting in the monsoon? Green paddy fields, lower rates, Ayurveda season and the Nehru Trophy Boat Race, plus what to pack and avoid.",
        intro:
            "The monsoon, roughly June to September, turns Alleppey intensely green and slows everything down. It is not for everyone, but some travellers prefer it.",
        sections: [
            {
                heading: "What the monsoon is like",
                paragraphs: [
                    "Rain comes in heavy spells with dry breaks in between. The paddy fields and canal banks are at their greenest, and the crowds are thinner.",
                    "Some boat services slow down or pause in bad weather, so keep your plans flexible.",
                ],
            },
            {
                heading: "Why people come anyway",
                paragraphs: [
                    "Many Ayurvedic centres promote the monsoon as the traditional season for treatments, when the body is thought to respond best. Rates for rooms are also often lower than in peak season.",
                    "The Nehru Trophy Boat Race, usually in August, is a major reason to visit during the rains.",
                ],
            },
            {
                heading: "What to pack",
                paragraphs: [
                    "Bring a light rain jacket or umbrella, quick-drying clothes and shoes you do not mind getting wet. Plan indoor time at the spa and restaurants between showers.",
                ],
            },
        ],
        faqs: [
            {
                question: "Are backwater cruises available in the monsoon?",
                answer: "Usually yes, but operators may cancel in heavy rain. Ask before you book and keep a spare day.",
            },
            {
                question: "Is the monsoon cheaper?",
                answer: "Room rates are often lower than in peak season, except around the boat race.",
            },
        ],
        updated: "2027-02-24",
        publishAt: "2027-02-24T09:00:00+05:30",
        cta: { label: "View rooms", href: "/rooms" },
    },
    {
        slug: "alleppey-in-summer",
        category: "Plan your trip",
        title: "Alleppey in Summer (March to May)",
        h1: "Alleppey in Summer",
        description:
            "Visiting Alleppey from March to May: hot, humid weather, quieter hotels, early-morning cruises and how to plan around the heat and the first showers.",
        intro:
            "Summer, from March to May, is hot and humid in Alleppey. It is quieter and often better value, but you will need to plan around the heat.",
        sections: [
            {
                heading: "Planning around the heat",
                paragraphs: [
                    "Do outdoor things early in the morning or after four in the afternoon, and keep the middle of the day for the pool, the spa or a long lunch.",
                    "Carry water, wear light cotton and use sun protection on the water, where there is little shade.",
                ],
            },
            {
                heading: "Why summer can work",
                paragraphs: [
                    "There are fewer visitors, rooms are easier to get and school holidays bring families, so a hotel with a pool becomes the centre of the day.",
                ],
            },
            {
                heading: "Pre-monsoon showers",
                paragraphs: [
                    "Late in the season you may get short thunderstorms in the evening. They cool things down, and the sunsets afterwards can be spectacular.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is Alleppey too hot in April?",
                answer: "It is hot and humid. Early-morning and late-afternoon activities, plus a pool, make it manageable.",
            },
            {
                question: "Is it a good time for families?",
                answer: "Yes, with a pool and air-conditioned rooms. School holidays make weekends busier.",
            },
        ],
        updated: "2027-02-15",
        publishAt: "2027-02-15T09:00:00+05:30",
        cta: { label: "See family rooms", href: "/rooms" },
    },
    {
        slug: "alleppey-onam-season",
        category: "Plan your trip",
        title: "Alleppey During Onam: Festival Guide",
        h1: "Alleppey During Onam",
        description:
            "Visit Alleppey during Onam: the sadya feast, pookalam flower carpets, boat races and why you should book early. A guide to Kerala's harvest festival.",
        intro:
            "Onam is Kerala's harvest festival, usually in August or September. In Alleppey it comes with boat races, flower carpets and a feast on a banana leaf.",
        sections: [
            {
                heading: "What Onam is",
                paragraphs: [
                    "Onam is celebrated across Kerala by people of all communities. Homes make pookalam, intricate flower designs on the floor, and families share the sadya, a multi-course vegetarian meal.",
                    "The exact dates follow the Malayalam calendar, so check them for the year you plan to travel.",
                ],
            },
            {
                heading: "Boat races and events",
                paragraphs: [
                    "Boat races are held across the backwaters during and around Onam, including the Nehru Trophy Boat Race on Punnamada Lake in August.",
                ],
            },
            {
                heading: "Booking tips",
                paragraphs: [
                    "Rooms around Onam and the boat race fill early. Book as soon as dates are announced, and expect some shops and services to close on the main festival days.",
                ],
            },
        ],
        faqs: [
            {
                question: "When is Onam?",
                answer: "Usually in August or September, depending on the Malayalam calendar. Check the dates each year.",
            },
            {
                question: "Where can I try an Onam sadya?",
                answer: "Many restaurants and hotels offer a sadya on festival days. Ask ahead, as seats are limited.",
            },
        ],
        updated: "2027-03-03",
        publishAt: "2027-03-03T09:00:00+05:30",
        cta: { label: "Book early", href: "/rooms" },
    },
    {
        slug: "alleppey-travel-tips",
        category: "Plan your trip",
        title: "Alleppey Travel Tips for First-Time Visitors",
        h1: "Alleppey Travel Tips for First-Timers",
        description:
            "Practical Alleppey travel tips: when to go, how many days, what to book ahead, getting around, what to wear and common mistakes to avoid on your first visit.",
        intro:
            "Alleppey is easy to enjoy, but a few simple choices make a big difference. These are the tips we give first-time guests.",
        sections: [
            {
                heading: "Before you go",
                paragraphs: [
                    "Visit between October and March for the best weather. Book rooms and cruises ahead for December to February and for festival weekends.",
                    "Two to three nights is the sweet spot. Fewer feels rushed, and more is easy if you add day trips.",
                ],
            },
            {
                heading: "On the ground",
                paragraphs: [
                    "Auto-rickshaws and taxis are the easiest way around town. Agree on a fare or insist on the meter before you set off.",
                    "Dress for heat and humidity: light cotton, a hat and sun protection. Carry modest clothing for temple visits.",
                ],
            },
            {
                heading: "Common mistakes",
                paragraphs: [
                    "Trying to see too much, booking a cruise on the day with no flexibility, and ignoring the midday heat are the usual ones. Build in rest, and book the experience you care about most first.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is Alleppey safe for tourists?",
                answer: "Yes, it is a popular and welcoming destination. Use the usual care with belongings and agree prices in advance.",
            },
            {
                question: "What should I wear?",
                answer: "Light, breathable clothes, plus something modest for temples and a layer for air-conditioned rooms.",
            },
        ],
        updated: "2026-12-11",
        publishAt: "2026-12-11T09:00:00+05:30",
        cta: { label: "Plan your stay", href: "/contact" },
    },
    {
        slug: "alleppey-packing-list",
        category: "Plan your trip",
        title: "What to Pack for Alleppey",
        h1: "What to Pack for Alleppey",
        description:
            "A practical Alleppey packing list: light clothing, sun protection, rain cover, insect repellent, temple wear and what hotels usually provide.",
        intro:
            "Alleppey is warm and humid all year. Pack light, breathable clothes and a few small items that make the backwaters more comfortable.",
        sections: [
            {
                heading: "Clothing",
                paragraphs: [
                    "Cotton or linen shirts and light trousers or dresses work best. Pack a light layer for air-conditioned rooms and evenings by the water.",
                    "For temples and churches, carry something that covers shoulders and knees. Shoes you can slip on and off make visits easier.",
                ],
            },
            {
                heading: "Essentials",
                paragraphs: [
                    "Sun cream, a hat, sunglasses and a reusable water bottle. Insect repellent is useful in the evening near water.",
                    "In the monsoon, add a light rain jacket or umbrella and a waterproof cover for your phone and camera.",
                ],
            },
            {
                heading: "For the water",
                paragraphs: [
                    "A small day bag, a power bank and a scarf or cap for the sun on the boat are worth having. Swimwear is useful if your hotel has a pool.",
                ],
            },
        ],
        faqs: [
            {
                question: "Do I need warm clothes in Alleppey?",
                answer: "No, only a light layer for air-conditioning. Alleppey is warm all year.",
            },
            {
                question: "Is mosquito repellent necessary?",
                answer: "It helps in the evening and on the water. Carry a small bottle.",
            },
        ],
        updated: "2027-01-29",
        publishAt: "2027-01-29T09:00:00+05:30",
        cta: { label: "Plan your stay", href: "/rooms" },
    },
    {
        slug: "trivandrum-airport-to-alleppey",
        category: "Plan your trip",
        title: "Trivandrum Airport to Alleppey: How to Get There",
        h1: "From Trivandrum Airport to Alleppey",
        description:
            "How to travel from Thiruvananthapuram Airport to Alleppey: taxi and train options, journey time and tips for reaching Punnamada comfortably.",
        intro:
            "Thiruvananthapuram International Airport (TRV) is the second option for Alleppey after Kochi, particularly if you are flying in from the south or the Gulf.",
        sections: [
            {
                heading: "By taxi",
                paragraphs: [
                    "A pre-booked taxi is the simplest option. The journey is roughly 150 km and usually takes between three and four hours, depending on traffic.",
                    "Tell the hotel your flight details and we can help arrange a pick-up.",
                ],
            },
            {
                heading: "By train",
                paragraphs: [
                    "Take a taxi or auto from the airport to Thiruvananthapuram Central station, then a train to Alappuzha on the coastal line. Check Indian Railways timings before you plan, as they change.",
                ],
            },
            {
                heading: "Which airport is better?",
                paragraphs: [
                    "Kochi is closer and has more flights. Choose Trivandrum if your flights are cheaper or you are also visiting Kovalam or Varkala first.",
                ],
            },
        ],
        faqs: [
            {
                question: "Which airport is nearest to Alleppey?",
                answer: "Cochin International Airport is the nearest major airport. Trivandrum is the other option.",
            },
            {
                question: "How long is the drive from Trivandrum?",
                answer: "Roughly three to four hours by road, depending on traffic.",
            },
        ],
        updated: "2026-12-28",
        publishAt: "2026-12-28T09:00:00+05:30",
        cta: { label: "Plan your stay", href: "/contact" },
    },
    {
        slug: "ernakulam-to-alleppey-by-train",
        category: "Plan your trip",
        title: "Ernakulam to Alleppey by Train",
        h1: "Ernakulam to Alleppey by Train",
        description:
            "Take the train from Ernakulam (Kochi) to Alappuzha: the coastal line, journey time, station tips and how to reach Punnamada from Alappuzha station.",
        intro:
            "The train from Ernakulam to Alappuzha is a cheap, scenic way to reach Alleppey. It runs along the coast through backwater country.",
        sections: [
            {
                heading: "The journey",
                paragraphs: [
                    "Several trains run daily on the Ernakulam to Alappuzha line, and the trip usually takes a little over an hour. Book reserved or unreserved tickets through Indian Railways, and confirm timings before you travel.",
                ],
            },
            {
                heading: "From the station to Punnamada",
                paragraphs: [
                    "Alappuzha station is a short taxi or auto-rickshaw ride from the lakeshore. Pre-book a taxi if you arrive late or with heavy luggage.",
                ],
            },
            {
                heading: "Tips",
                paragraphs: [
                    "Sit on the side facing the water if you can, and avoid the very crowded morning and evening trains with large bags.",
                ],
            },
        ],
        faqs: [
            {
                question: "How long is the train from Ernakulam to Alappuzha?",
                answer: "Usually a little over an hour. Check the timetable for the train you plan to take.",
            },
            {
                question: "Is the train better than a taxi?",
                answer: "It is cheaper and scenic, while a taxi is door to door and easier with luggage.",
            },
        ],
        updated: "2026-12-30",
        publishAt: "2026-12-30T09:00:00+05:30",
        cta: { label: "Plan your stay", href: "/contact" },
    },
    {
        slug: "getting-around-alleppey",
        category: "Plan your trip",
        title: "Getting Around Alleppey: Autos, Boats and Taxis",
        h1: "Getting Around Alleppey",
        description:
            "How to get around Alleppey: auto-rickshaws, taxis, public boats, ferries and hired cars, with tips on fares and what suits each trip.",
        intro:
            "Alleppey is spread along canals and the lakeshore, so how you move around depends on where you are going.",
        sections: [
            {
                heading: "Auto-rickshaws and taxis",
                paragraphs: [
                    "Autos are the easiest way for short trips in town. Agree on the fare in advance or ask for the meter.",
                    "For longer trips, such as temples south of town or Marari Beach, hire a taxi for the half or full day.",
                ],
            },
            {
                heading: "Public boats",
                paragraphs: [
                    "The state water transport service runs boats on routes through the backwaters, including towards Kottayam. They are slow, cheap and a good way to see everyday life on the water.",
                ],
            },
            {
                heading: "Private cruises",
                paragraphs: [
                    "Houseboats and small canoes can be hired by the hour, half day or full day. Compare what is included before you book.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is there Uber or Ola in Alleppey?",
                answer: "App availability varies, so ask your hotel to arrange a reliable taxi.",
            },
            {
                question: "Can I cycle around Alleppey?",
                answer: "Yes, especially around the paddy fields and quiet roads. Avoid the busy town roads at peak hours.",
            },
        ],
        updated: "2027-01-18",
        publishAt: "2027-01-18T09:00:00+05:30",
        cta: { label: "Plan your stay", href: "/contact" },
    },
    {
        slug: "alleppey-to-munnar",
        category: "Plan your trip",
        title: "Alleppey to Munnar: Route and Trip Plan",
        h1: "From Alleppey to Munnar",
        description:
            "Plan the trip from Alleppey to Munnar: route, journey time, where to stop, how long to stay and how to combine backwaters and tea hills in one trip.",
        intro:
            "Backwaters and tea hills are the classic Kerala pairing. Munnar is a long day's drive from Alleppey, so plan to stay at least two nights.",
        sections: [
            {
                heading: "The route",
                paragraphs: [
                    "The drive takes roughly five hours, depending on traffic and stops. The road climbs steeply into the hills, so allow extra time and avoid driving the last stretch after dark.",
                ],
            },
            {
                heading: "How to split the trip",
                paragraphs: [
                    "Many travellers spend two or three nights in Alleppey and two in Munnar. Start with the hills and finish by the water, or the reverse, but avoid doing both in one rushed day.",
                ],
            },
            {
                heading: "What to see in Munnar",
                paragraphs: [
                    "Tea estates, viewpoints and waterfalls are the main draws. The weather is cooler, so pack a jacket.",
                ],
            },
        ],
        faqs: [
            {
                question: "How far is Munnar from Alleppey?",
                answer: "Roughly five hours by road. Confirm your driver's timings and avoid night driving on the hill roads.",
            },
            {
                question: "How many nights should I stay in Munnar?",
                answer: "Two nights is a good minimum.",
            },
        ],
        updated: "2027-01-08",
        publishAt: "2027-01-08T09:00:00+05:30",
        cta: { label: "Plan your stay", href: "/rooms" },
    },
    {
        slug: "alleppey-to-thekkady",
        category: "Plan your trip",
        title: "Alleppey to Thekkady: Periyar and Spice Country",
        h1: "From Alleppey to Thekkady",
        description:
            "Plan a trip from Alleppey to Thekkady: journey time, the Periyar reserve, spice plantations and how to fit it between backwater and hill stays.",
        intro:
            "Thekkady, in the Western Ghats, is known for the Periyar reserve and its spice plantations. It makes a good second stop after Alleppey.",
        sections: [
            {
                heading: "Getting there",
                paragraphs: [
                    "The drive is roughly four hours, climbing from the coastal plain into the hills. Hire a taxi for the day and set off early.",
                ],
            },
            {
                heading: "What to do",
                paragraphs: [
                    "Boat rides on Periyar Lake, spice plantation walks and cooking demonstrations are the usual draws. Check the reserve's rules and timings before you go.",
                ],
            },
            {
                heading: "Combining with Alleppey",
                paragraphs: [
                    "A common loop is Kochi, Munnar, Thekkady and Alleppey, finishing by the water for a relaxed last stay before flying out.",
                ],
            },
        ],
        faqs: [
            {
                question: "How long does it take to get to Thekkady from Alleppey?",
                answer: "Roughly four hours by road.",
            },
            {
                question: "Is Thekkady worth a night?",
                answer: "Yes. A night allows a plantation visit and a morning on the lake without rushing.",
            },
        ],
        updated: "2027-02-01",
        publishAt: "2027-02-01T09:00:00+05:30",
        cta: { label: "Plan your stay", href: "/rooms" },
    },
    {
        slug: "kerala-7-day-itinerary",
        category: "Plan your trip",
        title: "Kerala 7-Day Itinerary with Alleppey",
        h1: "A 7-Day Kerala Itinerary",
        description:
            "A one-week Kerala itinerary: Kochi, Munnar, Thekkady and Alleppey, with sensible driving days, rest time and tips for ending on the backwaters.",
        intro:
            "A week is enough to see Kerala's heritage, hills and backwaters without constant travel. This is a classic route, finishing in Alleppey.",
        sections: [
            {
                heading: "Days 1 to 2: Kochi",
                paragraphs: [
                    "Arrive, then explore Fort Kochi, with its old streets, galleries and the Chinese fishing nets. Try a Kathakali or Kalaripayattu performance in the evening.",
                ],
            },
            {
                heading: "Days 3 to 5: Munnar and Thekkady",
                paragraphs: [
                    "Head into the hills for tea estates and views, then continue to Thekkady for Periyar and the spice plantations. Allow a full day for each drive.",
                ],
            },
            {
                heading: "Days 6 to 7: Alleppey",
                paragraphs: [
                    "Finish with two relaxed nights on the backwaters: a cruise, a spa treatment and a slow dinner. It is the gentlest way to end a trip before the flight home.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is seven days enough for Kerala?",
                answer: "It covers the main highlights. Ten days gives a more relaxed pace and room to add Varkala or Kumarakom.",
            },
            {
                question: "Should Alleppey come first or last?",
                answer: "Last is popular, as the backwaters are restful after the long hill drives.",
            },
        ],
        updated: "2027-01-06",
        publishAt: "2027-01-06T09:00:00+05:30",
        cta: { label: "Plan your stay", href: "/rooms" },
    },
];
