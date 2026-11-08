'use client';

import { useState, useRef, useEffect } from 'react';

type VideoPlayerProps = {
  embedUrl: string;
  title: string;
  aspectRatio?: '16/9' | '9/16';
  className?: string;
};

/**
 * Optimized Google Drive video player with thumbnail-first loading
 * - Shows thumbnail initially to avoid loading heavy iframe
 * - Initializes iframe only when user clicks play
 * - Uses Intersection Observer for lazy loading
 */
export default function VideoPlayer({
  embedUrl,
  title,
  aspectRatio = '16/9',
  className = '',
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [thumbnailError, setThumbnailError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Extract Google Drive file ID from embed URL
  const fileId = embedUrl.match(/\/d\/([^/]+)\//)?.[1] || '';

  // Google Drive thumbnail URL
  const thumbnailUrl = fileId
    ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w640`
    : '';

  // Intersection Observer for lazy loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
          }
        });
      },
      {
        rootMargin: '100px', // Start loading when video is 100px from viewport
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
      style={{ aspectRatio }}
    >
      {!isPlaying ? (
        // Thumbnail view with play button
        <>
          <div className="absolute inset-0 bg-gray-900 rounded-xl overflow-hidden">
            {isInView && thumbnailUrl && !thumbnailError ? (
              <img
                src={thumbnailUrl}
                alt={title}
                className="w-full h-full object-cover"
                onError={() => setThumbnailError(true)}
                loading="lazy"
              />
            ) : (
              // Fallback when thumbnail unavailable or not loaded
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                <div className="text-center text-gray-400">
                  <svg
                    className="w-16 h-16 mx-auto mb-2 opacity-50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-sm">Video Preview</p>
                </div>
              </div>
            )}

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Play button overlay */}
          <button
            onClick={handlePlay}
            className="absolute inset-0 flex items-center justify-center group cursor-pointer"
            aria-label={`Play ${title}`}
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/95 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-active:scale-95">
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 text-gray-900 ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        </>
      ) : (
        // Video player (iframe loaded on demand)
        <iframe
          className="w-full h-full rounded-xl"
          src={embedUrl}
          allowFullScreen
          allow="autoplay"
        />
      )}
    </div>
  );
}
