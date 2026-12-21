'use client';

import { useState } from 'react';
import SectionTitle from '@/app/components/SectionTitle';
import { Card, CardBody } from '@/app/components/Card';
import { useAdmin } from '@/app/components/AdminContext';
import { AdminRemoveButton } from '@/app/components/AdminMediaControls';

export interface NoticeItem {
  id: string;
  tag: string;
  title: string;
  body: string;
  tone: 'red' | 'green' | 'cyan';
}

const DEFAULT_NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    tag: 'URGENT',
    title: 'Class X & XII Board Exam Schedule Released',
    body: 'CBSE has released the official examination schedule for Class X and XII board exams. Students are advised to check their roll numbers and exam centers.',
    tone: 'red',
  },
  {
    id: 'n2',
    tag: 'ACHIEVEMENT',
    title: '100% Pass Rate in Class XII Results',
    body: 'RSK Public School achieves remarkable 100% pass percentage in CBSE Class XII examinations with 90% students scoring above 80%.',
    tone: 'green',
  },
  {
    id: 'n3',
    tag: 'ADMISSION',
    title: 'New Session 2026-27 Admissions Open',
    body: "Admissions are now open for all classes from Nursery to Class XI. Limited seats available. Apply now to secure your child's future.",
    tone: 'cyan',
  },
];

const toneBorder = {
  red: 'border-l-4 border-red-500',
  green: 'border-l-4 border-green-500',
  cyan: 'border-l-4 border-cyan-500',
};
const toneDot = { red: 'bg-red-500', green: 'bg-green-500', cyan: 'bg-cyan-500' };
const toneText = { red: 'text-red-600', green: 'text-green-600', cyan: 'text-cyan-600' };

export default function NoticeBoardClient() {
  const { isAdmin, getCms, saveCms } = useAdmin();
  const notices = getCms<NoticeItem[]>('notices', DEFAULT_NOTICES);
  const [editing, setEditing] = useState<NoticeItem | null>(null);

  const handleAdd = () => {
    const title = prompt('Notice Title:');
    if (!title) return;
    const body = prompt('Notice Description:') || '';
    const tag = (prompt('Tag (e.g. URGENT, NOTICE, ADMISSION):', 'NOTICE') || 'NOTICE').toUpperCase();
    const next: NoticeItem[] = [
      { id: `n-${Date.now()}`, tag, title, body, tone: 'cyan' },
      ...notices,
    ];
    saveCms('notices', next);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const next = notices.map((n) => (n.id === editing.id ? editing : n));
    saveCms('notices', next);
    setEditing(null);
  };

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle centered subtitle="Breaking news and important updates from RSK Public School">
          Latest News
        </SectionTitle>

        {isAdmin && (
          <div className="max-w-6xl mx-auto mb-6 flex justify-end">
            <button
              type="button"
              onClick={handleAdd}
              className="px-4 py-2 text-xs font-bold rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white shadow cursor-pointer"
            >
              + Add Notice
            </button>
          </div>
        )}

        {editing && (
          <form
            onSubmit={handleSaveEdit}
            className="max-w-2xl mx-auto mb-8 p-5 bg-sky-50 border border-cyan-200 rounded-xl space-y-3"
          >
            <h3 className="font-bold text-sky-950 text-sm">Edit Notice</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                value={editing.tag}
                onChange={(e) => setEditing({ ...editing, tag: e.target.value })}
                placeholder="Tag"
                className="px-3 py-2 border border-sky-200 rounded bg-white text-sm"
              />
              <select
                value={editing.tone}
                onChange={(e) =>
                  setEditing({ ...editing, tone: e.target.value as NoticeItem['tone'] })
                }
                className="px-3 py-2 border border-sky-200 rounded bg-white text-sm"
              >
                <option value="cyan">Cyan</option>
                <option value="red">Red (Urgent)</option>
                <option value="green">Green (Achievement)</option>
              </select>
            </div>
            <input
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              placeholder="Title"
              required
              className="w-full px-3 py-2 border border-sky-200 rounded bg-white text-sm"
            />
            <textarea
              value={editing.body}
              onChange={(e) => setEditing({ ...editing, body: e.target.value })}
              placeholder="Notice text"
              rows={3}
              required
              className="w-full px-3 py-2 border border-sky-200 rounded bg-white text-sm"
            />
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-3 py-1.5 text-xs font-semibold rounded border border-sky-300 text-sky-900 bg-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 text-xs font-bold rounded bg-cyan-700 text-white"
              >
                Save Notice
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {notices.map((notice) => (
            <Card key={notice.id} hover className={`${toneBorder[notice.tone]} shadow-lg`}>
              <CardBody>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className={`w-3 h-3 ${toneDot[notice.tone]} rounded-full mt-2`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className={`text-xs ${toneText[notice.tone]} font-semibold`}>
                        {notice.tag}
                      </div>
                      {isAdmin && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setEditing(notice)}
                            className="px-2 py-0.5 text-[11px] font-bold rounded bg-sky-100 text-sky-900 hover:bg-sky-200 cursor-pointer"
                          >
                            Edit
                          </button>
                          <AdminRemoveButton
                            label="Del"
                            onRemove={() =>
                              saveCms(
                                'notices',
                                notices.filter((n) => n.id !== notice.id)
                              )
                            }
                          />
                        </div>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{notice.title}</h3>
                    <p className="text-gray-600 text-sm">{notice.body}</p>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
