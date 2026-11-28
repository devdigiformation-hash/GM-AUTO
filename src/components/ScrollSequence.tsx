import React, { useEffect, useRef, useState } from 'react';

interface ScrollSequenceProps {
  frames: string[];
  firstFrame: string;
  progress: number; // 0.0 to 1.0 passed from parent or calculated locally
  className?: string;
  altText?: string;
}

export const ScrollSequence: React.FC<ScrollSequenceProps> = ({
  frames,
  firstFrame,
  progress,
  className = '',
  altText = 'Automotive sequence visual'
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastDrawnFrameRef = useRef<number>(-1);
  const [isLoadedFirst, setIsLoadedFirst] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check for prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Preload frames progressively
  useEffect(() => {
    const totalFrames = frames.length;
    const images: HTMLImageElement[] = new Array(totalFrames);
    imagesRef.current = images;

    // Load first frame with high priority
    const img0 = new Image();
    img0.src = frames[0] || firstFrame;
    img0.onload = () => {
      images[0] = img0;
      setIsLoadedFirst(true);
      drawFrame(0);
    };

    // Load remaining frames progressively
    let currentIndex = 1;
    const loadNextBatch = () => {
      const batchSize = 6;
      const end = Math.min(currentIndex + batchSize, totalFrames);
      for (let i = currentIndex; i < end; i++) {
        const img = new Image();
        img.src = frames[i];
        img.onload = () => {
          images[i] = img;
        };
      }
      currentIndex = end;
      if (currentIndex < totalFrames) {
        if ('requestIdleCallback' in window) {
          (window as any).requestIdleCallback(loadNextBatch);
        } else {
          setTimeout(loadNextBatch, 40);
        }
      }
    };

    if (totalFrames > 1) {
      setTimeout(loadNextBatch, 50);
    }

    return () => {
      imagesRef.current = [];
    };
  }, [frames, firstFrame]);

  // Function to draw a specific frame on canvas with object-fit: cover
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const img = imagesRef.current[frameIndex] || imagesRef.current[0];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;

    if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // object-fit: cover calculation
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    const imgAspect = imgWidth / imgHeight;
    const canvasAspect = displayWidth / displayHeight;

    let renderWidth = displayWidth;
    let renderHeight = displayHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasAspect > imgAspect) {
      // Canvas is wider than image
      renderHeight = displayWidth / imgAspect;
      offsetY = (displayHeight - renderHeight) / 2;
    } else {
      // Canvas is taller than image
      renderWidth = displayHeight * imgAspect;
      offsetX = (displayWidth - renderWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
    ctx.restore();
    lastDrawnFrameRef.current = frameIndex;
  };

  // Render when progress changes
  useEffect(() => {
    if (prefersReducedMotion) {
      drawFrame(0);
      return;
    }

    const totalFrames = frames.length;
    if (totalFrames === 0) return;

    const clampedProgress = Math.min(1, Math.max(0, progress));
    const targetIndex = Math.min(totalFrames - 1, Math.floor(clampedProgress * (totalFrames - 1)));

    if (targetIndex !== lastDrawnFrameRef.current) {
      requestAnimationFrame(() => drawFrame(targetIndex));
    }
  }, [progress, prefersReducedMotion, frames.length]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const idx = lastDrawnFrameRef.current >= 0 ? lastDrawnFrameRef.current : 0;
      drawFrame(idx);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#0B0D11] ${className}`}>
      {/* Canvas rendering sequence */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover block"
        aria-label={altText}
        role="img"
      />

      {/* Instant fallback poster until canvas draws first frame */}
      {!isLoadedFirst && (
        <img
          src={firstFrame}
          alt={altText}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-300"
        />
      )}
    </div>
  );
};
