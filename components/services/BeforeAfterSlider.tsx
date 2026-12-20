'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Props {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  caption?: string;
}

/** Drag (or use arrow keys) to compare a before and after photo of the same job */
export function BeforeAfterSlider({ before, after, caption }: Props) {
  const [pos, setPos] = useState(50);

  return (
    <figure className="w-full max-w-md mx-auto">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl select-none">
        <Image src={after.src} alt={after.alt} fill sizes="(max-width: 640px) 100vw, 28rem" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before.src} alt={before.alt} fill sizes="(max-width: 640px) 100vw, 28rem" className="object-cover" />
        </div>

        <div className="absolute inset-y-0 pointer-events-none" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 -translate-x-1/2 w-0.5 bg-white shadow" />
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-sm font-bold" style={{ color: '#1C3A2A' }}>
            ‹ ›
          </div>
        </div>

        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold text-white" style={{ backgroundColor: 'rgba(0,0,0,0.55)' }}>Before</span>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold text-white" style={{ backgroundColor: 'rgba(28,58,42,0.85)' }}>After</span>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare before and after"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
      {caption && (
        <figcaption className="text-sm text-center mt-3" style={{ color: '#6B6B6B' }}>{caption}</figcaption>
      )}
    </figure>
  );
}
