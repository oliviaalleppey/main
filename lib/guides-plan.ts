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
            "If you only have a weekend, Alleppey still works. Two days is enough for the three things most people come for: a backwater cruise, a beach evening and a few long, good meals. The secret is to arrive early, book the water outing in advance and keep everything else loose. This plan is written for a Friday or Saturday arrival, but it works on any two days.",
        sections: [
            {
                heading: "What two days can and cannot do",
                paragraphs: [
                    "In two days you can see the lake, the canals and the coast, eat the dishes Alleppey is known for and still have an afternoon by the pool. You cannot also fit in Munnar or Thekkady, and you should not try. If you want more than the backwaters and the beach, stay a third night, or read our three-day plan.",
                    "Two things decide the success of a short trip: arriving by midday and booking the cruise before you land. Both are easy and both are often skipped.",
                ],
            },
            {
                heading: "Day 1: arrive and get on the water",
                paragraphs: [
                    "Check in around midday. If you are driving from Kochi, leave early, since the drive takes roughly two hours and traffic builds in the afternoon. Have lunch at the hotel and rest for an hour.",
                    "In the late afternoon, take a boat ride on Punnamada Lake. This is the same stretch of water where the Nehru Trophy Boat Race finishes, and a lakeshore hotel puts you within a short walk of it. The last two hours before sunset have the best light. Carry water and a hat.",
                    "For dinner, order something Kerala. Karimeen pollichathu, pearl spot fish marinated and cooked in banana leaf, is the local favourite. Fish curry with rice or appam with vegetable stew are good alternatives.",
                ],
            },
            {
                heading: "Day 2 morning: the long cruise",
                paragraphs: [
                    "Start early. A half-day or full-day cruise on a houseboat covers the open lake and the main canals, while a small canoe reaches the narrow ones. If you only have one morning, choose the canoe for its closeness to village life, or the houseboat if you want comfort and a leisurely lunch on board.",
                    "Whichever you choose, agree the duration, what is included and the price in advance. Ask whether lunch, water and snacks are part of it.",
                ],
            },
            {
                heading: "Day 2 afternoon: the beach and the pool",
                paragraphs: [
                    "After lunch, go to Alappuzha Beach, which has a long stretch of sand, an old pier and a lighthouse. It is best late in the afternoon when the heat has gone. The sea can be rough, so swim only where it is advised and watch for local warnings.",
                    "If you would rather not leave the hotel, spend the afternoon at the pool and book a spa or Ayurvedic treatment. After a morning on the water it is a good way to end the trip.",
                ],
            },
            {
                heading: "Food worth ordering",
                paragraphs: [
                    "Appam with vegetable stew or puttu with kadala curry for breakfast. A Kerala meal of rice, fish curry, thoran and pickle for lunch. Karimeen pollichathu or Kuttanad duck roast for dinner. If your hotel has a restaurant serving all day, you can eat well without ever planning a table.",
                ],
            },
            {
                heading: "Practical tips for a short trip",
                paragraphs: [
                    "Book a taxi for your departure in advance. Check the weather the day before and move the cruise if rain is forecast. Carry cash for small purchases, since not every stall takes cards. In the busy season from December to February, book your room and cruise as soon as you know your dates.",
                ],
            },
            {
                heading: "If you have a half-day extra",
                paragraphs: [
                    "If your flight or train leaves late on day two, add a short visit to the old town. Walk along the canals, look into the small shops selling coir mats and spices, and stop for tea. It takes about an hour and gives a feel for everyday Alleppey that a cruise cannot. Leave plenty of time to return to your hotel before your taxi, since town traffic is slow in the evening.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is two days enough for Alleppey?",
                answer:
                    "Yes, for a cruise, the beach and good food. Add a third night if you also want Kuttanad, a temple or a slower pace.",
            },
            {
                question: "What should I book in advance?",
                answer:
                    "The room and the cruise. Both sell out first on weekends, over Christmas and New Year, and around the boat race.",
            },
            {
                question: "Is a houseboat or a canoe better for one day?",
                answer:
                    "A houseboat is more comfortable and covers more water. A canoe shows you village life up close. Many guests do a houseboat in the morning and a canoe in the afternoon.",
            },
            {
                question: "What if it rains?",
                answer:
                    "Light rain rarely stops a cruise, but heavy rain can. Keep the spa and a long lunch as backup and move the cruise to the clearest part of the day.",
            },
            {
                question: "How do I get to Alleppey for a weekend?",
                answer:
                    "Most visitors drive from Kochi, about two hours, or take a train to Alappuzha station and a short taxi to Punnamada. Check train and flight timings before you book.",
            },
            {
                question: "Can I do this with children?",
                answer:
                    "Yes. Choose a shorter cruise, bring hats and water, and keep the pool for the afternoon. Life jackets are essential on any boat.",
            },
            {
                question: "What should I wear?",
                answer:
                    "Light cotton, a hat and sun protection, plus a layer for air-conditioned rooms and evenings by the water.",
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
            "Three days is the length of stay we recommend most often. It is long enough for a proper backwater cruise, a look at the countryside, a beach evening and a temple, and short enough that you never feel you are ticking boxes. This plan assumes you arrive on the morning of day one and leave on the afternoon of day three, and it leaves a gap in every day for rest, because in Alleppey's heat and humidity that gap is what makes the trip enjoyable.",
        sections: [
            {
                heading: "Before you start: how to use this plan",
                paragraphs: [
                    "Treat the timings as suggestions. Alleppey's weather and the tide of tourists both change by season, so move the big outing to whichever morning looks clearest. From December to February the mornings are cool and clear and a full day on the water is easy. In the monsoon, keep a flexible day in the middle and let the weather decide.",
                    "Book the cruise and any spa treatment before you arrive. Rooms and boats both sell out first on weekends, over Christmas and New Year, and around the Nehru Trophy Boat Race in August.",
                ],
            },
            {
                heading: "Day 1: arrive, settle in and see the lake at its best",
                paragraphs: [
                    "Aim to check in around midday or early afternoon. If your room is not ready, leave your bags and have lunch. A lakeside hotel on Punnamada means you can walk to the water without a taxi, which matters when you are tired from the road.",
                    "In the late afternoon, take a short boat ride on Punnamada Lake. This is the same stretch of water where the Nehru Trophy Boat Race finishes, and the last two hours before sunset give the softest light for photographs. Ask the boat operator how long the ride will be and what is included before you set off.",
                    "Keep the evening easy. Have dinner at a restaurant that serves Kerala fish dishes, and go to bed early, because day two starts early.",
                ],
            },
            {
                heading: "Day 2: backwaters and Kuttanad",
                paragraphs: [
                    "Start the day early, around eight, while it is still cool. This is the day for a long cruise through the canals of Kuttanad, the low-lying rice-growing region around Alleppey, where fields are farmed below sea level and held back from the water by earth bunds. A houseboat covers the wide lake and the main canals, while a small canoe reaches the narrow village channels where you can see houses, schools and daily life at close range. Many guests do the houseboat in the morning and a canoe in the afternoon.",
                    "Lunch is usually served on board or at a village stop: rice, fish curry, a vegetable thoran and often fried fish. Eat what the crew cooks, because it is the best local food you will have all trip.",
                    "Use the late afternoon for a quiet walk or bicycle ride along the paddy bunds. It is flat, shaded in places and very photogenic when the fields are green.",
                ],
            },
            {
                heading: "Day 3: beach, temple and a last treatment",
                paragraphs: [
                    "On your last morning, choose between two beaches. Marari Beach, a drive north of Alleppey, is quiet and good for a long walk. Alappuzha Beach, in town, has a pier and a lighthouse and is best near sunset, so save it for another trip if you leave in the afternoon.",
                    "If you prefer culture to sand, the Sree Krishna temple at Ambalappuzha, a short drive south of town, is known across Kerala for its palpayasam, a sweet milk and rice offering. Dress modestly, remove your shoes at the entrance and check opening hours first. Some areas of Kerala temples are open only to Hindus, so follow the signs and ask staff if unsure.",
                    "Finish with an Ayurvedic or spa treatment before you leave. An hour-long massage is the easiest way to turn a travel day from tiring to restful.",
                ],
            },
            {
                heading: "How to adapt the plan",
                paragraphs: [
                    "With children, shorten day two to a half-day cruise and add pool time in the afternoon. With older travellers, keep to one outing a day and ask for a room close to the lobby. In the monsoon, swap the beach for a spa and a long lunch, and take the boat only in dry spells. If you want a slower trip, do days one and three as written and make day two your only outing.",
                    "If you have a fourth day, add Kumarakom for its bird sanctuary, or Fort Kochi on the way to the airport.",
                ],
            },
            {
                heading: "What to pack and what to book",
                paragraphs: [
                    "Pack light cotton, sun protection, a hat, insect repellent for the evening and a modest cover-up for the temple. Book the cruise, any treatment and a taxi for day three in advance. If you are travelling at a busy time, book the room first, as everything else is easier to arrange once that is fixed.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is three days too long for Alleppey?",
                answer:
                    "No. Three days lets you do one long backwater outing, see the countryside and the coast, and still have time for the pool and the spa.",
            },
            {
                question: "What is the best order for the three days?",
                answer:
                    "Arrive and keep day one light, do the big cruise on day two when you are rested, and keep day three for the beach, a temple and a treatment before you travel.",
            },
            {
                question: "Can I do this plan in the monsoon?",
                answer:
                    "Yes, with changes. Keep the cruise flexible, use the spa and restaurants between showers, and check with the boat operator on the morning. Heavy rain can stop sailing.",
            },
            {
                question: "Do I need a car?",
                answer:
                    "A hired taxi for the half day on day three is the easiest way to reach the temple and Marari Beach. For the rest, autos and your hotel's transfers are enough.",
            },
            {
                question: "Where should I stay for this itinerary?",
                answer:
                    "A hotel on the Punnamada lakeshore puts you on the water for the sunset ride and close to where many cruises depart. Ask the reservations team which rooms look over the lake.",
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
            {
                heading: "A Friday-to-Sunday plan",
                paragraphs: [
                    "Friday evening: arrive, check in and have a light dinner. Saturday: an early canoe or houseboat cruise, lunch, a rest and a sunset walk by the lake. Sunday: a slow breakfast, a spa treatment or a swim and a late-morning departure. The plan fits one big outing into the weekend and leaves the rest open.",
                ],
            },
            {
                heading: "Getting there for a weekend",
                paragraphs: [
                    "Drivers from Kochi should leave early on Friday or Saturday to avoid traffic. If you take the train, book ahead, since weekend trains fill up. Pre-book a taxi from Alappuzha station to the lakeshore. If you are coming from Bengaluru, Chennai or Coimbatore, a morning flight to Kochi followed by a drive makes Saturday a full day.",
                ],
            },
            {
                heading: "Making the most of a short stay",
                paragraphs: [
                    "Book the cruise and your treatment before you arrive. Keep the first afternoon free, and avoid scheduling anything on the morning you leave. Pack light, carry a hat and bring a book for the evening.",
                ],
            },
            {
                heading: "When a weekend works best",
                paragraphs: [
                    "October to March is the best season. Weekends from December to February are the busiest, so book early. In the monsoon, a weekend with a spa and a good restaurant is a quiet, restful break.",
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
            {
                question: "What time should I arrive?",
                answer:
                    "By midday if you can, so you have a full afternoon by the water.",
            },
            {
                question: "Is a long weekend better?",
                answer:
                    "Yes. A third night lets you add Kuttanad or a temple without rushing.",
            },
            {
                question: "How do I choose between a houseboat and a canoe?",
                answer:
                    "If you have only one outing, a canoe shows village life up close, and a houseboat gives comfort and a long lunch.",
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
            {
                heading: "Planning around crowds",
                paragraphs: [
                    "The days before Christmas and the week around New Year are the busiest. If you can travel in the first half of December or in early January, you will find lower prices and fewer crowds. Book cruises for the morning, when it is cooler and the lake is calm, and avoid the middle of the day when boats queue at jetties.",
                ],
            },
            {
                heading: "What to pack for December",
                paragraphs: [
                    "Days are warm, mornings and evenings are cooler, and there is little rain. Light cotton, a hat and sun protection are still essential, plus a light layer for the evening breeze by the lake. A scarf helps on the boat. If you plan to attend a church service at Christmas, carry modest clothes.",
                ],
            },
            {
                heading: "Events and atmosphere",
                paragraphs: [
                    "Churches are lit with stars and cribs, markets sell cakes and decorations and many hotels host special dinners. Kerala's Christmas cakes and plum puddings appear in bakeries, and it is a good time to try local sweets. For New Year's Eve, many hotels host a gala, so check what is on and book early.",
                ],
            },
            {
                heading: "Getting around",
                paragraphs: [
                    "Roads are busy, and taxis are in demand, so book transfers in advance. Allow extra time for travel between Kochi and Alleppey, particularly on Fridays and Sundays. If you are doing day trips, start early.",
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
            {
                question: "Is December too crowded?",
                answer:
                    "It is busy, but the weather is the best of the year. Book early and plan outdoor activities for the morning.",
            },
            {
                question: "Do I need a jacket?",
                answer:
                    "Only a light layer for the evening. Days are warm.",
            },
            {
                question: "What should I book first?",
                answer:
                    "The room, then the cruise. Both fill up first.",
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
            {
                heading: "A monsoon day that works",
                paragraphs: [
                    "Start with a late breakfast and, if the sky is clear, a short boat ride on the lake or a walk along the shore. Spend the afternoon at the spa, with a long lunch and a swim in the indoor pool if the hotel has one. In the evening, watch the rain from a balcony or a covered restaurant, and have a warm Kerala meal. It is a slow, restful rhythm.",
                ],
            },
            {
                heading: "Is it safe to travel?",
                paragraphs: [
                    "Heavy rain can cause local flooding and road delays, so check the forecast and the advice of the hotel before you travel. Boat operators will stop sailing if conditions are unsafe, and you should follow their judgement. Keep some flexibility in your schedule and carry insurance that covers weather delays.",
                ],
            },
            {
                heading: "Ayurveda in the rains",
                paragraphs: [
                    "Traditional Ayurvedic centres often promote the monsoon as the best season for rejuvenation therapies, when the air is cool and damp and the body is thought to be most receptive. Programmes run over several days, so plan a longer stay if you want a full course. Ask the spa for what they recommend.",
                ],
            },
            {
                heading: "What to see in the green season",
                paragraphs: [
                    "The paddy fields are bright green, coconut palms are glossy and the canals are full. Early mornings are often clear after overnight rain, and the light is soft. It is a good time for photography, as long as your gear is protected from the wet.",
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
            {
                question: "Which months are the heaviest rain?",
                answer:
                    "June and July are typically the wettest, but patterns vary.",
            },
            {
                question: "Do hotels offer lower rates?",
                answer:
                    "Often yes, apart from race and festival weekends.",
            },
            {
                question: "Can I still do a cruise?",
                answer:
                    "In light rain, yes. In heavy rain, operators may cancel. Ask on the morning.",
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
            {
                heading: "Cooling off, Kerala style",
                paragraphs: [
                    "Drink tender coconut water, buttermilk and fresh fruit juices, and eat lighter meals such as curd rice, fish curry and vegetable dishes. Take a swim in the afternoon and shower often. Choose light cotton, avoid dark colours and wear a hat. A fan or air-conditioned room is a necessity, so check before you book.",
                ],
            },
            {
                heading: "The best hours of the day",
                paragraphs: [
                    "Plan cruises and walks between six and ten in the morning and after four in the afternoon. The lake is calm at dawn, and the sunsets in the pre-monsoon sky can be dramatic. In the middle of the day, rest, read or enjoy a spa treatment.",
                ],
            },
            {
                heading: "Why summer can be good value",
                paragraphs: [
                    "Room rates are often lower than in peak season, and boat operators and restaurants are less busy. If you can tolerate the heat, you get more space and attention. School holidays in April and May bring families, so weekends are busier than weekdays.",
                ],
            },
            {
                heading: "Preparing for the heat",
                paragraphs: [
                    "Carry water, use sun protection and avoid strenuous activity at midday. Take regular breaks, and watch for signs of heat exhaustion, such as headache, dizziness and heavy sweating. Children and older travellers need extra care.",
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
            {
                question: "Is Alleppey hot in March?",
                answer:
                    "It begins to warm up in March and is hot and humid by April and May.",
            },
            {
                question: "Are cruises available in summer?",
                answer:
                    "Yes, and early morning and late afternoon are the best times.",
            },
            {
                question: "Is a pool important in summer?",
                answer:
                    "Very. A pool is the best way to cool off in the afternoon.",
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
            {
                heading: "The ten days of Onam",
                paragraphs: [
                    "Onam is celebrated over ten days, with the main day, Thiruvonam, at the end. Homes make a pookalam each day, which grows larger as the festival goes on. Families wear new clothes, often in cream and gold, and share the sadya on Thiruvonam. There are cultural programmes, games and boat races across the region.",
                ],
            },
            {
                heading: "What to eat",
                paragraphs: [
                    "The sadya is the centrepiece, with rice, sambar, avial, thoran, olan, pickles, banana chips, payasam and more, served on a banana leaf. Many hotels and restaurants offer a festival sadya, usually by reservation. If you want to try it, ask early, and choose a place that makes it fresh.",
                ],
            },
            {
                heading: "Travel and logistics",
                paragraphs: [
                    "Roads and trains are busy before Onam as families return home, and some shops and services close on the main days. Book your transport early and carry cash for small shops. Hotels fill quickly, particularly if the festival coincides with the boat race weekend.",
                ],
            },
            {
                heading: "Being a respectful visitor",
                paragraphs: [
                    "Onam is a family and community festival. Join in where invited, ask before taking photographs of people at home and dress neatly for festival events. A simple greeting, Onashamsakal, is appreciated.",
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
            {
                question: "What is the main day of Onam?",
                answer:
                    "Thiruvonam, the tenth day.",
            },
            {
                question: "Can visitors join in?",
                answer:
                    "Yes, in public events and at hotels and restaurants offering festival meals.",
            },
            {
                question: "Is the boat race part of Onam?",
                answer:
                    "Several boat races fall around Onam, including the Nehru Trophy Boat Race, usually in August.",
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
            "Alleppey is easy to enjoy, but a handful of simple choices make a big difference to a first visit. These are the tips we give guests before they arrive, from when to come and how long to stay to how to get around, what to wear and what to book in advance.",
        sections: [
            {
                heading: "When to go and how long to stay",
                paragraphs: [
                    "Visit between October and March for the best weather. December to February is the busiest, so book rooms and cruises well ahead, and again for festival weekends and the Nehru Trophy Boat Race in August. Two to three nights is the sweet spot: fewer feels rushed, and more is easy if you add day trips.",
                ],
            },
            {
                heading: "Where to stay",
                paragraphs: [
                    "The Punnamada lakeshore puts you at the water and close to many cruise departure points, away from the traffic of the town. A hotel with a pool and a restaurant on site makes the hot afternoons easier. Ask whether your room faces the lake, since the view is the main reason to pay more.",
                ],
            },
            {
                heading: "Getting around",
                paragraphs: [
                    "Auto-rickshaws and taxis are the easiest way around town. Agree on a fare or insist on the meter before you set off. For temples south of town or beaches north of it, hire a taxi for the half or full day. Public boats run on some routes through the backwaters and are slow, cheap and a good way to see daily life.",
                ],
            },
            {
                heading: "What to wear and carry",
                paragraphs: [
                    "Wear light, breathable clothes, a hat and sun protection, and carry water. Pack a modest cover-up for temples and churches, and shoes that are easy to take off. Insect repellent is useful in the evening near water, and a light rain jacket helps in the monsoon.",
                ],
            },
            {
                heading: "Cruises and bookings",
                paragraphs: [
                    "Book your room and cruise first, since they sell out. Ask what is included in a cruise, including food, water and fuel, and agree the duration in advance. A short canoe ride on a village canal is a good addition to a houseboat day. Compare a few options, but avoid prices that look far lower than the rest, which often mean cut corners.",
                ],
            },
            {
                heading: "Food and health",
                paragraphs: [
                    "Try the local dishes: karimeen pollichathu, fish curry, appam with stew and puttu with kadala curry. Drink bottled or filtered water, eat at busy places and ask for less spice if you are not used to chilli. Carry repellent and basic medicines, and rest in the heat of the day.",
                ],
            },
            {
                heading: "Common mistakes",
                paragraphs: [
                    "Trying to see too much, booking a cruise on the day with no flexibility and ignoring the midday heat are the usual ones. Build in rest, book the experience you care about most first and leave a gap in every day.",
                ],
            },
            {
                heading: "Money and communication",
                paragraphs: [
                    "Cards are accepted at hotels and larger restaurants, but small shops, autos and local boatmen often prefer cash. Carry small notes, and use ATMs in town. A local SIM card or an eSIM keeps you connected, and mobile coverage is generally good around Alleppey, though signal can weaken on parts of the backwaters.",
                ],
            },
            {
                heading: "Respecting local customs",
                paragraphs: [
                    "Dress modestly at temples and churches, ask before photographing people and remove your shoes where required. Keep voices low in villages and avoid littering on the water. Small acts of respect are noticed and appreciated.",
                ],
            },
            {
                heading: "A simple first-day plan",
                paragraphs: [
                    "Arrive by midday, check in, have lunch and rest in the heat. In the late afternoon, take a short boat ride or a walk along the lakeshore and watch the sunset. Have an early dinner and keep the cruise for the next morning. This gentle start helps you adjust to the heat and the pace, and it means the big outing happens when you are fresh.",
                ],
            },
            {
                heading: "Travelling with children or older relatives",
                paragraphs: [
                    "Choose a hotel with a lift and a pool, keep outings short and carry water and snacks. Book a taxi for longer trips, and avoid the middle of the day. Tell the hotel about dietary needs and any mobility needs in advance, and ask for a room close to the lobby and the restaurant.",
                ],
            },
            {
                heading: "Using your hotel well",
                paragraphs: [
                    "Hotel teams know the area and can arrange transfers, cruises, treatments and tables. Tell them what you like and how much time you have, and ask for advice on timings, since they know when the lake is calm, when the beach is busy and which operators are reliable.",
                ],
            },
            {
                heading: "Final checklist",
                paragraphs: [
                    "Book the room and the cruise, arrange transfers, pack light clothes, sun protection and repellent, carry some cash, and keep the first afternoon free. With those done, the rest of the trip tends to look after itself.",
                ],
            },
        ],
        faqs: [
            {
                question: "Is Alleppey safe for tourists?",
                answer:
                    "Yes, it is a popular and welcoming destination. Use the usual care with belongings and agree prices in advance.",
            },
            {
                question: "What should I wear?",
                answer:
                    "Light, breathable clothes, plus something modest for temples and a layer for air-conditioned rooms.",
            },
            {
                question: "How do I get around?",
                answer:
                    "Autos and taxis in town, a hired taxi for longer trips and boats on the water.",
            },
            {
                question: "What is the best time of year?",
                answer:
                    "October to March, with December to February the busiest.",
            },
            {
                question: "How many days should I stay?",
                answer:
                    "Two to three nights is ideal for a first visit.",
            },
            {
                question: "Do I need cash?",
                answer:
                    "Carry some cash for small purchases, autos and tips, since not every place takes cards.",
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
            {
                heading: "A sample packing list",
                paragraphs: [
                    "Clothing: five light cotton tops, three bottoms, one modest outfit for temples, swimwear, sleepwear and a light jacket. Footwear: sandals, comfortable walking shoes and flip-flops for the pool. Health: sun cream, repellent, rehydration salts, basic medicines and any prescriptions. Gadgets: phone, charger, power bank, a plug adapter if needed and a waterproof pouch. Documents: ID, booking confirmations and some cash.",
                ],
            },
            {
                heading: "What not to bring",
                paragraphs: [
                    "Leave heavy jackets, dark synthetic clothes and expensive jewellery at home. Avoid carrying too many electronics to the water. Pack light, since hotels do laundry and local shops sell what you forget.",
                ],
            },
            {
                heading: "Packing for the monsoon",
                paragraphs: [
                    "Add a compact umbrella or rain jacket, a dry bag and quick-dry clothing. Choose shoes that dry quickly, and carry spare socks. Wrap electronics in plastic bags.",
                ],
            },
            {
                heading: "Packing for children",
                paragraphs: [
                    "Bring hats, sun cream, a change of clothes for every day and snacks. A small towel, wipes and a swim shirt help. Life jackets can be provided on boats, but check sizes in advance.",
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
            {
                question: "Is laundry available?",
                answer:
                    "Most hotels offer laundry. Ask about timings and charges.",
            },
            {
                question: "Should I bring a power adapter?",
                answer:
                    "India uses type C, D and M plugs. Carry an adapter if your devices need one.",
            },
            {
                question: "Do I need a rain jacket?",
                answer:
                    "In the monsoon, yes. At other times, a small umbrella is enough for a sudden shower.",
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
            {
                heading: "The road, stage by stage",
                paragraphs: [
                    "From the airport the road runs north through the outskirts of Thiruvananthapuram, then follows the national highway through Kollam and on towards Alappuzha. The first stretch is urban and slow, the middle is a mix of towns and open road, and the last stretch passes through backwater country as you approach Alappuzha. Expect to stop for a break about halfway, and allow more time on weekends, festival days and in the monsoon, when rain slows traffic.",
                ],
            },
            {
                heading: "Choosing between taxi and train",
                paragraphs: [
                    "A taxi is door to door and the easiest option with luggage, children or a late arrival. The train is cheaper and often scenic, but means a transfer from the airport to the central station, a wait and a short taxi at the other end. If you are travelling light and your flight lands in the morning, the train can work well. For most guests, a pre-booked taxi is simpler and not much slower once you count the connections.",
                ],
            },
            {
                heading: "What to confirm before you book a taxi",
                paragraphs: [
                    "Ask for a fixed fare in writing, and check what is included: tolls, parking, waiting time and night charges. Share your flight number so the driver can track delays. Confirm the vehicle type if you have a lot of luggage. If your hotel arranges the pick-up, ask for the driver's name and number before you fly.",
                ],
            },
            {
                heading: "Combining the transfer with a stop",
                paragraphs: [
                    "If you arrive in the morning and have time, a stop at Varkala's cliff or Kollam's backwaters can break the journey, though both add time. Most guests go straight to Alleppey, check in, rest and take an evening boat ride on the lake. After a long flight, rest is usually the better plan.",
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
            {
                question: "How much does a taxi cost?",
                answer:
                    "It depends on the vehicle, the season and the time of day. Ask for a fixed price in advance and compare two or three quotes.",
            },
            {
                question: "Is it better to fly into Kochi or Trivandrum?",
                answer:
                    "Kochi is closer and has more flights. Trivandrum is better if you are also visiting Kovalam or Varkala, or if your flights are cheaper.",
            },
            {
                question: "Can I travel at night?",
                answer:
                    "It is possible, but roads are quieter and tiring after a long flight. Tell the hotel your arrival time so they can check you in late.",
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
            {
                heading: "Booking your ticket",
                paragraphs: [
                    "Tickets can be booked on the Indian Railways website or app, at the station or through agents. Reservations open well in advance, and popular trains fill up, especially on Fridays and Sundays and in the peak season. If you cannot get a reserved seat, unreserved coaches run on this route, but they are crowded at peak hours. Carry a valid photo ID, and keep a screenshot of your ticket.",
                ],
            },
            {
                heading: "Choosing the right train",
                paragraphs: [
                    "Some trains are express services with few stops, and others are slower passenger trains that stop at many small stations. Express services are faster, and the difference can be significant. Check the timetable for the train you plan to take, and avoid very crowded morning and evening services if you have large bags.",
                ],
            },
            {
                heading: "At the station",
                paragraphs: [
                    "Alappuzha station is small and easy to navigate. Outside, auto-rickshaws and taxis wait for arrivals, and prepaid options are often available. If you arrive late at night, pre-book a taxi through your hotel. Keep small change handy, and agree the fare before you set off.",
                ],
            },
            {
                heading: "What you will see",
                paragraphs: [
                    "The line passes through paddy fields, small towns and stretches of backwater. Sit on the side that faces the water if you can, and keep your camera ready. It is a pleasant way to begin a trip, and much cheaper than a taxi.",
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
            {
                question: "Is there a direct train from Kochi airport?",
                answer:
                    "There is no direct train from the airport. Take a taxi or bus to Ernakulam and board there.",
            },
            {
                question: "Is the train safe at night?",
                answer:
                    "Generally yes. Keep your belongings with you and travel in reserved coaches if you can.",
            },
            {
                question: "How early should I reach the station?",
                answer:
                    "About 30 minutes before departure is enough on this short route.",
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
            {
                heading: "Autos and taxis in detail",
                paragraphs: [
                    "Auto-rickshaws are everywhere and are best for short trips. Ask for the meter, or agree on a price before you start. For longer trips, hire a taxi for a half or full day, and ask for a fixed price covering a route and a set number of hours. Hotels can arrange reliable drivers, which is often easier than hailing one on the street.",
                ],
            },
            {
                heading: "Boats as transport",
                paragraphs: [
                    "The state water transport service runs boats on set routes, including the scenic route to Kottayam. Fares are low, and timings vary, so check the schedule. Private water taxis and motorboats are available at some jetties for short crossings.",
                ],
            },
            {
                heading: "Cycling and walking",
                paragraphs: [
                    "The flat land around Alleppey suits cycling, and many hotels or shops hire out bicycles. Walking in the old town is pleasant in the cooler hours. Take care on busy roads, and avoid cycling after dark.",
                ],
            },
            {
                heading: "Planning your day",
                paragraphs: [
                    "Group your outings by direction: the temples and palace lie south, the beaches and church lie north, and the lakeshore and cruises are in the centre. A single driver for the day can cover several places efficiently.",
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
            {
                question: "Is there Uber or Ola?",
                answer:
                    "App availability varies, so ask your hotel to arrange a reliable taxi.",
            },
            {
                question: "Can I rent a scooter?",
                answer:
                    "Some places rent scooters, but traffic can be heavy. Only ride if you are experienced and have a licence.",
            },
            {
                question: "How do I get to Kumarakom?",
                answer:
                    "By road in about an hour, or by public boat towards Kottayam.",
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
            {
                heading: "The route and where to break the journey",
                paragraphs: [
                    "The road from Alleppey heads east through Kottayam and then climbs into the Western Ghats through hill towns. The last stretch has sharp bends and steep slopes, which some travellers find tiring. Break the journey at a roadside restaurant for a meal, or at a waterfall or viewpoint, and allow time for slower traffic behind lorries on the hill roads.",
                ],
            },
            {
                heading: "What to see on the way up",
                paragraphs: [
                    "Rubber and spice plantations line the road, with cardamom, pepper and tea appearing as you climb. Waterfalls appear after the rains, and viewpoints let you stop and look at the valley. A spice-garden visit is possible near the hills, but check that it is a real farm, not a shop.",
                ],
            },
            {
                heading: "How long to stay in Munnar",
                paragraphs: [
                    "Two nights is the minimum. The first afternoon is for settling in and walking among the tea. The second day can be for viewpoints, a tea museum and a drive through the estates. A third night lets you add a trek or a visit to a wildlife park, such as Eravikulam, subject to season and opening rules.",
                ],
            },
            {
                heading: "Weather and what to pack",
                paragraphs: [
                    "Munnar is cool and often misty, and mornings and evenings can be cold. Pack a jacket, a light sweater and comfortable shoes. In the monsoon, bring a rain jacket. Check road conditions after heavy rain, since landslides can close roads.",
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
            {
                question: "Is it better to go to Munnar before or after Alleppey?",
                answer:
                    "Many travellers do the hills first and finish by the water, since the backwaters are restful after the long hill drive.",
            },
            {
                question: "Can I do Munnar as a day trip from Alleppey?",
                answer:
                    "It is not recommended. The drive is around five hours each way.",
            },
            {
                question: "What is the best season for Munnar?",
                answer:
                    "September to March has pleasant weather. The monsoon is green and wet.",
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
