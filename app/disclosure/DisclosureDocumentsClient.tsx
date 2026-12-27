'use client';

import { Card, CardBody, CardHeader } from '@/app/components/Card';
import { DocumentItem } from '@/app/types/index';
import { useAdmin } from '@/app/components/AdminContext';
import { AdminFileButton } from '@/app/components/AdminMediaControls';

export default function DisclosureDocumentsClient({
  initialDocs,
}: {
  initialDocs: DocumentItem[];
}) {
  const { isAdmin, getCms, saveCms } = useAdmin();
  const docs = getCms<DocumentItem[]>('disclosure_docs', initialDocs).filter(
    (d) => d.id !== '15' && !d.title.toLowerCase().includes('fee structure')
  );

  const documentsByCategory = docs.reduce((acc, doc) => {
    if (!acc[doc.category]) acc[doc.category] = [];
    acc[doc.category].push(doc);
    return acc;
  }, {} as Record<string, DocumentItem[]>);

  return (
    <>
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
