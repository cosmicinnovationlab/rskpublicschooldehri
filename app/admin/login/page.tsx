'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdmin } from '@/app/components/AdminContext';

export default function AdminLoginPage() {
  const router = useRouter();
  const { setIsAdmin } = useAdmin();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setError(d.error || 'Invalid username or password');
        setLoading(false);
        return;
      }
      setIsAdmin(true);
      router.push('/admin');
    } catch {
      setError('Login failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] bg-sky-50/50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-white rounded-2xl border border-sky-200 shadow-lg p-8">
        <div className="text-center mb-6">
          <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 mb-3">
            RSK Admin Portal
          </span>
          <h1 className="text-2xl font-bold text-sky-950">Admin Login</h1>
          <p className="text-sm text-slate-600 mt-1">
            Sign in to manage images, PDFs, videos, notices, and form submissions.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-sky-950 mb-1">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2.5 border border-sky-200 rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none"
              placeholder="admin"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-sky-950 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-sky-200 rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white font-bold transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading ? 'Signing in...' : 'Sign In as Admin'}
          </button>
        </form>
      </div>
    </div>
  );
}
