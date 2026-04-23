"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="About Rifkus"
    >
      {/* Background element - absolute to stay within section */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("/images/rifka-roof.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Atmospheric gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-brand-blue/30" />

      {/* Remove noise texture for performance */}
      
      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-brand-yellow opacity-70">
            04
          </span>
          <div className="h-px flex-1 bg-brand-yellow/30" />
        </motion.div>

        <div className="max-w-4xl">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3rem,8vw,6rem)] leading-[0.9] text-white mb-12"
          >
            BORN IN
            <br />
            <span className="text-brand-yellow">ALGERIA</span>
            <br />
            BUILT TO CRUNCH
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
            style={{ willChange: 'opacity' }}
          >
            <div className="bg-white/10 p-8 sm:p-12 rounded-2xl border border-white/20 shadow-2xl">
              <p className="font-accent text-[clamp(1.125rem,2vw,1.25rem)] leading-relaxed text-white/90">
                Meet <span className="text-brand-yellow font-bold">Rifka</span> — the face behind the crunch. Born and raised in the vibrant streets of Algiers, Rifka grew up surrounded by the rich flavors of Algerian cuisine. From the fiery heat of harissa to the comfort of three-cheese blends, every taste memory became inspiration.
              </p>
            </div>

            <p className="font-accent text-[clamp(1.125rem,2vw,1.25rem)] leading-relaxed text-white/85">
              In 2020, Rifka turned that passion into <span className="text-brand-yellow font-bold">Rifkus Chips</span> — a brand that doesn&apos;t just sell snacks, but delivers experiences. Each bag is crafted with the same love and authenticity that Rifka learned in family kitchens across Algeria.
            </p>

            <p className="font-accent text-[clamp(1.125rem,2vw,1.25rem)] leading-relaxed text-white/85">
              What makes Rifkus different? It&apos;s not just about the crunch. It&apos;s about the <span className="text-brand-orange font-bold">bold flavors</span> that tell stories. The Harissa flavor honors Algeria&apos;s signature spice. The Three Cheese celebrates Mediterranean traditions. Every chip is a bridge between cultures, a crunch that connects generations.
            </p>

            <p className="font-accent text-[clamp(1.125rem,2vw,1.25rem)] leading-relaxed text-white/85">
              From a small kitchen in Algiers to shelves across the region, Rifkus has grown on one principle: <span className="text-brand-orange font-bold">never compromise on flavor</span>. Whether you&apos;re chilling with friends, studying late, or just craving something real — Rifka&apos;s got your crunch covered.
            </p>

            <div className="bg-brand-yellow/20 p-8 rounded-2xl border border-brand-yellow/30">
              <p className="font-display text-2xl text-brand-yellow font-bold text-center">
                This isn&apos;t just a chip brand. It&apos;s Rifka&apos;s story. And now, it&apos;s yours too.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-neutral to-transparent" />
    </section>
  );
}
