"use client";

import type { FormEvent } from "react";
import { motion } from "framer-motion";
import InstagramIcon from "@/components/icons/InstagramIcon";
import { fadeInUp } from "@/lib/motion";

const ADDRESS =
  "Govind Puram Dhanuha Chaka, COD Rd, Naini, Prayagraj, Uttar Pradesh 211008";
const MAP_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  ADDRESS
)}&output=embed`;

const inputClasses =
  "w-full rounded-lg border border-white/10 bg-[#0d0d0d] px-4 py-3 font-sans text-sm text-white placeholder:text-white/40 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/40";

export default function LocationContact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    console.log({
      name: formData.get("name"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    });
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="bg-background px-6 py-24 md:px-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <h2 className="font-heading text-4xl uppercase tracking-wide text-white sm:text-5xl">
            FIND US
          </h2>
          <p className="mt-6 font-sans text-white/70">{ADDRESS}</p>
          <p className="mt-2 font-sans text-white/70">Open Daily from 6:00 AM</p>

          <a
            href="https://maps.app.goo.gl/wR1CBxVXAUdjz48t9"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-sans text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Get Directions
          </a>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              src={MAP_EMBED_SRC}
              width="100%"
              height="300"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Prince Fitness location"
            />
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              className={inputClasses}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              className={inputClasses}
            />
            <textarea
              name="message"
              placeholder="Message"
              required
              rows={5}
              className={`${inputClasses} resize-none`}
            />
            <button
              type="submit"
              className="rounded-full bg-accent px-6 py-3 font-sans text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Send Message
            </button>
          </form>

          <a
            href="https://www.instagram.com/prince_fitness001"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3 font-sans text-sm text-white transition-colors hover:border-accent"
          >
            <InstagramIcon size={18} />
            Or message us directly on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}
