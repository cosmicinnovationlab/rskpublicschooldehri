'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

type CmsStore = Record<string, unknown>;

interface AdminContextValue {
  isAdmin: boolean;
  cms: CmsStore;
  setIsAdmin: (v: boolean) => void;
  getCms: <T>(key: string, fallback: T) => T;
  saveCms: (key: string, data: unknown) => Promise<boolean>;
  uploadFile: (file: File, kind?: 'image' | 'pdf', folder?: string) => Promise<string | null>;
  logout: () => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [cms, setCms] = useState<CmsStore>({});

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((d) => setIsAdmin(Boolean(d.isAdmin)))
      .catch(() => {});

    fetch('/api/cms')
      .then((r) => r.json())
      .then((d) => {
        if (d?.content && typeof d.content === 'object') setCms(d.content);
      })
      .catch(() => {});
  }, []);

  const getCms = useCallback(
    <T,>(key: string, fallback: T): T => (key in cms && cms[key] !== null ? (cms[key] as T) : fallback),
    [cms]
  );

  const saveCms = useCallback(async (key: string, data: unknown) => {
    const res = await fetch('/api/cms', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, data }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      alert(err.error || 'Failed to save changes.');
      return false;
    }
    setCms((prev) => ({ ...prev, [key]: data }));
    return true;
  }, []);

  const uploadFile = useCallback(async (file: File, kind: 'image' | 'pdf' = 'image', folder = 'rsk-school') => {
    const maxBytes = kind === 'pdf' ? 1024 * 1024 : 200 * 1024;
    if (kind === 'pdf' && file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Please select a valid PDF file.');
      return null;
    }
    if (kind === 'image' && !file.type.startsWith('image/')) {
      alert('Please select a valid image file.');
      return null;
    }
    if (file.size > maxBytes) {
      alert(kind === 'pdf' ? 'PDF must be under 1 MB.' : 'Image must be under 200 KB.');
      return null;
    }

    const fd = new FormData();
    fd.append('file', file);
    fd.append('kind', kind);
    fd.append('folder', folder);

    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.url) {
      alert(data.error || 'Upload failed.');
      return null;
    }
    return data.url as string;
  }, []);

  const logout = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setIsAdmin(false);
  }, []);

  return (
    <AdminContext.Provider value={{ isAdmin, cms, setIsAdmin, getCms, saveCms, uploadFile, logout }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used inside AdminProvider');
  }
  return ctx;
}
