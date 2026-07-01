"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

export default function RotatingObject() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <video
        src="/dumbbell-loop.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60" />

      <motion.div
        className="relative z-10 flex h-full flex-col items-center justify-center gap-8 px-4 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <h2 className="font-heading text-4xl uppercase leading-tight tracking-wide text-white sm:text-5xl md:text-6xl lg:text-7xl">
          PRECISION IN EVERY MOVEMENT.
        </h2>

        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-accent px-8 py-3 font-sans text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Join Now
        </a>
      </motion.div>
    </section>
  );
}
