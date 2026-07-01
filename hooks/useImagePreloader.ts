"use client";

import { useEffect, useState } from "react";

interface UseImagePreloaderResult {
  images: HTMLImageElement[];
  progress: number;
}

export function useImagePreloader(
  folderPath: string,
  frameCount: number
): UseImagePreloaderResult {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const loaded: HTMLImageElement[] = [];

    setImages([]);
    setProgress(0);

    for (let i = 0; i < frameCount; i++) {
      const frameNumber = String(i + 1).padStart(4, "0");
      const img = new Image();
      img.src = `${folderPath}/frame_${frameNumber}.jpg`;

      const handleSettled = () => {
        if (cancelled) return;
        loaded[i] = img;
        loadedCount += 1;
        setProgress(loadedCount / frameCount);
        setImages([...loaded]);
      };

      img.onload = handleSettled;
      img.onerror = handleSettled;
    }

    return () => {
      cancelled = true;
    };
  }, [folderPath, frameCount]);

  return { images, progress };
}
