"use client";

import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";
import { fadeInUp } from "@/lib/motion";

interface Program {
  title: string;
  description: string;
  icon: LucideIcon;
}

const PROGRAMS: Program[] = [
  {
    title: "Strength Training",
    description: "Build raw power with progressive overload programming.",
    icon: Dumbbell,
  },
  {
    title: "Aerobics",
    description: "High-energy cardio sessions to boost endurance and heart health.",
    icon: HeartPulse,
  },
  {
    title: "Weight Loss Program",
    description: "Structured fat-loss plans combining training and nutrition.",
    icon: TrendingDown,
  },
  {
    title: "Weight Gain Program",
    description: "Mass-building routines designed for lean, sustainable gains.",
    icon: TrendingUp,
  },
];

export default function Programs() {
  return (
    <section id="programs" className="bg-background px-6 py-24 md:px-12">
      <motion.div
        className="mx-auto max-w-6xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="mb-16 text-center">
          <h2 className="font-heading text-4xl uppercase tracking-wide text-white sm:text-5xl">
            PROGRAMS
          </h2>
          <p className="mt-3 font-sans text-white/60">Pick your path.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map(({ title, description, icon: Icon }) => (
            <motion.div
              key={title}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="group flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 transition-colors hover:border-accent hover:shadow-[0_0_24px_0_rgba(255,46,46,0.25)]"
            >
              <Icon className="text-accent" size={32} strokeWidth={1.75} />
              <h3 className="font-heading text-lg tracking-wide text-white">
                {title}
              </h3>
              <p className="font-sans text-sm text-white/60">{description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
