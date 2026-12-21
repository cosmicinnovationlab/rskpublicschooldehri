import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - Address, Phone & Map',
  description: 'Contact RSK Public School, Bastipur, Dehri on Sone, Rohtas, Bihar 821305. Phone: 9631160967, 8210922434, 9934958096. View campus location map and enquiry form.',
  alternates: { canonical: '/contact' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

