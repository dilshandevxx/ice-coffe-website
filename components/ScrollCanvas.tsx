"use client";

import { useEffect, useRef, useState } from "react";
import { useTransform, useMotionValueEvent, MotionValue } from "framer-motion";

const FRAME_COUNT = 127; // Files go from 000 to 127
const IMAGES_DIR = "/images/cofee";

interface ScrollCanvasProps {
  scrollProgress: MotionValue<number>;
  onLoaded?: () => void;
}

export default function ScrollCanvas({ scrollProgress, onLoaded }: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);

  // Map scroll progress (0 to 1) to frame index (0 to FRAME_COUNT - 1)
  const frameIndex = useTransform(scrollProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    // Preload images
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      const promises: Promise<void>[] = [];

      for (let i = 0; i < FRAME_COUNT; i++) {
        const promise = new Promise<void>((resolve) => {
          const img = new Image();
          const frameNumber = i.toString().padStart(3, "0");
          img.src = `${IMAGES_DIR}/frame_${frameNumber}.webp`;
          img.onload = () => {
            resolve();
            setLoadedCount((prev) => prev + 1);
          };
          loadedImages[i] = img;
        });
        promises.push(promise);
      }

      await Promise.all(promises);
      setImages(loadedImages);
      if (onLoaded) onLoaded();
    };

    loadImages();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const drawImage = (index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = images[index];

    if (!canvas || !ctx || !img) return;

    const dpr = window.devicePixelRatio || 1;
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgRatio = img.width / img.height;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      offsetX = 0;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      drawWidth = canvasHeight * imgRatio;
      drawHeight = canvasHeight;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const index = Math.round(latest);
    // Clamp index
    const safeIndex = Math.min(Math.max(index, 0), FRAME_COUNT - 1);
    if (images.length > 0) {
      drawImage(safeIndex);
    }
  });

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const canvas = canvasRef.current;
        const dpr = window.devicePixelRatio || 1;
        
        // Match screen size
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        
        // Re-draw current frame
        const currentIndex = Math.round(frameIndex.get() || 0);
        if (images.length > 0) {
            drawImage(Math.min(Math.max(currentIndex, 0), FRAME_COUNT - 1));
        }
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameIndex]);

  // Initial Draw
  useEffect(() => {
      if (images.length === FRAME_COUNT) {
          drawImage(0);
      }
  }, [images]);

  if (loadedCount < FRAME_COUNT) {
    return (
      <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#121212] flex-col gap-4">
         <div className="h-0.5 w-64 overflow-hidden bg-white/10">
            <div 
                className="h-full bg-brand-red transition-all duration-75 ease-out" 
                style={{ width: `${(loadedCount / FRAME_COUNT) * 100}%` }}
            />
         </div>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full object-cover"
    />
  );
}
