'use client';

import SectionTitle from '@/app/components/SectionTitle';
import { useAdmin } from '@/app/components/AdminContext';
import { AdminRemoveButton, toYouTubeEmbed } from '@/app/components/AdminMediaControls';

export interface VideoItem {
  title: string;
  src: string;
  description: string;
}

export interface VideoCategory {
  name: string;
  videos: VideoItem[];
  color: string;
  icon: string;
}

const colorClasses: Record<string, string> = {
  blue: 'from-cyan-500 to-cyan-600',
  green: 'from-green-500 to-green-600',
  amber: 'from-cyan-600 to-cyan-700',
  purple: 'from-cyan-500 to-cyan-600',
  red: 'from-red-500 to-red-600',
  indigo: 'from-cyan-600 to-cyan-700',
};

export default function VideoGalleryClient({
  initialCategories,
}: {
  initialCategories: VideoCategory[];
}) {
  const { isAdmin, getCms, saveCms } = useAdmin();
  const videoCategories = getCms<VideoCategory[]>('video_gallery', initialCategories);
  const totalVideos = videoCategories.reduce((sum, category) => sum + category.videos.length, 0);

  const handleAddYouTube = (catIdx: number) => {
    const rawUrl = prompt('Paste YouTube video URL:');
    if (!rawUrl) return;
    const embedUrl = toYouTubeEmbed(rawUrl);
    if (!embedUrl) {
      alert('Please enter a valid YouTube link (youtube.com or youtu.be).');
      return;
    }
    const title = prompt('Video title:', 'RSK Public School Video') || 'RSK Public School Video';
    const description = prompt('Short description:', 'Watch video from RSK Public School') || '';

    const updated = videoCategories.map((c, i) =>
      i === catIdx ? { ...c, videos: [...c.videos, { title, src: embedUrl, description }] } : c
    );
    saveCms('video_gallery', updated);
  };

  return (
    <div className="min-h-screen bg-sky-50/40 py-16">
      <div className="container mx-auto px-4">
        <SectionTitle centered subtitle="Watch authentic videos from RSK events, performances, and testimonials">
          Video Gallery - {totalVideos} Videos Available
        </SectionTitle>

        <div className="max-w-7xl mx-auto">
          {videoCategories.map((category, categoryIndex) => (
            <div key={category.name} className="mb-12">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${
                      colorClasses[category.color] || 'from-cyan-500 to-sky-600'
                    } rounded-xl flex items-center justify-center text-white text-xl shadow-lg`}
                  >
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{category.name}</h3>
                    <p className="text-gray-600">
                      {category.videos.length} {category.videos.length === 1 ? 'Video' : 'Videos'}
                    </p>
                  </div>
                </div>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleAddYouTube(categoryIndex)}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white shadow cursor-pointer"
                  >
                    + Add YouTube Link
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                {category.videos.map((video, videoIndex) => {
                  const isYouTube = video.src.includes('youtube.com/embed/');
                  return (
                    <div
                      key={`${video.title}-${videoIndex}`}
                      className="bg-white rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 overflow-hidden w-full max-w-[280px] relative"
                    >
                      <div className="relative aspect-[9/16] bg-slate-900 flex items-center justify-center">
                        {isYouTube ? (
                          <iframe
                            src={video.src}
                            title={video.title}
                            className="w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <video className="w-full h-full object-contain bg-black" controls preload="metadata">
                            <source src={video.src} type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                        )}
                        {isAdmin && (
                          <div className="absolute top-2 right-2 z-20">
                            <AdminRemoveButton
                              label="Del"
                              onRemove={() => {
                                const updated = videoCategories.map((c, i) =>
                                  i === categoryIndex
                                    ? { ...c, videos: c.videos.filter((_, j) => j !== videoIndex) }
                                    : c
                                );
                                saveCms('video_gallery', updated);
                              }}
                            />
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-gray-900 mb-2 text-sm">{video.title}</h4>
                        <p className="text-gray-600 text-xs leading-relaxed">{video.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
