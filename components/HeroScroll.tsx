"use client";

import { useCallback, useEffect, useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

interface HeroScrollProps {
  folderPath?: string;
  totalFrames?: number;
}

export default function HeroScroll({
  folderPath = "/sequence-1",
  totalFrames = 60,
}: HeroScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { images, progress } = useImagePreloader(folderPath, totalFrames);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, totalFrames - 1]);

  const drawFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      const img = images[index];
      if (!canvas || !img) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imageAspect = img.width / img.height;
      const canvasAspect = canvasWidth / canvasHeight;

      let drawWidth: number;
      let drawHeight: number;

      if (imageAspect > canvasAspect) {
        drawHeight = canvasHeight;
        drawWidth = drawHeight * imageAspect;
      } else {
        drawWidth = canvasWidth;
        drawHeight = drawWidth / imageAspect;
      }

      const offsetX = (canvasWidth - drawWidth) / 2;
      const offsetY = (canvasHeight - drawHeight) / 2;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    },
    [images]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(Math.round(frameIndex.get()));
    }

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [drawFrame, frameIndex]);

  useEffect(() => {
    drawFrame(Math.round(frameIndex.get()));
  }, [drawFrame, frameIndex]);

  useEffect(() => {
    const unsubscribe = frameIndex.on("change", (latest) => {
      drawFrame(Math.round(latest));
    });
    return () => unsubscribe();
  }, [frameIndex, drawFrame]);

  const isLoading = progress < 1;

  return (
    <div id="home" ref={containerRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-background">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {isLoading && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-background">
            <span className="font-sans text-sm text-foreground/70">
              {Math.round(progress * 100)}%
            </span>
          </div>
        )}

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 px-4 text-center">
          <h1 className="font-heading text-6xl uppercase leading-none tracking-wide text-white sm:text-7xl md:text-8xl lg:text-9xl">
            TRAIN LIKE A PRINCE.
          </h1>
          <p className="font-sans text-lg text-white/80 md:text-xl">
            Prayagraj&apos;s new standard for strength.
          </p>
          <span className="rounded-full border border-accent px-4 py-1.5 font-sans text-sm text-white">
            4.8★ Google Rated
          </span>
        </div>
      </div>
    </div>
  );
}
