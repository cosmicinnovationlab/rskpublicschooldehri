'use client';

import { useState } from 'react';
import SectionTitle from '@/app/components/SectionTitle';
import { Card, CardBody, CardHeader } from '@/app/components/Card';
import Button from '@/app/components/Button';
import { schoolInfo } from '@/app/lib/schoolData';
import QuickContactSection from './QuickContactSection';
import { AdminEditableImage } from '@/app/components/AdminMediaControls';

// NOTE: Metadata export removed because this is now a Client Component.
// Move metadata to a separate layout.tsx or keep a server wrapper if needed.

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyE-tLhZAjWSY0aCKkbMp7fTxD4ffPSUGBAi8_6ksRDDjXdKoAj3QI-zE3TtZlsPM2D/exec';

type FormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
};

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  consent: false,
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('email', form.email);
      formData.append('phone', form.phone);
      formData.append('subject', form.subject);
      formData.append('message', form.message);
    
      await Promise.allSettled([
        fetch('/api/forms', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ source: 'contact', ...form }),
        }),
        fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          body: formData,
        }),
      ]);
    
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      console.error('Form submission error:', err);
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or contact us directly.');
    }
  };

  return (
    <div className="min-h-screen bg-sky-50/40 py-16">
      <div className="container mx-auto px-4">
        <SectionTitle centered subtitle="We're here to help and answer any questions">
          Contact Us
        </SectionTitle>

        <div className="max-w-6xl mx-auto">
          <QuickContactSection />
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              {/* Educational Counsellor Card */}
              <Card className="border border-cyan-200 bg-gradient-to-b from-sky-50/70 to-white">
                <CardHeader className="bg-sky-950 text-white">
                  <p className="text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">
                    Admission Counselling
                  </p>
                  <h3 className="text-xl font-bold mt-0.5">Educational Counsellor</h3>
                </CardHeader>
                <CardBody className="flex flex-col items-center text-center space-y-3 py-6">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-cyan-500/30 bg-white shadow-md">
                    <AdminEditableImage
                      slotKey="counselor_shweta"
                      defaultSrc="/shwetamam.png"
                      alt="Shweta Prakash Ma'am - Educational Counsellor"
                      className="w-full h-full object-cover"
                      folder="rsk-staff"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-sky-950">Shweta Prakash Ma&apos;am</h4>
                    <p className="text-xs font-semibold text-cyan-700 uppercase tracking-wide mt-0.5">
                      Educational Counsellor
                    </p>
                  </div>
                  <p className="text-xs text-slate-600">
                    For any admission-related queries, guidance, or campus visit scheduling:
                  </p>
                  <a
                    href="tel:+918340774239"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-sm shadow transition-colors"
                  >
                    📞 +91 83407 74239
                  </a>
                </CardBody>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="text-xl font-bold text-gray-900">Get in Touch</h3>
                </CardHeader>
                <CardBody className="space-y-6">
                  {/* Address */}
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-cyan-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h4 className="font-semibold text-gray-900">Address</h4>
                    </div>
                    <p className="text-gray-700 ml-[3.25rem]">
                      {schoolInfo.address}<br />
                      PIN: {schoolInfo.pinCode}
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                      </div>
                      <h4 className="font-semibold text-gray-900">Phone</h4>
                    </div>
                    <a href={`tel:${schoolInfo.phone}`} className="text-gray-700 hover:text-cyan-600 ml-[3.25rem]">
                      {schoolInfo.phone}
                    </a>
                  </div>

                  {/* Email */}
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-cyan-700" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                      </div>
                      <h4 className="font-semibold text-gray-900">Email</h4>
                    </div>
                    <a href={`mailto:${schoolInfo.email}`} className="text-gray-700 hover:text-cyan-600 ml-[3.25rem] break-all">
                      {schoolInfo.email}
                    </a>
                  </div>

                  {/* Office Hours */}
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-cyan-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h4 className="font-semibold text-gray-900">Office Hours</h4>
                    </div>
                    <div className="ml-[3.25rem] text-gray-700 space-y-1">
                      <p>Monday - Friday: 8:00 AM - 3:00 PM</p>
                      <p>Saturday: 8:00 AM - 12:00 PM</p>
                      <p className="text-sm text-gray-500">Sunday: Closed</p>
                    </div>
                  </div>
                </CardBody>
              </Card>

              {/* Quick Links */}
              <Card>
                <CardHeader>
                  <h3 className="text-xl font-bold text-gray-900">Quick Actions</h3>
                </CardHeader>
                <CardBody className="space-y-4">
                  <Button href="/admissions/apply" variant="primary" className="w-full">
                    Apply for Admission
                  </Button>
                  <Button href="/disclosure" variant="outline" className="w-full">
                    View Documents
                  </Button>
                </CardBody>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div id="contact-form">
                <Card>
                  <CardHeader>
                    <h3 className="text-2xl font-bold text-gray-900">Send us a Message</h3>
                    <p className="text-gray-600 mt-1">Fill out the form below and we'll get back to you soon</p>
                  </CardHeader>
                  <CardBody>
                    {/* Success banner */}
                    {status === 'success' && (
                      <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                        <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <div>
                          <p className="text-green-800 font-medium">Message sent successfully!</p>
                          <p className="text-green-700 text-sm mt-0.5">We'll get back to you within 24–48 hours.</p>
                        </div>
                      </div>
                    )}

                    {/* Error banner */}
                    {status === 'error' && (
                      <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                        <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        <p className="text-red-700 text-sm">{errorMsg}</p>
                      </div>
                    )}

                    <form className="space-y-6" onSubmit={handleSubmit}>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="contact-name"
                            name="name"
                            required
                            value={form.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                            placeholder="Enter your name"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            value={form.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        <div>
                          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                            Subject *
                          </label>
                          <select
                            id="subject"
                            name="subject"
                            required
                            value={form.subject}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all"
                          >
                            <option value="">Select a subject</option>
                            <option value="admission">Admission Enquiry</option>
                            <option value="general">General Enquiry</option>
                            <option value="academic">Academic Information</option>
                            <option value="infrastructure">Infrastructure &amp; Facilities</option>
                            <option value="teaching-job">Teaching Job</option>
                            <option value="additional-staff">Additional Staff</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={6}
                          value={form.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent outline-none transition-all resize-none placeholder:text-gray-400"
                          placeholder="Tell us more about your enquiry..."
                        />
                      </div>

                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          id="consent"
                          name="consent"
                          required
                          checked={form.consent}
                          onChange={handleChange}
                          className="mt-1 w-4 h-4 text-cyan-600 border-gray-300 rounded focus:ring-cyan-600"
                        />
                        <label htmlFor="consent" className="text-sm text-gray-700">
                          I agree to the collection and processing of my personal data for the purpose of responding to my enquiry.
                        </label>
                      </div>

                      <div className={status === 'loading' ? 'opacity-60 pointer-events-none w-full md:w-auto' : 'w-full md:w-auto'}>
                        <Button type="submit" variant="primary" size="lg" className="w-full md:w-auto">
                          {status === 'loading' ? (
                            <>
                              <svg className="w-5 h-5 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                              </svg>
                              Sending...
                            </>
                          ) : (
                            <>
                              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                              </svg>
                              Send Message
                            </>
                          )}
                        </Button>
                      </div>
                    </form>

                    {/* Note */}
                    <div className="mt-6 p-4 bg-sky-50 rounded-lg border border-sky-100">
                      <p className="text-sm text-gray-700">
                        <strong>Note:</strong> For urgent matters, please call us directly at {schoolInfo.phone}.
                        We typically respond to enquiries within 24-48 hours during working days.
                      </p>
                    </div>
                  </CardBody>
                </Card>
              </div>

              {/* Map */}
              <Card className="mt-8">
                <CardHeader>
                  <h3 className="text-xl font-bold text-gray-900">Location Map</h3>
                </CardHeader>
                <CardBody className="p-0">
                  <div className="w-full h-96 rounded-b-xl overflow-hidden">
                    <iframe
                      src="https://maps.google.com/maps?q=RSK%20Public%20School%2C%20Bastipur%2C%20Dehri%20on%20Sone%2C%20Bihar%20821305&t=&z=15&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="RSK Public School Campus Location - Bastipur, Dehri on Sone, Bihar"
                    />
                  </div>
                  <div className="p-4 bg-sky-50/40 border-t">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">
                          {schoolInfo.address} - {schoolInfo.pinCode}
                        </p>
                        <p className="text-xs text-gray-500">RSK Public School, Bastipur, Dehri on Sone</p>
                      </div>
                      <a
                        href="https://maps.google.com/?q=RSK+Public+School+Bastipur+Dehri+on+Sone+Bihar+821305"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-medium text-sm px-3 py-2 bg-white rounded-lg border hover:bg-sky-50 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Open in Maps
                      </a>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}