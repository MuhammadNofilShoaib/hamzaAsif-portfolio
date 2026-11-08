'use client';

import { useEffect, useRef, useState } from 'react';

type VideoTestimonial = {
  id: number;
  name: string;
  embedLink: string;
  fileId: string;
  quote?: string;
};

const videoTestimonials: VideoTestimonial[] = [
  {
    id: 1,
    name: "Julie",
    embedLink: "https://drive.google.com/file/d/1cOgv0oiqoeo5JVc7iwsVYLf-7O-BnFPv/preview",
    fileId: "1cOgv0oiqoeo5JVc7iwsVYLf-7O-BnFPv",
    quote: "No rush but thank you, you're amazing!",
  },
  {
    id: 2,
    name: "Abbott",
    embedLink: "https://drive.google.com/file/d/12Yxh0Xby7u7UV_TtA0FrIW-Hv6p1hmqD/preview",
    fileId: "12Yxh0Xby7u7UV_TtA0FrIW-Hv6p1hmqD",
    quote: "Working with Hamza was such a great experience...",
  },
  {
    id: 3,
    name: "Tomas",
    embedLink: "https://drive.google.com/file/d/1F1UgeBbHOu6iFoWgXY92SBLqFad-OyE9/preview",
    fileId: "1F1UgeBbHOu6iFoWgXY92SBLqFad-OyE9",
    quote: "Working with Hamza was such a great experience...",
  },
  {
    id: 4,
    name: "Philipp",
    embedLink: "https://drive.google.com/file/d/1t1uV4OJr_T8CZjChWUQvMRjV2W3Qe103/preview",
    fileId: "1t1uV4OJr_T8CZjChWUQvMRjV2W3Qe103",
    quote: "Working with Hamza was such a great experience...",
  },
  {
    id: 5,
    name: "Phillip",
    embedLink: "https://drive.google.com/file/d/1zQ2a3B0bAARa7TXqCArzpCcpViZesCm5/preview",
    fileId: "1zQ2a3B0bAARa7TXqCArzpCcpViZesCm5",
    quote: "Working with Hamza was such a great experience...",
  },
];

export default function VideoTestimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [selectedVideo, setSelectedVideo] = useState<VideoTestimonial | null>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let offset = 0;
    let animationFrame: number;
    const speed = 0.65;

    const animate = () => {
      offset -= speed;
      if (Math.abs(offset) >= scroller.scrollWidth / 2) {
        offset = 0;
      }
      scroller.style.transform = `translate3d(${offset}px, 0, 0)`;
      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    const pause = () => cancelAnimationFrame(animationFrame);
    const resume = () => animate();

    scroller.addEventListener('mouseenter', pause);
    scroller.addEventListener('mouseleave', resume);

    return () => {
      cancelAnimationFrame(animationFrame);
      scroller.removeEventListener('mouseenter', pause);
      scroller.removeEventListener('mouseleave', resume);
    };
  }, []);

  const duplicated = [...videoTestimonials, ...videoTestimonials];

  return (
    <>
      <div className="relative w-full bg-zinc-950 py-20 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter text-white mb-4">
            Video Testimonials
          </h2>
          <p className="text-zinc-400 text-lg">Hear directly from my clients</p>
        </div>

        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-zinc-950 to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-zinc-950 to-transparent z-20 pointer-events-none" />

        <div className="overflow-hidden">
          <div
            ref={scrollerRef}
            className="flex gap-8 w-max will-change-transform"
          >
            {duplicated.map((video, index) => (
              <div
                key={`${video.id}-${index}`}
                onClick={() => setSelectedVideo(video)}
                className="group relative w-[380px] md:w-[420px] bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-zinc-800/70 flex-shrink-0 cursor-pointer hover:scale-[1.03] transition-all duration-300"
              >
                <div className="relative aspect-[1.5/2] bg-black rounded-t-3xl overflow-hidden">
                  <img
                    src={`https://drive.google.com/thumbnail?id=${video.fileId}&sz=w640`}
                    alt={`Video testimonial from ${video.name}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/70" />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
                    <div className="w-16 h-16 bg-white/90 backdrop-blur rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <svg
                        className="w-8 h-8 text-black ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-zinc-900">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-white font-semibold text-xl">- {video.name}</p>
                      {video.quote && (
                        <p className="text-emerald-400 text-sm mt-1 line-clamp-2">&quot;{video.quote}&quot;</p>
                      )}
                    </div>
                    <div className="text-amber-400 text-2xl">★★★★☆</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10 text-zinc-500 text-sm">
          Click any card to watch - Hover to pause
        </div>
      </div>

      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-zinc-900 rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 z-50 text-3xl text-white bg-black/50 hover:bg-black/70 w-10 h-10 rounded-2xl flex items-center justify-center"
              aria-label="Close video"
            >
              &times;
            </button>

            <div className="aspect-video">
              <iframe
                src={selectedVideo.embedLink}
                className="w-full h-full"
                allow="autoplay"
                allowFullScreen
              />
            </div>

            <div className="p-8">
              <p className="text-2xl font-semibold text-white">- {selectedVideo.name}</p>
              {selectedVideo.quote && (
                <p className="text-zinc-400 mt-4 text-lg">&quot;{selectedVideo.quote}&quot;</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
