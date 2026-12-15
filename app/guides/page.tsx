import GuidesBrowser, { type GuideCard } from '@/components/guides/guides-browser';
import { pageMetadata } from '@/lib/seo';
import { GUIDE_CATEGORIES, liveGuides } from '@/lib/guides';
import JsonLd from '@/components/seo/json-ld';
import { breadcrumbSchema } from '@/lib/structured-data';

export const metadata = pageMetadata({
    title: 'Alleppey Travel Guides',
    description:
        'Plan your Alleppey trip: things to do, the best time to visit, houseboat vs resort, and where to stay for the Nehru Trophy Boat Race.',
    path: '/guides',
});

export default function GuidesPage() {
    const guides = liveGuides();
    const cards: GuideCard[] = guides.map((g) => {
        const words = [g.intro, ...g.sections.flatMap((x) => [x.heading, ...x.paragraphs]), ...g.faqs.flatMap((f) => [f.question, f.answer])]
            .join(' ')
            .split(/\s+/).length;
        return { slug: g.slug, h1: g.h1, description: g.description, category: g.category ?? 'Plan your trip', minutes: Math.max(2, Math.round(words / 220)) };
    });
    const topics = GUIDE_CATEGORIES.filter((c) => cards.some((g) => g.category === c));
    const totalMinutes = cards.reduce((n, g) => n + g.minutes, 0);
    return (
        <main className="min-h-screen bg-[var(--surface-cream)] font-sans">
            <JsonLd data={breadcrumbSchema([{ name: 'Guides', path: '/guides' }])} />
            <section className="px-6 md:px-12 pt-36 pb-14">
                <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
                    <div>
                        <p className="text-[var(--gold-accent-dark)] text-sm tracking-[0.3em] uppercase mb-5">Olivia Alleppey · Journal</p>
                        <h1 className="text-5xl md:text-7xl font-serif text-[var(--text-dark)] leading-[1.02]">
                            Alleppey,<br />
                            <span className="italic text-[var(--gold-accent-dark)]">from the lake.</span>
                        </h1>
                        <p className="max-w-xl mt-7 text-lg text-[#403A35] leading-relaxed">
                            Local advice for planning your stay on the Kerala backwaters — written by the people who live on Punnamada Lake.
                        </p>
                    </div>
                    <dl className="grid grid-cols-3 border-t border-[#DED6CB] pt-6 text-center md:text-left">
                        <div>
                            <dt className="text-xs tracking-[0.2em] uppercase text-[#8A8279]">Guides</dt>
                            <dd className="font-serif text-4xl text-[var(--text-dark)] mt-1">{cards.length}</dd>
                        </div>
                        <div>
                            <dt className="text-xs tracking-[0.2em] uppercase text-[#8A8279]">Topics</dt>
                            <dd className="font-serif text-4xl text-[var(--text-dark)] mt-1">{topics.length}</dd>
                        </div>
                        <div>
                            <dt className="text-xs tracking-[0.2em] uppercase text-[#8A8279]">Reading</dt>
                            <dd className="font-serif text-4xl text-[var(--text-dark)] mt-1">{Math.round(totalMinutes / 60)}h</dd>
                        </div>
                    </dl>
                </div>
            </section>
            <GuidesBrowser guides={cards} categories={topics} />
        </main>
    );
}
