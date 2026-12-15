'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export type GuideCard = {
    slug: string;
    h1: string;
    description: string;
    category: string;
    minutes: number;
};

const CATEGORY_NOTES: Record<string, string> = {
    'Plan your trip': 'When to come, how to get here, and how to spend your days.',
    'Backwaters & nature': 'Lakes, canals, birds and beaches around Punnamada.',
    'Culture & food': 'Temples, festivals, boat races and Kerala cooking.',
    'Stay at Olivia': 'Rooms, celebrations and stays on the lake.',
    Stories: 'Longer reads from the backwaters.',
};

export default function GuidesBrowser({ guides, categories }: { guides: GuideCard[]; categories: string[] }) {
    const [query, setQuery] = useState('');
    const [active, setActive] = useState<string>('All');

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return guides.filter(
            (g) =>
                (active === 'All' || g.category === active) &&
                (!q || g.h1.toLowerCase().includes(q) || g.description.toLowerCase().includes(q)),
        );
    }, [guides, query, active]);

    const counts = useMemo(() => {
        const c: Record<string, number> = { All: guides.length };
        for (const g of guides) c[g.category] = (c[g.category] ?? 0) + 1;
        return c;
    }, [guides]);

    const featured = !query && active === 'All' ? filtered[0] : undefined;
    const rest = featured ? filtered.slice(1) : filtered;
    const tabs = ['All', ...categories.filter((c) => counts[c])];

    return (
        <>
            {/* Filter bar */}
            <div className="sticky top-0 z-20 bg-[var(--surface-cream)]/95 backdrop-blur border-y border-[#E6DED2]">
                <div className="max-w-6xl mx-auto px-6 md:px-12 py-4 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
                    <div className="flex gap-2 overflow-x-auto -mx-1 px-1 pb-1 lg:pb-0" role="tablist" aria-label="Guide categories">
                        {tabs.map((tab) => {
                            const on = tab === active;
                            return (
                                <button
                                    key={tab}
                                    role="tab"
                                    aria-selected={on}
                                    onClick={() => setActive(tab)}
                                    className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors border ${
                                        on
                                            ? 'bg-[var(--text-dark)] text-white border-[var(--text-dark)]'
                                            : 'bg-white text-[#403A35] border-[#DED6CB] hover:border-[var(--gold-accent)]'
                                    }`}
                                >
                                    {tab}
                                    <span className={`ml-2 text-xs ${on ? 'text-white/70' : 'text-[#8A8279]'}`}>{counts[tab]}</span>
                                </button>
                            );
                        })}
                    </div>
                    <label className="relative block lg:w-72">
                        <span className="sr-only">Search guides</span>
                        <svg aria-hidden viewBox="0 0 24 24" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A8279]" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="7" />
                            <path d="m20 20-3.5-3.5" />
                        </svg>
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search guides…"
                            className="w-full rounded-full bg-white border border-[#DED6CB] pl-11 pr-4 py-2.5 text-sm text-[var(--text-dark)] placeholder:text-[#8A8279] focus:outline-none focus:border-[var(--gold-accent)]"
                        />
                    </label>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 md:px-12 py-14">
                {active !== 'All' && CATEGORY_NOTES[active] && (
                    <p className="mb-10 text-[#59544D] text-lg">{CATEGORY_NOTES[active]}</p>
                )}

                {featured && (
                    <Link
                        href={`/guides/${featured.slug}`}
                        className="group relative mb-12 grid md:grid-cols-[1fr_auto] gap-8 items-end overflow-hidden bg-[var(--text-dark)] text-white p-8 md:p-14"
                    >
                        <span aria-hidden className="pointer-events-none absolute -right-10 -top-16 font-serif text-[16rem] leading-none text-white/[0.04] select-none">
                            01
                        </span>
                        <div className="relative max-w-2xl">
                            <p className="text-[var(--gold-accent)] text-xs tracking-[0.3em] uppercase mb-5">
                                Start here · {featured.category}
                            </p>
                            <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-5">{featured.h1}</h2>
                            <p className="text-white/75 text-lg leading-relaxed">{featured.description}</p>
                        </div>
                        <span className="relative inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-[var(--gold-accent)]">
                            Read · {featured.minutes} min
                            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                        </span>
                    </Link>
                )}

                {rest.length > 0 ? (
                    <div className="grid gap-px bg-[#E6DED2] border border-[#E6DED2] sm:grid-cols-2 lg:grid-cols-3">
                        {rest.map((guide, i) => (
                            <Link
                                key={guide.slug}
                                href={`/guides/${guide.slug}`}
                                className="group flex flex-col bg-white p-7 md:p-8 transition-colors hover:bg-[#FBF8F3]"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-[11px] tracking-[0.22em] uppercase text-[var(--gold-accent-dark)]">
                                        {guide.category}
                                    </span>
                                    <span className="font-serif text-[#CFC6B8] text-lg">
                                        {String(i + (featured ? 2 : 1)).padStart(2, '0')}
                                    </span>
                                </div>
                                <h3 className="text-xl md:text-2xl font-serif text-[var(--text-dark)] leading-snug mb-3 group-hover:text-[var(--gold-accent-dark)] transition-colors">
                                    {guide.h1}
                                </h3>
                                <p className="text-[#59544D] text-[15px] leading-relaxed line-clamp-3 mb-6">{guide.description}</p>
                                <div className="mt-auto flex items-center justify-between pt-5 border-t border-[#F0EAE1] text-sm text-[#8A8279]">
                                    <span>{guide.minutes} min read</span>
                                    <span className="text-[var(--text-dark)] transition-transform group-hover:translate-x-1">→</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 border border-dashed border-[#DED6CB] bg-white">
                        <p className="font-serif text-2xl text-[var(--text-dark)] mb-2">No guides match “{query}”</p>
                        <button onClick={() => { setQuery(''); setActive('All'); }} className="text-sm underline text-[var(--gold-accent-dark)]">
                            Clear search
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
