import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '../lib/schoolData';

export const metadata: Metadata = {
  title: 'Students Achievements - Apps & Projects',
  description:
    'Apps, software tools, and innovation projects built and published by students of RSK Public School, Dehri on Sone, Bihar.',
  alternates: { canonical: '/students-achievements' },
  openGraph: {
    title: 'Students Achievements | RSK Public School, Dehri on Sone',
    description:
      'Explore apps and projects created by RSK Public School students across our AI Club, Robotics Club, and Science Club.',
    url: `${SITE_URL}/students-achievements`,
    type: 'website',
    locale: 'en_IN',
  },
};

const upcomingCategories = [
  {
    title: 'AI & Web Apps',
    club: 'AI Club',
    status: 'Upcoming',
    summary:
      'Student-built web applications, study utilities, and AI-powered tools developed by RSK students.',
  },
  {
    title: 'Robotics & Hardware Builds',
    club: 'Robotics Club',
    status: 'Upcoming',
    summary:
      'Working prototypes, sensor-based models, and automation projects showcased in school exhibitions.',
  },
  {
    title: 'Science & Coding Projects',
    club: 'Science & Computer Labs',
    status: 'Upcoming',
    summary:
      'Interactive science demonstrations, math visualizers, and coding projects published by students.',
  },
];

export default function StudentsAchievementsPage() {
  return (
    <div className="min-h-screen bg-white text-sky-950">
      {/* Compact Hero */}
      <section className="bg-gradient-to-br from-sky-950 via-sky-900 to-cyan-800 text-white py-14 sm:py-16">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold uppercase tracking-wider rounded-full bg-cyan-400/20 text-cyan-200 border border-cyan-300/30">
            Student Innovation Showcase
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Students Achievements
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto">
            A dedicated showcase for apps and projects built and published by students of RSK Public School.
          </p>
        </div>
      </section>

      {/* Upcoming Student Apps & Projects */}
      <section className="py-12 sm:py-16 bg-sky-50/40">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-sky-950 mb-2">
              Student Apps &amp; Projects
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
              Student-published apps and projects are upcoming and will be featured here as they are released.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingCategories.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl border border-sky-100 p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-semibold text-cyan-700 bg-cyan-50 px-2.5 py-1 rounded-full border border-cyan-200">
                      {item.club}
                    </span>
                    <span className="text-xs font-semibold text-sky-800 bg-sky-100 px-2.5 py-1 rounded-full">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-sky-950 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-sky-100 text-xs font-medium text-cyan-700">
                  Publishing soon
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center flex flex-wrap justify-center gap-3">
            <Link
              href="/academics"
              className="px-6 py-3 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white text-sm font-semibold transition-colors"
            >
              Explore AI &amp; Student Clubs
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-white hover:bg-sky-50 text-sky-900 border border-cyan-600 text-sm font-semibold transition-colors"
            >
              Submit a Student Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
