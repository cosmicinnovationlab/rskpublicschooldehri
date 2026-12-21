'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAdmin } from '@/app/components/AdminContext';

interface FormSubmission {
  _id: string;
  source: string;
  name: string;
  parentName?: string;
  className?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
  createdAt: string;
}

const EDITABLE_SECTIONS = [
  { title: 'Hero Carousel & Activities', href: '/', desc: 'Add, replace, or remove carousel slides and activity photos inline.' },
  { title: 'Photo Gallery', href: '/gallery/photos', desc: 'Upload (≤200 KB), replace, or remove photos in any category.' },
  { title: 'Video Gallery', href: '/gallery/videos', desc: 'Paste YouTube links or remove videos in any category.' },
  { title: 'Mandatory Disclosure PDFs', href: '/disclosure', desc: 'Replace official CBSE PDFs (≤1 MB) via Cloudinary.' },
  { title: 'Notice Board', href: '/notice-board', desc: 'Add, edit, or remove school notices in MongoDB.' },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const { isAdmin, logout } = useAdmin();
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((d) => {
        if (!d.isAdmin) {
          router.replace('/admin/login');
          return;
        }
        return fetch('/api/forms')
          .then((res) => res.json())
          .then((data) => setSubmissions(data.submissions || []));
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this submission?')) return;
    const res = await fetch(`/api/forms?id=${id}`, { method: 'DELETE' });
    if (res.ok) {
      setSubmissions((prev) => prev.filter((s) => s._id !== id));
    }
  };

  const filtered =
    filter === 'all' ? submissions : submissions.filter((s) => s.source === filter);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-sky-900 font-medium">
        Loading Admin Dashboard...
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-sky-50/40 py-10 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-sky-950 text-white p-6 rounded-2xl shadow">
          <div>
            <p className="text-xs uppercase tracking-widest text-cyan-300 font-semibold">
              RSK Public School
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1">Admin Dashboard</h1>
            <p className="text-sm text-sky-100 mt-1">
              Manage form submissions and edit images, PDFs, YouTube videos, and notices inline.
            </p>
          </div>
          <button
            type="button"
            onClick={async () => {
              await logout();
              router.push('/');
            }}
            className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-sm font-bold cursor-pointer"
          >
            Logout
          </button>
        </div>

        {/* Inline Edit Quick Links */}
        <div>
          <h2 className="text-lg font-bold text-sky-950 mb-3">
            Inline Website Editors (Visit any page to see Admin controls)
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {EDITABLE_SECTIONS.map((sec) => (
              <Link
                key={sec.href}
                href={sec.href}
                className="bg-white p-4 rounded-xl border border-sky-200 hover:border-cyan-500 shadow-sm transition-all"
              >
                <div className="font-bold text-sky-950 text-sm mb-1">{sec.title} →</div>
                <p className="text-xs text-slate-600">{sec.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Form Submissions */}
        <div className="bg-white rounded-2xl border border-sky-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-sky-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-sky-950">
                Form Submissions ({filtered.length})
              </h2>
              <p className="text-xs text-slate-600">
                All contact, admission, and popup enquiries saved in MongoDB.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['all', 'contact', 'admission_apply', 'admission_popup'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    filter === f
                      ? 'bg-cyan-700 text-white'
                      : 'bg-sky-50 text-sky-900 hover:bg-sky-100'
                  }`}
                >
                  {f === 'all' ? 'All' : f.replace('_', ' ').toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              No form submissions found in MongoDB yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-sky-50 text-sky-950 text-xs uppercase">
                  <tr>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Source</th>
                    <th className="py-3 px-4">Name / Student</th>
                    <th className="py-3 px-4">Phone / Email</th>
                    <th className="py-3 px-4">Details</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sky-100">
                  {filtered.map((s) => (
                    <tr key={s._id} className="hover:bg-sky-50/40">
                      <td className="py-3 px-4 text-xs text-slate-500 whitespace-nowrap">
                        {new Date(s.createdAt).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                          {s.source}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-medium text-sky-950">
                        {s.name}
                        {s.parentName && (
                          <div className="text-xs text-slate-500">Parent: {s.parentName}</div>
                        )}
                        {s.className && (
                          <div className="text-xs text-cyan-700">Class: {s.className}</div>
                        )}
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <div>{s.phone}</div>
                        <div className="text-slate-500">{s.email}</div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700 max-w-xs">
                        {s.subject && <div className="font-semibold">{s.subject}</div>}
                        <div className="line-clamp-2">{s.message}</div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleDelete(s._id)}
                          className="px-2.5 py-1 text-xs font-bold rounded bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
