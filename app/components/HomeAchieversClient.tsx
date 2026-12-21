'use client';

import Image from 'next/image';
import { useAdmin } from './AdminContext';
import { AdminFileButton, AdminRemoveButton, toYouTubeEmbed } from './AdminMediaControls';

const DEFAULT_BOARD_IMG = '/achievements/RSK Public School Board Achievers Celebration.png';
const DEFAULT_TOPPER_VIDEO = '/achievements/girl_topper_93_percent_video_rsk_public_school_bastipur_dehri.mp4';

export function BoardAchieversMedia() {
  const { isAdmin, getCms, saveCms } = useAdmin();
  const overrides = getCms<Record<string, string>>('page_images', {});
  const src = overrides.board_achievers || DEFAULT_BOARD_IMG;

  return (
    <div className="relative w-full aspect-[16/10]">
      <Image
        src={src}
        alt="RSK Public School CBSE Board Achievers Celebration with faculty and toppers"
        fill
        sizes="(max-width: 1024px) 100vw, 900px"
        className="object-cover"
      />
      {isAdmin && (
        <div className="absolute top-3 right-3 z-20 flex gap-1.5">
          <AdminFileButton
            kind="image"
            folder="rsk-achievements"
            label="Replace Image"
            onUploaded={(url) => saveCms('page_images', { ...overrides, board_achievers: url })}
          />
          {overrides.board_achievers && (
            <AdminRemoveButton
              label="Reset"
              onRemove={() => {
                const next = { ...overrides };
                delete next.board_achievers;
                saveCms('page_images', next);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export function TopperVideoMedia() {
  const { isAdmin, getCms, saveCms } = useAdmin();
  const overrides = getCms<Record<string, string>>('page_images', {});
  const videoSrc = overrides.topper_video || DEFAULT_TOPPER_VIDEO;
  const isYouTube = videoSrc.includes('youtube.com/embed/');

  const handleReplaceVideo = () => {
    const raw = prompt('Paste YouTube video URL for Topper Testimonial:');
    if (!raw) return;
    const embed = toYouTubeEmbed(raw);
    if (!embed) {
      alert('Please enter a valid YouTube link (youtube.com or youtu.be).');
      return;
    }
    saveCms('page_images', { ...overrides, topper_video: embed });
  };

  return (
    <div className="relative aspect-[9/16] bg-black flex items-center justify-center">
      {isYouTube ? (
        <iframe
          src={videoSrc}
          title="Board Topper Testimonial"
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <video
          controls
          poster="/_next/image?url=%2Fachievements%2FRSK%20Public%20School%20Board%20Achievers%20Celebration.png&w=640&q=75"
          className="w-full h-full object-contain bg-black"
          preload="none"
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}
      {isAdmin && (
        <div className="absolute top-2 right-2 z-20 flex gap-1">
          <button
            type="button"
            onClick={handleReplaceVideo}
            className="px-2.5 py-1 text-[11px] font-bold rounded shadow bg-cyan-700 hover:bg-cyan-800 text-white cursor-pointer"
          >
            Replace YouTube
          </button>
          {overrides.topper_video && (
            <AdminRemoveButton
              label="Reset"
              onRemove={() => {
                const next = { ...overrides };
                delete next.topper_video;
                saveCms('page_images', next);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}
