import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import SectionTitle from '@/app/components/SectionTitle';
import { Card, CardBody } from '@/app/components/Card';
import Button from '@/app/components/Button';

export const metadata: Metadata = {
  title: "About Us - Leadership & Vision",
  description: "Learn about RSK Public School in Bastipur, Dehri on Sone (Est. 2007, CBSE Affiliation No. 331083), our leadership, mission, and commitment to quality education.",
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-sky-50/40 py-16">
      <div className="container mx-auto px-4">
        <SectionTitle centered subtitle="Our Story, Leadership, and Commitment to Excellence">
          About RSK Public School
        </SectionTitle>

        <div className="max-w-5xl mx-auto space-y-8">
          {/* Introduction */}
          <Card>
            <CardBody className="p-8 text-center">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Established in 2007, R.S.K Public School has been a landmark of quality education in Dehri, Bihar.
                Affiliated with the Central Board of Secondary Education (CBSE), we are committed to nurturing
                young minds and shaping future leaders through holistic education.
              </p>
              <p className="text-gray-600">
                Since our founding in 2007, our journey has been marked by steady academic standards, structured
                teaching methods, and a deep commitment to student development.
              </p>
            </CardBody>
          </Card>

          {/* Leadership Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/about/director">
              <Card hover className="h-full cursor-pointer overflow-hidden">
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src="/directorsir.jpg"
                    alt="Director - RSK Public School"
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                </div>
                <CardBody className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Director's Message</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Read about our vision and commitment to educational excellence
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    Read Message →
                  </Button>
                </CardBody>
              </Card>
            </Link>

            <Link href="/about/principal">
              <Card hover className="h-full cursor-pointer overflow-hidden">
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src="/principalsir.jpeg"
                    alt="Shri Raj Narayan Singh - Principal of RSK Public School"
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                </div>
                <CardBody className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Principal's Message</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Learn about our academic leadership and student-first approach
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    Read Message →
                  </Button>
                </CardBody>
              </Card>
            </Link>

            <Link href="/about/discipline">
              <Card hover className="h-full cursor-pointer overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-sky-50 to-cyan-100 flex items-center justify-center">
                  <svg className="w-20 h-20 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <CardBody className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Discipline & Code</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Understand our values, expectations, and code of conduct
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    View Details →
                  </Button>
                </CardBody>
              </Card>
            </Link>
          </div>

          {/* Leadership Videos */}
          <Card>
            <CardBody className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Leadership Messages</h3>
              <p className="text-gray-600 text-center mb-8">
                Hear directly from our leadership about our vision, values, and commitment to excellence
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto justify-items-center">
                <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-xl overflow-hidden shadow-lg border border-sky-100 w-full max-w-[300px]">
                  <div className="aspect-[9/16] bg-slate-900 flex items-center justify-center">
                    <video
                      className="w-full h-full object-contain bg-black"
                      controls
                    >
                      <source src="/schoolvideos/rsk public school dehri director sir briefing about school.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 text-base">Director's Message</h4>
                        <p className="text-xs text-gray-600">Vision for Educational Excellence</p>
                      </div>
                    </div>
                    <p className="text-gray-700 text-xs leading-relaxed">
                      Our Director shares insights about RSK's mission and future plans.
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-cyan-50 to-green-50 rounded-xl overflow-hidden shadow-lg border border-cyan-100 w-full max-w-[300px]">
                  <div className="aspect-[9/16] bg-slate-900 flex items-center justify-center">
                    <video
                      className="w-full h-full object-contain bg-black"
                      controls
                    >
                      <source src="/schoolvideos/rsk public school dehri principal sir briefing about school and mangement.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 bg-cyan-600 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 text-base">Principal's Message</h4>
                        <p className="text-xs text-gray-600">Academic Leadership & Management</p>
                      </div>
                    </div>
                    <p className="text-gray-700 text-xs leading-relaxed">
                      Our Principal discusses academic standards and student development.
                    </p>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Management & Chief Guests */}
          <Card>
            <CardBody className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Distinguished Guests & Management</h3>
              <div className="max-w-4xl mx-auto">
                <img
                  src="/schoolimages/chief guests and management.jpeg"
                  alt="Chief Guests and Management at RSK Public School"
                  className="w-full h-80 object-cover rounded-xl shadow-lg mb-6"
                />
                <div className="text-center">
                  <h4 className="font-semibold text-gray-800 mb-2">Honored Guests & Leadership Team</h4>
                  <p className="text-gray-600">
                    RSK Public School regularly welcomes distinguished guests, educational leaders, and dignitaries
                    who support our mission of educational excellence. Our management team works tirelessly to
                    maintain the highest standards of education and infrastructure development.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardBody className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  To be a premier educational institution that nurtures intellectual curiosity, fosters critical
                  thinking, and develops well-rounded individuals who contribute positively to society. We envision
                  a learning environment where every student discovers their potential and pursues excellence.
                </p>
              </CardBody>
            </Card>

            <Card>
              <CardBody className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  To provide quality education that combines academic rigor with character development, fostering
                  creativity, innovation, and social responsibility. We are committed to creating a safe, inclusive,
                  and supportive learning environment that prepares students for the challenges of tomorrow.
                </p>
              </CardBody>
            </Card>
          </div>

          {/* Core Values */}
          <Card>
            <CardBody className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Core Values</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Excellence</h4>
                  <p className="text-gray-600 text-sm">
                    Striving for the highest standards in academics and character
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Integrity</h4>
                  <p className="text-gray-600 text-sm">
                    Upholding honesty, ethics, and moral principles in all actions
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Respect</h4>
                  <p className="text-gray-600 text-sm">
                    Valuing diversity and treating everyone with dignity
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-cyan-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Innovation</h4>
                  <p className="text-gray-600 text-sm">
                    Embracing creativity and new approaches to learning
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Compassion</h4>
                  <p className="text-gray-600 text-sm">
                    Caring for others and contributing to community welfare
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-cyan-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Resilience</h4>
                  <p className="text-gray-600 text-sm">
                    Building strength to overcome challenges and adapt
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}





