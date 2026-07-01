"use client";

import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import InstagramIcon from "@/components/icons/InstagramIcon";
import { fadeInUp } from "@/lib/motion";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background px-6 py-10 md:px-12">
      <motion.div
        className="flex flex-col items-center gap-6 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <p className="font-sans text-sm text-foreground/70">
          Govind Puram Dhanuha Chaka, COD Rd, Naini, Prayagraj, UP 211008
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://www.instagram.com/prince_fitness001"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-foreground transition-colors hover:text-accent"
          >
            <InstagramIcon size={20} />
          </a>
          <a
            href="https://maps.app.goo.gl/wR1CBxVXAUdjz48t9"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Maps"
            className="text-foreground transition-colors hover:text-accent"
          >
            <MapPin size={20} />
          </a>
        </div>

        <p className="font-sans text-xs text-foreground/50">
          &copy; {new Date().getFullYear()} Prince Fitness. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
}
