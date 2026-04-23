"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const STORY_IMAGES = [
  {
    src: "/images/stories/Rifkus-Chips-Ball-Puffs-Corn-Beef-Cheddar-55G-ad-set-image-story.png",
    alt: "Rifkus Beef Cheddar story",
  },
  {
    src: "/images/stories/Rifkus-Chips-Ball-Puffs-Corn-Cheese-Ad-Set-Image-Story.png",
    alt: "Rifkus Corn Cheese story",
  },
  {
    src: "/images/stories/Rifkus-Chips-Ball-Puffs-Corn-Peanuts-55G-Ad-Set-Image-Story.png",
    alt: "Rifkus Peanuts story",
  },
  {
    src: "/images/stories/Rifkus-Chips-Chicken-Ad-Set-Image-Story.png",
    alt: "Rifkus Chicken story",
  },
  {
    src: "/images/stories/Rifkus-Chips-Crispy-Rings-Corn-Chips-Chicken-55G-Ad-Set-Image-Story.png",
    alt: "Rifkus Crispy Rings Chicken story",
  },
  {
    src: "/images/stories/Rifkus-Chips-Crispy-Rings-Corn-Chips-Ketchup-55G-Ad-Set-Image-Story.png",
    alt: "Rifkus Crispy Rings Ketchup story",
  },
  {
    src: "/images/stories/Rifkus-Chips-Crispy-Rings-Corn-Chips-Pizza-55G-Ad-Set-Image-Story.png",
    alt: "Rifkus Crispy Rings Pizza story",
  },
  {
    src: "/images/stories/Ad-Story-Rifkus-Chips-Crispy-Rings-Corn-Chips-Pizza-55G-Studio-Light.png",
    alt: "Rifkus Pizza Studio story",
  },
  {
    src: "/images/stories/Rifkus-Chips-Three-Cheese-55G-Ad-Set-Image-Story.png",
    alt: "Rifkus Three Cheese story",
  },
];

export default function SocialFeed() {
  const doubledImages = [...STORY_IMAGES, ...STORY_IMAGES];

  return (
    <section
      id="vibe"
      className="relative py-20 sm:py-32 bg-black overflow-hidden"
      aria-label="Social lifestyle feed"
      style={{ willChange: 'transform, opacity' }}
    >
      {/* Section header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: 'opacity, transform' }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs tracking-[0.3em] text-brand-yellow opacity-50">
              02
            </span>
            <div className="h-px flex-1 bg-brand-yellow/20" />
          </div>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-white mb-4">
            THE <span className="text-brand-yellow">VIBE</span>
          </h2>
          <p className="font-accent text-[clamp(1rem,1.5vw,1.25rem)] text-white/70 max-w-2xl leading-relaxed">
            Real moments. Real crunch. See how Rifkus fits the everyday.
          </p>
        </motion.div>
      </div>

      {/* Infinite Marquee - Row 1 */}
      <div className="relative mb-4 sm:mb-6">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
        <div className="flex animate-marquee gap-4 sm:gap-6 w-max">
          {doubledImages.map((img, i) => (
            <div
              key={`row1-${i}`}
              className="relative flex-shrink-0 w-48 sm:w-64 h-64 sm:h-80 rounded-sm overflow-hidden border-2 border-white/20 hover:border-brand-yellow transition-colors duration-300 group"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                sizes="256px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Infinite Marquee - Row 2 (reverse) */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
        <div className="flex animate-marquee-reverse gap-4 sm:gap-6 w-max">
          {doubledImages.map((img, i) => (
            <motion.div
              key={`row2-${i}`}
              className="relative flex-shrink-0 w-48 sm:w-64 h-64 sm:h-80 rounded-sm overflow-hidden border-2 border-white/20 hover:border-brand-yellow transition-colors duration-300 group"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                sizes="256px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Reels Section */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: 'opacity, transform' }}
        >
          <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mb-2">
            Featured <span className="text-brand-yellow">Reels</span>
          </h3>
          <p className="font-accent text-white/60 text-sm mb-8 max-w-md">
            Behind the crunch. Watch our chips come to life.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[9/16] rounded-2xl overflow-hidden border-2 border-brand-yellow/30 group shadow-2xl"
            style={{ willChange: 'opacity, transform' }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            >
              <source src="/videos/reels/harissa-rotation-180.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-brand-yellow uppercase bg-brand-dark/80 px-3 py-1.5 rounded-full font-bold">
                Harissa 180°
              </span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[9/16] rounded-2xl overflow-hidden border-2 border-brand-orange/30 group shadow-2xl"
            style={{ willChange: 'opacity, transform' }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            >
              <source src="/videos/reels/potato-360-rotation.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-brand-orange uppercase bg-brand-dark/80 px-3 py-1.5 rounded-full font-bold">
                360° Spin
              </span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[9/16] rounded-2xl overflow-hidden border-2 border-brand-blue/30 group shadow-2xl"
            style={{ willChange: 'opacity, transform' }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            >
              <source src="/videos/reels/harissa-abstract.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-brand-blue uppercase bg-brand-dark/80 px-3 py-1.5 rounded-full font-bold">
                Abstract
              </span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[9/16] rounded-2xl overflow-hidden border-2 border-white/30 group shadow-2xl"
            style={{ willChange: 'opacity, transform' }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            >
              <source src="/videos/reels/harissa-spin-logo.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-white uppercase bg-brand-dark/80 px-3 py-1.5 rounded-full font-bold">
                Logo Reveal
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
