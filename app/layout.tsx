import type { Metadata, Viewport } from 'next';
import { Public_Sans, Newsreader, IBM_Plex_Mono } from 'next/font/google';
import "./globals.css";
import Header from './components/Header';
import Footer from './components/Footer';
import { AdminProvider } from './components/AdminContext';
import { schoolInfo, SITE_URL } from './lib/schoolData';

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#082f49',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${schoolInfo.name} | Best CBSE School in Dehri on Sone, Bihar`,
    template: `%s | ${schoolInfo.name}, Dehri on Sone`,
  },
  description: `${schoolInfo.name}, Bastipur, Dehri on Sone (CBSE Affiliation No. ${schoolInfo.affiliationNo}, Est. ${schoolInfo.establishedYear}) offers English medium education from Play/Nursery to Class XII in Rohtas, Bihar.`,
  authors: [{ name: schoolInfo.name }],
  creator: schoolInfo.name,
  publisher: schoolInfo.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: schoolInfo.name,
    title: `${schoolInfo.name} | Best CBSE School in Dehri on Sone, Bihar`,
    description: `CBSE affiliated English medium school in Bastipur, Dehri on Sone, Rohtas, Bihar (Est. ${schoolInfo.establishedYear}). Admissions open for 2026-27.`,
    images: [
      {
        url: '/Rsk public school dehri model image.webp',
        width: 1200,
        height: 630,
        alt: `${schoolInfo.name} Campus in Dehri on Sone, Bihar`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${schoolInfo.name} | Best CBSE School in Dehri on Sone`,
    description: `CBSE affiliated English medium school in Bastipur, Dehri on Sone, Bihar (Affiliation No. ${schoolInfo.affiliationNo}).`,
    images: ['/Rsk public school dehri model image.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }],
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['School', 'EducationalOrganization'],
  '@id': `${SITE_URL}/#school`,
  name: schoolInfo.name,
  alternateName: 'R.S.K. Public School, Dehri on Sone',
  url: SITE_URL,
  logo: `${SITE_URL}/logo%20RSK%20best%20shcool%20in%20dehri%20rohtas.png`,
  image: `${SITE_URL}/Rsk%20public%20school%20dehri%20model%20image.webp`,
  description: `CBSE-affiliated English medium senior secondary school in Bastipur, Dehri on Sone, Rohtas, Bihar (Affiliation No. ${schoolInfo.affiliationNo}, School Code ${schoolInfo.schoolCode}), established in ${schoolInfo.establishedYear}.`,
  foundingDate: schoolInfo.establishedYear,
  telephone: '+91-9631160967',
  email: schoolInfo.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Bastipur',
    addressLocality: 'Dehri on Sone',
    addressRegion: 'Bihar',
    postalCode: schoolInfo.pinCode,
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Dehri on Sone' },
    { '@type': 'AdministrativeArea', name: 'Rohtas' },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-9631160967',
      contactType: 'admissions',
      email: schoolInfo.email,
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    {
      '@type': 'ContactPoint',
      telephone: '+91-8210922434',
      contactType: 'customer support',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  ],
  sameAs: [
    'https://www.youtube.com/@rskpublicschooldehrionsone',
    'https://www.facebook.com/rskpublicschoolcbse/',
    'https://www.instagram.com/rskpublicschool/',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${publicSans.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AdminProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </AdminProvider>
      </body>
    </html>
  );
}
