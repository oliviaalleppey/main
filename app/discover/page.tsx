import { pageMetadata } from '@/lib/seo';
import { getPageHeaders, getDiscoverExperienceImages } from '@/app/admin/media/actions';
import { db } from '@/lib/db';
import { roomTypes } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { liveGuides } from '@/lib/guides';
import DiscoverClient from './DiscoverClient';

export const metadata = pageMetadata({
    title: 'Discover Alappuzha & Our Story',
    description:
        'Discover Olivia Alleppey and the Kerala backwaters — our story, the property, and the houseboat cruises, beaches and heritage around Alappuzha.',
    path: '/discover',
});

export default async function DiscoverPage() {
    const [pageHeaders, rooms, experienceImages] = await Promise.all([
        getPageHeaders(),
        db.query.roomTypes.findMany({
            where: eq(roomTypes.status, 'active'),
            columns: {
                name: true,
                slug: true,
                shortDescription: true,
                images: true,
            },
            orderBy: (table, { asc }) => [asc(table.sortOrder)],
        }),
        getDiscoverExperienceImages(),
    ]);
    const discoverHeader = pageHeaders.discover;

    // Only guides that are live (not scheduled or expired), capped so the list stays short;
    // the full set is on /guides.
    const guides = liveGuides().slice(0, 12).map((guide) => ({ slug: guide.slug, title: guide.h1 }));

    return <DiscoverClient headerImage={discoverHeader?.url} rooms={rooms} experienceImages={experienceImages} guides={guides} />;
}