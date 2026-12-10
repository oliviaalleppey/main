import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMetadata, absoluteUrl, BRAND, OG_IMAGE_URL } from '@/lib/seo';
import { getGuide, liveGuides } from '@/lib/guides';
import { getGuidePhotos, photoTopic } from '@/lib/guide-photos';
import { servicePagesFor } from '@/lib/guide-links';
import JsonLd from '@/components/seo/json-ld';
import { breadcrumbSchema, faqSchema, HOTEL_ID } from '@/lib/structured-data';

// Guides can have a publish date, so a slug that is not live yet is rendered on
// demand (and 404s until then) instead of being fixed at build time.
export const dynamicParams = true;

export function generateStaticParams() {
    return liveGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const guide = getGuide(slug);
    if (!guide) return { title: 'Guide Not Found', robots: { index: false, follow: false } };
    const { topic, featured } = photoTopic(guide);
    const [hero] = featured ? await getGuidePhotos(slug, topic, 1) : [];
    return pageMetadata({
        title: guide.title,
        description: guide.description,
        path: `/guides/${slug}`,
        image: hero?.url,
    });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const guide = getGuide(slug);
    if (!guide) notFound();

    const url = absoluteUrl(`/guides/${guide.slug}`);
    const { topic, featured } = photoTopic(guide);
    // A photo at the top only when the hotel is the subject; the strip near the
    // button always shows the property.
    const topPhotos = featured ? await getGuidePhotos(guide.slug, topic, 1) : [];
    const stripPhotos = await getGuidePhotos(`${guide.slug}-strip`, 'property', 3);
    const others = liveGuides().filter((other) => other.slug !== guide.slug);
    // Same-category guides first, then the rest, so each post links to its neighbours.
    const related = [
        ...others.filter((other) => other.category === guide.category),
        ...others.filter((other) => other.category !== guide.category),
    ].slice(0, 6);

    return (
        <main className="min-h-screen bg-[var(--surface-cream)] font-sans">
            <JsonLd
                data={[
                    {
                        '@context': 'https://schema.org',
                        '@type': 'Article',
                        headline: guide.h1,
                        description: guide.description,
                        mainEntityOfPage: url,
                        dateModified: guide.updated,
                        datePublished: guide.updated,
                        author: { '@type': 'Organization', name: BRAND },
                        publisher: { '@id': HOTEL_ID },
                        // Header photo if there is one, else a property photo, else the site card.
                        image: [topPhotos[0]?.url ?? stripPhotos[0]?.url ?? OG_IMAGE_URL],
                    },
                    faqSchema(guide.faqs),
                    breadcrumbSchema([
                        { name: 'Guides', path: '/guides' },
                        { name: guide.h1, path: `/guides/${guide.slug}` },
                    ]),
                ]}
            />

            <article className="px-6 md:px-12 pt-36 pb-16">
                <div className="max-w-3xl mx-auto">
                    <nav className="text-xs tracking-[0.2em] uppercase text-[#6B645C] mb-6">
                        <Link href="/guides" className="hover:text-[var(--text-dark)]">Guides</Link>
                    </nav>
                    <h1 className="text-4xl md:text-6xl font-serif text-[var(--text-dark)] tracking-wide leading-tight mb-8">
                        {guide.h1}
                    </h1>
                    <p className="text-xl text-[#403A35] leading-relaxed mb-10">{guide.intro}</p>

                    {topPhotos[0] && (
                        <figure className="mb-12">
                            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFE8DD]">
                                <Image
                                    src={topPhotos[0].url}
                                    alt={topPhotos[0].alt}
                                    fill
                                    priority
                                    sizes="(min-width: 768px) 768px, 100vw"
                                    className="object-cover"
                                />
                            </div>
                            <figcaption className="mt-2 text-xs tracking-[0.15em] uppercase text-[#6B645C]">
                                {topPhotos[0].caption}
                            </figcaption>
                        </figure>
                    )}

                    {guide.sections.map((section) => (
                        <section key={section.heading} className="mb-10">
                            <h2 className="text-2xl md:text-3xl font-serif text-[var(--text-dark)] mb-4">{section.heading}</h2>
                            <div className="space-y-4 text-[#403A35] text-lg leading-relaxed">
                                {section.paragraphs.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                        </section>
                    ))}

                    <section className="mt-14 mb-12">
                        <h2 className="text-2xl md:text-3xl font-serif text-[var(--text-dark)] mb-6">Frequently asked questions</h2>
                        <dl className="space-y-6">
                            {guide.faqs.map((faq) => (
                                <div key={faq.question}>
                                    <dt className="font-serif text-xl text-[var(--text-dark)] mb-2">{faq.question}</dt>
                                    <dd className="text-[#403A35] leading-relaxed">{faq.answer}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    {stripPhotos.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 md:gap-3 mb-6">
                            {stripPhotos.map((photo) => (
                                <div key={photo.url} className="relative aspect-[4/3] overflow-hidden bg-[#EFE8DD]">
                                    <Image
                                        src={photo.url}
                                        alt={photo.alt}
                                        fill
                                        sizes="(min-width: 768px) 250px, 33vw"
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="bg-white border border-[#DED6CB] p-8 text-center mb-14">
                        <p className="font-serif text-2xl text-[var(--text-dark)] mb-4">Stay at Finishing Point, Punnamada</p>
                        <Link
                            href={guide.cta.href}
                            className="inline-block bg-[var(--btn-dark)] text-white px-8 py-3 text-[11px] tracking-[0.22em] uppercase"
                        >
                            {guide.cta.label}
                        </Link>
                    </div>

                    <h2 className="text-xl font-serif text-[var(--text-dark)] mb-4">At Olivia Alleppey</h2>
                    <ul className="grid gap-4 sm:grid-cols-3 mb-14">
                        {servicePagesFor(guide).map((service) => (
                            <li key={service.href}>
                                <Link href={service.href} className="block bg-white border border-[#DED6CB] hover:border-[var(--gold-accent)] transition-colors p-5 h-full">
                                    <span className="block font-serif text-lg text-[var(--text-dark)] mb-1">{service.label}</span>
                                    <span className="block text-sm text-[#59544D] leading-relaxed">{service.blurb}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <h2 className="text-xl font-serif text-[var(--text-dark)] mb-4">More guides</h2>
                    <ul className="space-y-2">
                        {related.map((other) => (
                            <li key={other.slug}>
                                <Link href={`/guides/${other.slug}`} className="underline text-[#403A35] hover:text-[var(--text-dark)]">
                                    {other.h1}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </article>
        </main>
    );
}
