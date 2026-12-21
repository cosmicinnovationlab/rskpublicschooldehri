import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { schoolInfo, infrastructureDetails, SITE_URL } from '../lib/schoolData';

export const metadata: Metadata = {
  title: 'CBSE School in Dehri on Sone, Bihar (Affiliation No. 331083)',
  description:
    'RSK Public School in Bastipur, Dehri on Sone, Rohtas, Bihar (Est. 2007, CBSE Affiliation No. 331083) offers English medium education from Play/Nursery to Class XII.',
  alternates: { canonical: '/cbse-school-dehri-on-sone' },
  openGraph: {
    title: 'RSK Public School | CBSE School in Dehri on Sone, Bihar',
    description:
      'CBSE affiliated senior secondary English medium school in Bastipur, Dehri on Sone, Rohtas, Bihar. Admissions open for 2026-27.',
    url: `${SITE_URL}/cbse-school-dehri-on-sone`,
    type: 'website',
    locale: 'en_IN',
  },
};

const faqs = [
  {
    q: 'What is the CBSE affiliation number and school code of RSK Public School?',
    a: `RSK Public School is affiliated to CBSE, New Delhi up to 10+2 with Affiliation No. ${schoolInfo.affiliationNo} and School Code ${schoolInfo.schoolCode}.`,
  },
  {
    q: 'Where is RSK Public School located in Dehri on Sone?',
    a: `The campus is located at ${schoolInfo.address} - ${schoolInfo.pinCode}, near GT Road / Bastipur Mor in Dehri on Sone, Rohtas district, Bihar.`,
  },
  {
    q: 'Which classes are offered at RSK Public School?',
    a: 'We offer English medium education from Play / Nursery, LKG, and UKG through Class I to Class XII under the CBSE curriculum.',
  },
  {
    q: 'When was RSK Public School established?',
    a: `RSK Public School was established in ${schoolInfo.establishedYear} and has been serving families in Dehri on Sone and nearby areas of Rohtas district since then.`,
  },
  {
    q: 'How can parents apply for admission or check fees?',
    a: 'Parents can apply online via our Admission page, review the transparent class-wise fee structure, or visit the school office in Bastipur, Dehri on Sone.',
  },
];

const pageJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/cbse-school-dehri-on-sone#webpage`,
      url: `${SITE_URL}/cbse-school-dehri-on-sone`,
      name: 'CBSE School in Dehri on Sone, Bihar | RSK Public School',
      isPartOf: { '@id': `${SITE_URL}/#school` },
      about: { '@id': `${SITE_URL}/#school` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'CBSE School in Dehri on Sone',
          item: `${SITE_URL}/cbse-school-dehri-on-sone`,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ],
};

export default function CbseSchoolDehriPage() {
  return (
    <div className="min-h-screen" style={{ background: '#ffffff', color: '#082f49' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />

      {/* Hero */}
      <section className="py-14 sm:py-20 text-white" style={{ background: '#082f49' }}>
        <div className="container mx-auto px-4 max-w-5xl">
          <nav aria-label="Breadcrumb" className="text-xs mb-6 text-[#bae6fd]">
            <Link href="/" className="hover:underline text-[#22d3ee]">
              Home
            </Link>{' '}
            / <span>CBSE School in Dehri on Sone</span>
          </nav>

          <p className="text-xs uppercase tracking-[0.2em] mb-3" style={{ color: '#22d3ee' }}>
            CBSE Affiliation No. {schoolInfo.affiliationNo} • School Code {schoolInfo.schoolCode} • Est. {schoolInfo.establishedYear}
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif font-normal leading-tight mb-5">
            RSK Public School — CBSE Senior Secondary School in Dehri on Sone, Bihar
          </h1>
          <p className="text-base sm:text-lg text-[#e0f2fe] max-w-3xl leading-relaxed mb-8">
            Located in Bastipur, Dehri on Sone (PIN {schoolInfo.pinCode}), RSK Public School provides structured,
            English medium CBSE education from Play / Nursery to Class XII for students across Dehri and Rohtas district.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/admissions/apply"
              className="px-6 py-3 text-sm font-semibold text-white"
              style={{ background: '#0e7490' }}
            >
              Apply for Admission 2026-27
            </Link>
            <Link
              href="/admissions/fees"
              className="px-6 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10"
            >
              View Fee Structure
            </Link>
            <Link
              href="/disclosure"
              className="px-6 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10"
            >
              Mandatory CBSE Disclosure
            </Link>
          </div>
        </div>
      </section>

      {/* Key Facts & Campus */}
      <section className="py-14">
        <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#bae6fd] bg-white">
            <Image
              src="/Rsk public school dehri model image.webp"
              alt="RSK Public School campus in Bastipur, Dehri on Sone, Rohtas, Bihar"
              fill
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif mb-4">
              Academic &amp; Campus Overview
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-4">
              Founded in {schoolInfo.establishedYear} under the leadership of Director {schoolInfo.directorName} and
              Principal {schoolInfo.principalName} ({schoolInfo.principalQualification}), RSK Public School follows the
              Central Board of Secondary Education (CBSE) curriculum up to Class XII.
            </p>
            <ul className="space-y-2 text-sm text-[#082f49]">
              {infrastructureDetails.slice(0, 6).map((item) => (
                <li key={item.label} className="flex justify-between border-b border-[#bae6fd] py-1.5">
                  <span className="font-semibold">{item.label}</span>
                  <span className="text-[#475569]">{item.value}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold" style={{ color: '#0284c7' }}>
              <Link href="/academics" className="hover:underline">
                Explore CBSE Academics →
              </Link>
              <Link href="/infrastructure" className="hover:underline">
                View All Facilities →
              </Link>
              <Link href="/teachers" className="hover:underline">
                Meet Our Faculty →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NAP & Map */}
      <section className="py-12" style={{ background: '#f0f9ff' }}>
        <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-white p-6 border border-[#bae6fd]">
            <h2 className="text-xl font-serif mb-4">Official Campus Address &amp; Contact</h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="font-semibold text-[#475569]">School Name</dt>
                <dd>{schoolInfo.name}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#475569]">Address</dt>
                <dd>{schoolInfo.address} - {schoolInfo.pinCode}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#475569]">Phone Numbers</dt>
                <dd className="flex flex-wrap gap-x-3">
                  {schoolInfo.phone.split(',').map((p) => {
                    const num = p.trim();
                    return (
                      <a key={num} href={`tel:+91${num}`} className="underline text-[#082f49]">
                        +91 {num}
                      </a>
                    );
                  })}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#475569]">Email</dt>
                <dd>
                  <a href={`mailto:${schoolInfo.email}`} className="underline text-[#082f49]">
                    {schoolInfo.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#475569]">CBSE Affiliation / School Code</dt>
                <dd>Affiliation No. {schoolInfo.affiliationNo} | Code {schoolInfo.schoolCode}</dd>
              </div>
            </dl>
            <div className="mt-5">
              <Link href="/contact" className="inline-block px-5 py-2.5 text-sm font-semibold text-white" style={{ background: '#082f49' }}>
                Contact &amp; Directions
              </Link>
            </div>
          </div>

          <div className="bg-white border border-[#bae6fd] overflow-hidden">
            <iframe
              src="https://maps.google.com/maps?q=RSK%20Public%20School%2C%20Bastipur%2C%20Dehri%20on%20Sone%2C%20Bihar%20821305&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="320"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="RSK Public School Campus Map - Bastipur, Dehri on Sone"
            />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-serif mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white p-5 border border-[#bae6fd]">
                <h3 className="font-semibold text-base mb-2">{faq.q}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

