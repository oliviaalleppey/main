import Link from "next/link";
import { guidesForTopic, type GuideTopic } from "@/lib/guide-links";
import { clipDescription } from "@/lib/seo";

/**
 * A short "Plan your visit" block linking to a few travel guides, shown on the
 * hotel's service pages. It is plain server-rendered links, so crawlers and
 * readers can both follow them. It renders nothing if no guide is live.
 */
export default function PlanYourVisit({ topic, heading = "Plan your visit" }: { topic: GuideTopic; heading?: string }) {
    const guides = guidesForTopic(topic, 4);
    if (guides.length === 0) return null;

    return (
        <section className="bg-[#FAF7F0] border-t border-[#E8E0D2] px-6 md:px-12 py-14 md:py-20 font-sans" aria-label={heading}>
            <div className="max-w-5xl mx-auto">
                <p className="text-[10px] tracking-[0.45em] uppercase text-[var(--gold-accent-dark)] mb-3 text-center">Travel guides</p>
                <h2 className="font-serif text-[1.75rem] md:text-[2.25rem] text-[var(--text-dark)] mb-10 text-center">{heading}</h2>
                <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
                    {guides.map((guide) => (
                        <li key={guide.slug}>
                            <Link href={`/guides/${guide.slug}`} className="group block">
                                <span className="block font-serif text-xl text-[var(--text-dark)] group-hover:text-[var(--gold-accent-dark)] transition-colors">
                                    {guide.h1}
                                </span>
                                <span className="block mt-1 text-[15px] leading-relaxed text-[#59544D]">
                                    {clipDescription(guide.description, 120)}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <p className="mt-10 text-center">
                    <Link
                        href="/guides"
                        className="text-[11px] tracking-[0.25em] uppercase text-[var(--gold-accent-dark)] border-b border-[var(--gold-accent-dark)] pb-1"
                    >
                        See all travel guides
                    </Link>
                </p>
            </div>
        </section>
    );
}
