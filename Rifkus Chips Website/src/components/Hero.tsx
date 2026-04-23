"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const HERO_VIDEOS = [
  "/videos/hero/beef-cheddar.mp4",
  "/videos/hero/cheese-1.mp4",
  "/videos/hero/peanuts-1.mp4",
  "/videos/hero/ketchup.mp4",
  "/videos/hero/peanuts-2.mp4",
  "/videos/hero/cheese-2.mp4",
];

export default function Hero() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [nextVideoIndex, setNextVideoIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Preload all videos on mount
  useEffect(() => {
    HERO_VIDEOS.forEach((videoSrc, index) => {
      const video = document.createElement('video');
      video.src = videoSrc;
      video.preload = 'auto';
      video.muted = true;
      video.load();
      videoRefs.current[index] = video;
    });

    const currentRefs = videoRefs.current;

    return () => {
      currentRefs.forEach(video => {
        if (video) {
          video.src = '';
          video.load();
        }
      });
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentVideoIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
        setNextVideoIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
        setIsTransitioning(false);
      }, 700); // 0.7s crossfade duration
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Video Background with Dual-Video Crossfade */}
      <div className="absolute inset-0 z-0">
        {/* Current Video (fading out) */}
        <motion.video
          key={`current-${currentVideoIndex}`}
          initial={{ opacity: 1 }}
          animate={{ opacity: isTransitioning ? 0 : 1 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover will-change-opacity"
          style={{ willChange: 'opacity' }}
        >
          <source src={HERO_VIDEOS[currentVideoIndex]} type="video/mp4" />
        </motion.video>

        {/* Next Video (fading in) */}
        <motion.video
          key={`next-${nextVideoIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: isTransitioning ? 1 : 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover will-change-opacity"
          style={{ willChange: 'opacity' }}
        >
          <source src={HERO_VIDEOS[nextVideoIndex]} type="video/mp4" />
        </motion.video>

        {/* Blue overlay */}
        <div className="absolute inset-0 bg-brand-blue/20" />
        {/* White gradient from bottom to 60% height with 0% opacity */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white"
          style={{ opacity: 0, height: '60%' }}
        />
      </div>

      {/* Geometric clip overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-10"
        style={{
          background:
            "repeating-linear-gradient(45deg, transparent, transparent 40px, #FDCB02 40px, #FDCB02 42px)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: 'opacity, transform' }}
        >
          <span className="inline-block font-mono text-xs sm:text-sm tracking-[0.3em] text-brand-yellow uppercase mb-4 sm:mb-6">
            Algeria&apos;s #1 Chips Brand
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.9] text-white mb-6 sm:mb-8"
          style={{ textShadow: "3px 3px 0 #E35205, 6px 6px 0 rgba(0,0,0,0.2)", willChange: 'opacity, transform' }}
        >
          TASTE
          <br />
          <span className="text-brand-yellow">THE</span>
          <br />
          CRUNCH
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="font-accent text-lg sm:text-xl text-white/90 max-w-xl mx-auto mb-8 sm:mb-12"
          style={{ willChange: 'opacity, transform' }}
        >
          Bold flavors. Bold crunch. From Harissa to Three Cheese — every bite hits different.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ willChange: 'opacity, transform' }}
        >
          <a
            href="#flavors"
            className="inline-flex items-center gap-2 bg-brand-yellow text-brand-dark font-heading text-base sm:text-lg uppercase tracking-wider px-8 py-4 hover:bg-brand-orange hover:text-white transition-all duration-300 shadow-lg"
            role="button"
          >
            Explore Flavors
          </a>
          <a
            href="#vibe"
            className="inline-flex items-center gap-2 bg-transparent text-white font-heading text-base sm:text-lg uppercase tracking-wider px-8 py-4 border-2 border-white hover:bg-white hover:text-brand-dark transition-all duration-300"
            role="button"
          >
            Feel The Vibe
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        aria-hidden="true"
        style={{ willChange: 'opacity' }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-brand-yellow rounded-full mt-2"
            style={{ willChange: 'transform' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
