'use client';

import Image from 'next/image';
import { useAdmin } from './AdminContext';
import { AdminFileButton, AdminRemoveButton } from './AdminMediaControls';

export interface ActivityCard {
  src: string;
  alt: string;
  title: string;
  desc: string;
  tag: string;
}

const DEFAULT_ACTIVITIES: ActivityCard[] = [
  {
    src: '/schoolimages/rsk public school dehri students NCC cadet stunt girls and boys (1).jpeg',
    alt: 'NCC cadet activities developing discipline and leadership',
    title: 'NCC Training',
    desc: 'Building discipline, leadership, and patriotic values through NCC activities',
    tag: 'Leadership',
  },
  {
    src: '/activitiesandevent/rsk public school dehri annuals day celebration.jpg',
    alt: 'Students showcasing talents in annual day celebration at RSK',
    title: 'Annual Day Celebration',
    desc: 'Grand annual celebration with dance, drama, music, and cultural performances',
    tag: 'Culture',
  },
  {
    src: '/activitiesandevent/rsk public school dehri sports day celebration.jpg',
    alt: 'Students participating in exciting sports day events',
    title: 'Sports Day Events',
    desc: 'Exciting sports competitions fostering teamwork, fitness, and healthy competition',
    tag: 'Sports',
  },
  {
    src: '/activitiesandevent/rsk public school dehri science fair innovation.jpg',
    alt: 'Students presenting innovative science projects',
    title: 'Science Fair & Innovation',
    desc: 'Encouraging scientific thinking and innovation through hands-on project exhibitions',
    tag: 'Innovation',
  },
];

export default function HomeActivitiesClient() {
  const { isAdmin, getCms, saveCms } = useAdmin();
  const items = getCms<ActivityCard[]>('home_activities', DEFAULT_ACTIVITIES);

  return (
    <>
      {isAdmin && (
        <div className="max-w-7xl mx-auto mb-5 flex justify-end">
          <AdminFileButton
            kind="image"
            folder="rsk-activities"
            label="+ Add Activity Photo"
            onUploaded={(url) => {
              const title = prompt('Activity Title:', 'School Event') || 'School Event';
              const tag = prompt('Tag (e.g. Sports, Culture):', 'Campus') || 'Campus';
              const desc = prompt('Short description:', 'Student activity at RSK Public School') || '';
              saveCms('home_activities', [...items, { src: url, alt: title, title, desc, tag }]);
            }}
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {items.map((item, idx) => (
          <div
            key={`${item.title}-${idx}`}
            className="relative p-2 bg-transparent border border-[#bae6fd]"
            style={{ boxShadow: '0 24px 60px -28px rgba(8,47,73,0.25)' }}
          >
            <div
              className="absolute -top-3 left-5 px-3 py-1 text-[10px] font-bold uppercase tracking-wider z-10"
              style={{ background: '#22d3ee', color: '#082f49' }}
            >
              {item.tag}
            </div>
            <div className="relative h-48 overflow-hidden mt-2">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
              {isAdmin && (
                <div className="absolute top-2 right-2 z-20 flex gap-1">
                  <AdminFileButton
                    kind="image"
                    folder="rsk-activities"
                    label="Replace"
                    onUploaded={(url) =>
                      saveCms(
                        'home_activities',
                        items.map((it, i) => (i === idx ? { ...it, src: url } : it))
                      )
                    }
                  />
                  {items.length > 1 && (
                    <AdminRemoveButton
                      label="Del"
                      onRemove={() =>
                        saveCms(
                          'home_activities',
                          items.filter((_, i) => i !== idx)
                        )
                      }
                    />
                  )}
                </div>
              )}
            </div>
            <div className="p-5">
              <h4
                className="text-base mb-1.5 font-semibold"
                style={{ color: '#082f49', fontFamily: "var(--font-display, 'Newsreader', serif)" }}
              >
                {item.title}
              </h4>
              <p className="text-xs leading-relaxed" style={{ color: '#475569' }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
