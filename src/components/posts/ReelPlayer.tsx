'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import type { PostVideo } from '@/content/instagram-posts';

/** Click-to-load Reel: only the poster is downloaded until the visitor presses play. */
export default function ReelPlayer({ video, label }: { video: PostVideo; label: string }) {
  const [playing, setPlaying] = useState(false);
  const portrait = video.height > video.width;
  const box = `relative mx-auto w-full overflow-hidden rounded-lg bg-black ${portrait ? 'max-w-sm' : ''}`;
  const ratio = { aspectRatio: `${video.width} / ${video.height}` };

  if (playing) {
    return (
      <div className={box} style={ratio}>
        <video src={video.src} poster={video.poster} controls autoPlay playsInline className="h-full w-full" aria-label={label} />
      </div>
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} className={`${box} group block`} style={ratio} aria-label={label}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={video.poster} alt="" width={video.width} height={video.height} fetchPriority="high" className="h-full w-full object-cover" />
      <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/30">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg">
          <Play className="ml-1 h-7 w-7 text-primary-800" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}
