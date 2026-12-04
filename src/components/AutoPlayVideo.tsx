import React, { useEffect, useRef, useState } from 'react';

interface AutoPlayVideoProps {
  src: string;
  poster: string;
  altText: string;
  priority?: boolean;
  className?: string;
}

const ENTER_THRESHOLD = 0.2;
const EXIT_THRESHOLD = 0.02;

export const AutoPlayVideo: React.FC<AutoPlayVideoProps> = ({
  src,
  poster,
  altText,
  priority = false,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isActiveRef = useRef(false);
  const hasEndedRef = useRef(false);
  const [hasError, setHasError] = useState(false);
  const [preloadMode, setPreloadMode] = useState<'none' | 'metadata' | 'auto'>(
    priority ? 'auto' : 'none'
  );

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    // Enforce muted & playsInline on the DOM element for mobile autoplay compatibility
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const tryPlayFromStart = () => {
      const el = videoRef.current;
      if (!el) return;

      el.muted = true;
      el.playsInline = true;

      if (el.readyState >= 1 && Math.abs(el.currentTime) > 0.05) {
        el.currentTime = 0;
      }

      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Graceful fallback if browser temporarily defers autoplay
        });
      }
    };

    const pauseAndReset = () => {
      const el = videoRef.current;
      if (!el) return;

      el.pause();
      hasEndedRef.current = false;
      if (el.readyState >= 1 && el.currentTime !== 0) {
        el.currentTime = 0;
      }
    };

    // Near-viewport prewarm: avoid downloading offscreen videos on initial load
    let prewarmObserver: IntersectionObserver | null = null;
    if (!priority) {
      prewarmObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setPreloadMode((prev) => (prev === 'none' ? 'metadata' : prev));
              prewarmObserver?.disconnect();
            }
          }
        },
        { rootMargin: '250px 0px', threshold: 0 }
      );
      prewarmObserver.observe(container);
    }

    // Visibility-aware playback with enter/exit hysteresis
    const playbackObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const ratio = entry.intersectionRatio;

          if (!isActiveRef.current) {
            if (entry.isIntersecting && ratio >= ENTER_THRESHOLD) {
              isActiveRef.current = true;
              hasEndedRef.current = false;
              setPreloadMode('auto');
              tryPlayFromStart();
            }
          } else {
            if (!entry.isIntersecting || ratio <= EXIT_THRESHOLD) {
              isActiveRef.current = false;
              pauseAndReset();
            }
          }
        }
      },
      {
        threshold: [0, EXIT_THRESHOLD, ENTER_THRESHOLD, 0.5, 0.85],
      }
    );

    playbackObserver.observe(container);

    return () => {
      prewarmObserver?.disconnect();
      playbackObserver.disconnect();
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, [src, priority]);

  const handleEnded = () => {
    hasEndedRef.current = true;
  };

  const handleError = () => {
    setHasError(true);
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-[#0B0D11] ${className}`}
    >
      {hasError ? (
        <img
          src={poster}
          alt={altText}
          className="w-full h-full object-cover block"
        />
      ) : (
        <video
          ref={videoRef}
          autoPlay={priority}
          muted
          playsInline
          preload={preloadMode}
          poster={poster}
          onEnded={handleEnded}
          onError={handleError}
          aria-label={altText}
          className="w-full h-full object-cover block pointer-events-none"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
};
