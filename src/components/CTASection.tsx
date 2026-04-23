"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-white overflow-hidden"
      aria-label="Call to action"
    >
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        >
          <span className="font-mono text-xs tracking-[0.3em] text-brand-dark/40 uppercase block mb-8">
            Contact
          </span>

          <h2 className="font-heading text-[clamp(2.5rem,8vw,6rem)] leading-[0.9] text-brand-dark mb-8">
            YOUR NEXT
            <br />
            <span className="text-brand-orange">CRUNCH</span>
            <br />
            IS WAITING
          </h2>

          <p className="font-heading text-lg text-brand-dark/60 max-w-md mx-auto mb-12 leading-relaxed">
            Don&apos;t just stand there. Grab a bag. Feel the crunch. Join the movement.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="#flavors"
              className="inline-flex items-center gap-2 bg-brand-dark text-white font-heading text-base uppercase tracking-wider px-12 py-5 hover:bg-brand-orange transition-all duration-300"
              role="button"
            >
              Find Your Flavor
            </a>
            <a
              href="#vibe"
              className="inline-flex items-center gap-2 bg-transparent text-brand-dark font-heading text-base uppercase tracking-wider px-12 py-5 border-2 border-brand-dark hover:bg-brand-dark hover:text-white transition-all duration-300"
              role="button"
            >
              Watch The Vibe
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
