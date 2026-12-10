import PlanYourVisit from '@/components/seo/plan-your-visit';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

// The page itself is a client component, so metadata lives in the layout.
export const metadata: Metadata = pageMetadata({
    title: 'Spa & Wellness in Alappuzha',
    description:
        'Spa and wellness at Olivia Alleppey, Alappuzha. Ayurvedic therapies, signature spa treatments, a fitness centre and an indoor atrium pool overlooking the Kerala backwaters.',
    path: '/wellness',
});

export default function WellnessLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            {children}
            <PlanYourVisit topic="wellness" />
        </>
    );
}
