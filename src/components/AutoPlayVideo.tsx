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
const HEADER_ROOT_MARGIN = '-76px 0px 0px 0px';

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
  const [preloadMode, setPreloadMode] = useState<'none' | 'metadata' | 'auto'>('none');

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
      el.defaultMuted = true;
      el.playsInline = true;
      el.preload = 'auto';
      setPreloadMode('auto');

      if (el.readyState >= 1 && Math.abs(el.currentTime) > 0.05) {
        el.currentTime = 0;
      }

      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Graceful fallback if browser temporarily defers or aborts autoplay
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
      // Abort unfinished off-screen streams so visible videos get full bandwidth
      if (el.networkState === HTMLMediaElement.NETWORK_LOADING) {
        el.preload = 'none';
        setPreloadMode('none');
        el.load();
      }
    };

    // Visibility-aware playback with header offset and enter/exit hysteresis
    const playbackObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const ratio = entry.intersectionRatio;

          if (!isActiveRef.current) {
            if (entry.isIntersecting && ratio >= ENTER_THRESHOLD) {
              isActiveRef.current = true;
              hasEndedRef.current = false;
              tryPlayFromStart();
            } else if ((!entry.isIntersecting || ratio <= EXIT_THRESHOLD) && !video.paused) {
              pauseAndReset();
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
        rootMargin: HEADER_ROOT_MARGIN,
        threshold: [0, EXIT_THRESHOLD, ENTER_THRESHOLD, 0.5, 0.85],
      }
    );

    playbackObserver.observe(container);

    return () => {
      playbackObserver.disconnect();
      isActiveRef.current = false;
      hasEndedRef.current = false;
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
          muted
          playsInline
          preload={preloadMode}
          poster={poster}
          onEnded={handleEnded}
          onError={handleError}
          aria-label={altText}
          className="w-full h-full object-cover block pointer-events-none"
        >
          <source src={src} type="video/mp4" onError={handleError} />
        </video>
      )}
    </div>
  );
};
