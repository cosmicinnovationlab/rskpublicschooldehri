'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Card, CardBody, CardHeader } from '@/app/components/Card';
import { DocumentItem } from '@/app/types/index';
import { useAdmin } from '@/app/components/AdminContext';
import { AdminFileButton, AdminRemoveButton } from '@/app/components/AdminMediaControls';

const NEW_CATEGORY_VALUE = '__new__';

export default function DisclosureDocumentsClient({
  initialDocs,
}: {
  initialDocs: DocumentItem[];
}) {
  const { isAdmin, getCms, saveCms, uploadFile } = useAdmin();
  const docs = getCms<DocumentItem[]>('disclosure_docs', initialDocs).filter(
    (d) => d.id !== '15' && !d.title.toLowerCase().includes('fee structure')
  );

  const documentsByCategory = useMemo(
    () =>
      docs.reduce((acc, doc) => {
        if (!acc[doc.category]) acc[doc.category] = [];
        acc[doc.category].push(doc);
        return acc;
      }, {} as Record<string, DocumentItem[]>),
    [docs]
  );

  const existingCategories = useMemo(
    () => Object.keys(documentsByCategory),
    [documentsByCategory]
  );

  const [newTitle, setNewTitle] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [adding, setAdding] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeCategory = selectedCategory || existingCategories[0] || NEW_CATEGORY_VALUE;

  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    const category =
      activeCategory === NEW_CATEGORY_VALUE ? customCategory.trim() : activeCategory.trim();

    if (!title) {
      alert('Please enter a document title.');
      return;
    }
    if (!category) {
      alert('Please select or enter a category.');
      return;
    }
    if (!selectedFile) {
      alert('Please choose a PDF file to upload.');
      return;
    }

    setAdding(true);
    try {
      const url = await uploadFile(selectedFile, 'pdf', 'rsk-disclosures');
      if (!url) return;

      const today = new Date().toISOString().slice(0, 10);
      const newDoc: DocumentItem = {
        id: `doc-${Date.now()}`,
        title,
        category,
        fileUrl: url,
        updatedAt: today,
      };

      const saved = await saveCms('disclosure_docs', [...docs, newDoc]);
      if (saved) {
        setNewTitle('');
        setCustomCategory('');
        setSelectedCategory(category);
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    } finally {
      setAdding(false);
    }
  };

  return (
    <>
      {isAdmin && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-cyan-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Add New Document</h3>
                <p className="text-xs text-gray-500">Admin only — upload a new PDF document (max 1 MB)</p>
              </div>
            </div>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleAddDocument} className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="doc-title" className="block text-sm font-medium text-gray-700 mb-1">
                  Document Title
                </label>
                <input
                  id="doc-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Fire Safety Certificate 2026"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  required
                />
              </div>

              <div>
                <label htmlFor="doc-category" className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  id="doc-category"
                  value={activeCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-cyan-600"
                >
                  {existingCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                  <option value={NEW_CATEGORY_VALUE}>+ New Category...</option>
                </select>
              </div>

              {activeCategory === NEW_CATEGORY_VALUE && (
                <div>
                  <label htmlFor="doc-new-category" className="block text-sm font-medium text-gray-700 mb-1">
                    New Category Name
                  </label>
                  <input
                    id="doc-new-category"
                    type="text"
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    placeholder="e.g., Safety Certificates"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600"
                    required
                  />
                </div>
              )}

              <div>
                <label htmlFor="doc-pdf" className="block text-sm font-medium text-gray-700 mb-1">
                  PDF File
                </label>
                <input
                  id="doc-pdf"
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setSelectedFile(file);
                    if (file && !newTitle.trim()) {
                      setNewTitle(file.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').trim());
                    }
                  }}
                  className="w-full text-sm text-gray-700 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-cyan-50 file:text-cyan-800 hover:file:bg-cyan-100"
                  required
                />
              </div>

              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  disabled={adding}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-cyan-700 hover:bg-cyan-800 text-white text-sm font-semibold rounded-lg disabled:opacity-60 cursor-pointer transition-colors"
                >
                  {adding ? 'Uploading...' : '+ Add Document'}
                </button>
              </div>
            </form>
          </CardBody>
        </Card>
      )}

      {Object.entries(documentsByCategory).map(([category, categoryDocs]) => (
        <Card key={category}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">{category}</h3>
            </div>
          </CardHeader>
          <CardBody>
            <div className="space-y-3">
              {categoryDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4 bg-sky-50/40 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                    <svg className="w-8 h-8 text-red-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">{doc.title}</div>
                      <div className="text-sm text-gray-500">Last Updated: {doc.updatedAt || 'Recently'}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isAdmin && (
                      <>
                        <AdminFileButton
                          kind="pdf"
                          folder="rsk-disclosures"
                          label="Replace PDF"
                          onUploaded={(url) => {
                            const today = new Date().toISOString().slice(0, 10);
                            const updated = docs.map((d) =>
                              d.id === doc.id ? { ...d, fileUrl: url, updatedAt: today } : d
                            );
                            saveCms('disclosure_docs', updated);
                          }}
                        />
                        <AdminRemoveButton
                          label="Delete"
                          onRemove={() => {
                            const updated = docs.filter((d) => d.id !== doc.id);
                            saveCms('disclosure_docs', updated);
                          }}
                        />
                      </>
                    )}
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors text-sm font-medium"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      ))}
    </>
  );
}
