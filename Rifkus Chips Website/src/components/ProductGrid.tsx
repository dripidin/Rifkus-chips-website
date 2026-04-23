"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRef, useEffect } from "react";

interface FeaturedProduct {
  name: string;
  flavor: string;
  png: string;
  video: string;
  marqueeWord: string;
  flavorColor: string;
  bgColor: string;
  direction: "left" | "right";
}

const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    name: "HARISSA",
    flavor: "7ARRA — Hot & Spicy",
    png: "/images/products-png/Rifkus-Chips-HARISSA-Flavor-55G.png",
    video: "/videos/products/Rifkus-Chips-HARISSA-Flavor-Abstract-Motion-Appearing-red-pepper-for-flavor.mp4",
    marqueeWord: "7ARRA",
    flavorColor: "#C62828",
    bgColor: "#1a0505",
    direction: "left",
  },
  {
    name: "BEEF CHEDDAR",
    flavor: "Meaty & Rich Cheddar",
    png: "/images/products-png/Rifkus-Chips-Ball-Puffs-Corn-Beef-Cheddar-55G.png",
    video: "/videos/products/Rifkus-Chips-Ball-Puffs-Corn-Beef-Cheddar-Abstract-Motion-1.mp4",
    marqueeWord: "BEEFY",
    flavorColor: "#8B4513",
    bgColor: "#1a0a05",
    direction: "right",
  },
  {
    name: "KETCHUP RINGS",
    flavor: "Classic Tomato Crunch",
    png: "/images/products-png/Rifkus-Chips-Crispy-Rings-Corn-Chips-Ketchup-55G.png",
    video: "/videos/products/Rifkus-Chips-Crispy-Rings-Corn-Chips-Ketchup-Abstract-Background-Motion.mp4",
    marqueeWord: "SAUCY",
    flavorColor: "#C62828",
    bgColor: "#1a0505",
    direction: "left",
  },
  {
    name: "PIZZA RINGS",
    flavor: "Italian Cheesy Attitude",
    png: "/images/products-png/Rifkus-Chips-Crispy-Rings-Corn-Chips-Pizza-55G.png",
    video: "/videos/products/Rifkus-Chips-Crispy-Rings-Corn-Chips-Pizza-Eaten-by-Diseny-3D-Comic-Character.mp4",
    marqueeWord: "PIZZA",
    flavorColor: "#E65100",
    bgColor: "#1a0800",
    direction: "right",
  },
  {
    name: "THREE CHEESE",
    flavor: "Triple Melt Explosion",
    png: "/images/products-png/Rifkus-Chips-Three-Cheese-55G.png",
    video: "/videos/products/Loop-back-and-forth---Rifkus-Chips-Three-Cheese-Abstract-Background.mp4",
    marqueeWord: "CHEESY",
    flavorColor: "#F9A825",
    bgColor: "#1a1505",
    direction: "left",
  },
];

function ProductVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      className="absolute inset-0 w-full h-full object-cover"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

function FlavorMarquee({ word, color, direction }: { word: string; color: string; direction: "left" | "right" }) {
  const count = 8;
  const words = Array.from({ length: count }, () => word);
  const doubled = [...words, ...words];
  const animClass = direction === "left" ? "animate-marquee" : "animate-marquee-reverse";

  return (
    <div className="overflow-hidden w-full" aria-hidden="true" style={{ marginLeft: '15px', marginRight: '15px', width: 'calc(100% - 30px)' }}>
      <div className={`flex w-max ${animClass}`}>
        {doubled.map((w, i) => (
          <span
            key={i}
            className="font-heading font-black text-[clamp(1.5rem,4vw,3.5rem)] uppercase tracking-[0.1em] whitespace-nowrap px-1 sm:px-2"
            style={{
              color: i % 2 === 0 ? color : `${color}20`,
              WebkitTextStroke: i % 2 !== 0 ? `2px ${color}50` : undefined,
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ProductGrid() {
  return (
    <section
      id="flavors"
      className="relative bg-brand-dark"
      aria-label="Product flavors"
    >
      {/* Section header */}
      <div className="relative py-12 sm:py-16 lg:py-24 bg-brand-neutral">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs tracking-[0.3em] text-brand-blue opacity-50">
              01
            </span>
            <div className="h-px flex-1 bg-brand-blue/20" />
          </div>
          <h2 className="font-display text-[clamp(2rem,5vw,4rem)] leading-[0.95] text-brand-dark sm:block">
            EVERY <span className="text-brand-orange">FLAVOR</span>
            <br />
            HITS DIFFERENT
          </h2>
          <p className="font-accent text-sm sm:text-lg text-text-muted mt-3 sm:mt-4 max-w-lg">
            5 bold flavors. One impossible choice. Which crunch is calling you?
          </p>
        </div>
      </div>

      {/* Featured Product Sections - Desktop: Vertical scroll | Mobile: Horizontal scroll */}
      <div className="lg:hidden">
        {/* Mobile: Horizontal scroll container showing 2 products per screen */}
        <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide" style={{ scrollSnapType: 'x mandatory' }}>
          {FEATURED_PRODUCTS.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="relative min-h-[50vh] w-[50vw] flex-shrink-0 snap-start overflow-hidden flex flex-col"
              style={{ backgroundColor: product.bgColor, willChange: 'opacity' }}
            >
              {/* Layer 1: Video Background */}
              <div className="absolute inset-0 z-0">
                <ProductVideo src={product.video} />
              </div>

              {/* Layer 2: Dark overlay for video visibility */}
              <div className="absolute inset-0 z-[1] bg-black/40" />

              {/* Layer 3: Black Gradient from Left for text readability */}
              <div
                className="absolute inset-0 z-[2]"
                style={{
                  background: "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.1) 100%)",
                }}
              />

              {/* Main Content Area */}
              <div className="relative z-10 flex-1 flex items-center">
                <div className="w-full grid grid-cols-2 gap-4 items-center px-3 sm:px-4">
                  
                  {/* LEFT: Floating Product Image */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: -50 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                    className="relative flex items-center justify-center order-2"
                    style={{ willChange: 'opacity, transform' }}
                  >
                    <motion.div
                      animate={{ y: [0, -15, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                      className="relative w-[120px] h-[120px] sm:w-[140px] sm:h-[140px]"
                      style={{ willChange: 'transform' }}
                    >
                      <Image
                        src={product.png}
                        alt={`Rifkus ${product.name} chips`}
                        fill
                        className="object-contain"
                        style={{ 
                          filter: `drop-shadow(0 20px 40px ${product.flavorColor}60) drop-shadow(0 0 30px ${product.flavorColor}30)`,
                        }}
                        priority={index === 0}
                        sizes="140px"
                      />
                    </motion.div>
                  </motion.div>

                  {/* RIGHT: Product Info */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.1 }}
                    className="order-1 text-left"
                    style={{ willChange: 'opacity, transform' }}
                  >
                    {/* Product Name - Gobold font */}
                    <h3
                      className="font-heading font-black text-[clamp(1.5rem,4vw,2.5rem)] leading-[0.85] uppercase text-white mb-2"
                      style={{ 
                        textShadow: `4px 4px 0 ${product.flavorColor}, 0 0 40px ${product.flavorColor}40`,
                        letterSpacing: '-0.02em'
                      }}
                    >
                      {product.name}
                    </h3>
                    
                    {/* Flavor Description - Brushed font */}
                    <span
                      className="font-display text-[clamp(0.9rem,2vw,1.2rem)] leading-tight block"
                      style={{ 
                        color: product.flavorColor,
                        textShadow: `0 0 15px ${product.flavorColor}60`,
                      }}
                    >
                      {product.flavor}
                    </span>
                  </motion.div>
                </div>
              </div>

              {/* Bottom: Marquee */}
              <div className="relative z-10 pb-3">
                <FlavorMarquee
                  word={product.marqueeWord}
                  color={product.flavorColor}
                  direction={product.direction}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Desktop: Vertical scroll */}
      <div className="hidden lg:block">
      {FEATURED_PRODUCTS.map((product, index) => (
        <motion.article
          key={product.name}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="relative min-h-[50vh] lg:min-h-[60vh] w-full overflow-hidden flex flex-col"
          style={{ backgroundColor: product.bgColor, willChange: 'opacity' }}
        >
          {/* Layer 1: Video Background */}
          <div className="absolute inset-0 z-0">
            <ProductVideo src={product.video} />
          </div>

          {/* Layer 2: Dark overlay for video visibility */}
          <div className="absolute inset-0 z-[1] bg-black/40" />

          {/* Layer 3: Black Gradient from Left for text readability */}
          <div
            className="absolute inset-0 z-[2]"
            style={{
              background: "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.1) 100%)",
            }}
          />

          {/* Main Content Area */}
          <div className="relative z-10 flex-1 flex items-center">
            <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center px-6 sm:px-8 lg:px-16">
              
              {/* LEFT: Floating Product Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: -80 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                className="relative flex items-center justify-center lg:justify-start order-2 lg:order-1"
                style={{ willChange: 'opacity, transform' }}
              >
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] lg:w-[500px] lg:h-[500px]"
                  style={{ willChange: 'transform' }}
                >
                  <Image
                    src={product.png}
                    alt={`Rifkus ${product.name} chips`}
                    fill
                    className="object-contain"
                    style={{ 
                      filter: `drop-shadow(0 30px 60px ${product.flavorColor}60) drop-shadow(0 0 40px ${product.flavorColor}30)`,
                    }}
                    priority={index === 0}
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 380px, 500px"
                  />
                </motion.div>
              </motion.div>

              {/* RIGHT: Product Info */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.1 }}
                className="order-1 lg:order-2 text-center lg:text-left"
                style={{ willChange: 'opacity, transform' }}
              >
                {/* Product Name - Gobold font */}
                <h3
                  className="font-heading font-black text-[clamp(4rem,12vw,10rem)] leading-[0.85] uppercase text-white mb-4"
                  style={{ 
                    textShadow: `6px 6px 0 ${product.flavorColor}, 0 0 80px ${product.flavorColor}40`,
                    letterSpacing: '-0.02em'
                  }}
                >
                  {product.name}
                </h3>
                
                {/* Flavor Description - Brushed font */}
                <span
                  className="font-display text-[clamp(1.4rem,3vw,2.2rem)] leading-tight block"
                  style={{ 
                    color: product.flavorColor,
                    textShadow: `0 0 20px ${product.flavorColor}60`,
                  }}
                >
                  {product.flavor}
                </span>
              </motion.div>
            </div>
          </div>

          {/* Bottom: Marquee */}
          <div className="relative z-10 pb-4 sm:pb-6">
            <FlavorMarquee
              word={product.marqueeWord}
              color={product.flavorColor}
              direction={product.direction}
            />
          </div>
        </motion.article>
      ))}
      </div>
    </section>
  );
}
