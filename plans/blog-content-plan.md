# Guides / blog plan

42 new guides written 2026-12-09 on top of the original 8. They live in `lib/guides-*.ts`
(plan, nature, culture, stay) and render at `/guides/<slug>`. No CMS: edit the file, push.

## How publishing works
- `publishAt` (ISO, +05:30) hides a guide until that time; `expires` removes it after.
- 6 went live on push; the other 36 go live Mon/Wed/Fri 09:00 IST, 11 Dec 2026 to 3 Mar 2027.
- Pages refresh within ~1 minute, the sitemap within ~1 hour of a guide going live.
- To reorder or hold a post, change its `publishAt`. To pull one, set `expires` to a past date.

## Known weakness
Each post is a short draft (about 150-250 words of body). Google rewards depth, so expand the
ones aimed at real searches first: 3-day itinerary, 2-day itinerary, houseboat cruise guide,
where to stay, food guide, Kochi/Trivandrum airport, best time (existing), destination wedding.
Target 800+ words, with real photos, and facts only the hotel knows (distances from the
property, cruise partners, prices, check-in times).

## Clusters (internal linking)
- Plan your trip (15): itineraries, seasons, getting there, day trips
- Backwaters & nature (9)
- Culture & food (9)
- Stay at Olivia (9): wedding, events, spa, staycation, anniversary
Each post links to same-category posts and ends in a CTA to rooms, dining, wellness, wedding or events.

## Do next (owner)
1. Search Console: re-submit sitemap.xml; request indexing for the 6 live posts and /guides.
2. Read the first 6 posts and fix any fact that is wrong for the property.
3. Google Business Profile: post each new guide weekly with a photo (links back to the site).
4. Add real photos to each guide page (none yet) and write alt text.
5. Pick 5 posts a month to expand to 800+ words.
6. Check after 4 weeks: Search Console, impressions per guide; double down on what shows up.

## Batch 2 (2026-12-10): stories and more practical posts
- 13 "Stories" (narrative: snake boat crews, kettuvallam, Pathiramanal legend, Nehru Trophy origin, coir, Kuttanad bunds, Onam, karimeen, lighthouse, monsoon, Finishing Point) in `lib/guides-stories.ts`.
- 18 practical posts (solo, friends, toddlers, business, comparisons, budget, health, romantic...) in `lib/guides-more.ts`.
- Scheduled Mon/Wed/Fri 09:00 IST from 5 Mar to 14 May 2027, two practical posts then one story.
- These are short drafts (about 200-300 words). Expand the ones that earn impressions.
- Stories use general, widely known history and custom, with no invented people or quotes. Check dates and details (e.g. lighthouse, Nehru 1952 visit) before relying on them.
