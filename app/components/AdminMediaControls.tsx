'use client';

import React, { useRef, useState } from 'react';
import { useAdmin } from './AdminContext';

export function AdminFileButton({
  kind = 'image',
  folder = 'rsk-school',
  label,
  className = '',
  onUploaded,
}: {
  kind?: 'image' | 'pdf';
  folder?: string;
  label: string;
  className?: string;
  onUploaded: (url: string) => unknown;
}) {
  const { isAdmin, uploadFile } = useAdmin();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  if (!isAdmin) return null;

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    const url = await uploadFile(file, kind, folder);
    if (url) await onUploaded(url);
    setBusy(false);
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={kind === 'pdf' ? 'application/pdf,.pdf' : 'image/*'}
        className="hidden"
        onChange={handleChange}
      />
      <button
        type="button"
        disabled={busy}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          inputRef.current?.click();
        }}
        className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded shadow bg-cyan-700 hover:bg-cyan-800 text-white disabled:opacity-60 cursor-pointer ${className}`}
      >
        {busy ? 'Uploading...' : label}
      </button>
    </>
  );
}

export function AdminRemoveButton({
  onRemove,
  label = 'Remove',
  className = '',
}: {
  onRemove: () => unknown;
  label?: string;
  className?: string;
}) {
  const { isAdmin } = useAdmin();
  if (!isAdmin) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (confirm('Remove this item?')) onRemove();
      }}
      className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold rounded shadow bg-red-600 hover:bg-red-700 text-white cursor-pointer ${className}`}
    >
      ✕ {label}
    </button>
  );
}

/**
 * Wraps any single/slot image so admins see Replace (+ optional Reset) icons on top of it.
 */
export function AdminEditableImage({
  slotKey,
  defaultSrc,
  alt,
  className = '',
  folder = 'rsk-school',
}: {
  slotKey: string;
  defaultSrc: string;
  alt: string;
  className?: string;
  folder?: string;
}) {
  const { isAdmin, getCms, saveCms } = useAdmin();
  const overrides = getCms<Record<string, string>>('page_images', {});
  const src = overrides[slotKey] || defaultSrc;

  return (
    <div className="relative w-full h-full group/adm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className={className} />
      {isAdmin && (
        <div className="absolute top-2 right-2 z-30 flex items-center gap-1.5">
          <AdminFileButton
            kind="image"
            folder={folder}
            label="Replace"
            onUploaded={(url) => saveCms('page_images', { ...overrides, [slotKey]: url })}
          />
          {overrides[slotKey] && (
            <AdminRemoveButton
              label="Reset"
              onRemove={() => {
                const next = { ...overrides };
                delete next[slotKey];
                saveCms('page_images', next);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export function toYouTubeEmbed(url: string): string | null {
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^www\./, '');
    let id = '';
    if (host === 'youtu.be') {
      id = u.pathname.slice(1).split('/')[0];
    } else if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (u.pathname.startsWith('/embed/')) id = u.pathname.split('/embed/')[1].split('/')[0];
      else if (u.pathname.startsWith('/shorts/')) id = u.pathname.split('/shorts/')[1].split('/')[0];
      else id = u.searchParams.get('v') || '';
    }
    return id ? `https://www.youtube.com/embed/${id}` : null;
  } catch {
    return null;
  }
}
