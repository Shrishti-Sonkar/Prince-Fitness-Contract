"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

interface Trainer {
  name: string;
  specialty: string;
}

const TRAINERS: Trainer[] = [
  { name: "Trainer Name", specialty: "Strength & Conditioning" },
  { name: "Trainer Name", specialty: "Aerobics & Mobility" },
  { name: "Trainer Name", specialty: "Weight Loss Coach" },
];

export default function Trainers() {
  return (
    <section id="trainers" className="bg-background px-6 py-24 md:px-12">
      <motion.div
        className="mx-auto max-w-6xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="mb-16 text-center">
          <h2 className="font-heading text-4xl uppercase tracking-wide text-white sm:text-5xl">
            MEET YOUR TRAINERS
          </h2>
          <p className="mt-3 font-sans text-white/60">
            Certified. Committed. Local.
          </p>
        </div>

        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
          {TRAINERS.map((trainer, index) => (
            <div
              key={index}
              className="w-72 flex-none snap-center overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d]"
            >
              <div className="aspect-[3/4] w-full bg-gradient-to-br from-white/10 to-white/0" />
              <div className="p-5">
                <h3 className="font-heading text-lg tracking-wide text-white">
                  {trainer.name}
                </h3>
                <span className="mt-2 inline-block rounded-full border border-accent px-3 py-1 font-sans text-xs text-white">
                  {trainer.specialty}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
