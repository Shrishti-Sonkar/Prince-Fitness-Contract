"use client";

import { motion } from "framer-motion";
import InstagramIcon from "@/components/icons/InstagramIcon";
import { fadeInUp } from "@/lib/motion";

const TILE_HEIGHTS = ["h-64", "h-80", "h-56", "h-72", "h-60", "h-80"];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-background px-6 py-24 md:px-12">
      <motion.div
        className="mx-auto max-w-6xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="mb-16 text-center">
          <h2 className="font-heading text-4xl uppercase tracking-wide text-white sm:text-5xl">
            INSIDE THE GYM
          </h2>
          <p className="mt-3 font-sans text-white/60">
            Follow the grind on Instagram.
          </p>
        </div>

        <div className="columns-2 gap-4 md:columns-3">
          {TILE_HEIGHTS.map((height, index) => (
            <div
              key={index}
              className={`mb-4 w-full break-inside-avoid rounded-2xl bg-gradient-to-br from-white/10 to-white/0 ${height}`}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="https://www.instagram.com/prince_fitness001"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-sans text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <InstagramIcon size={18} />
            Follow @prince_fitness001
          </a>
        </div>
      </motion.div>
    </section>
  );
}
