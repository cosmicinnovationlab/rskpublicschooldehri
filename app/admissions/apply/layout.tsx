import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Apply Online - Admission Form 2026-27',
  description: 'Apply online for Nursery to Class XII admission 2026-27 at RSK Public School, Bastipur, Dehri on Sone, Bihar (CBSE Affiliation No. 331083).',
  alternates: { canonical: '/admissions/apply' },
};

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  return children;
}

