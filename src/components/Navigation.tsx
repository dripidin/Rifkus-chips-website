"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { label: "Flavors", href: "#flavors", index: "01" },
  { label: "Vibe", href: "#vibe", index: "02" },
  { label: "Recipes", href: "#recipes", index: "03" },
  { label: "About", href: "#about", index: "04" },
  { label: "Contact", href: "#contact", index: "05" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // Use IntersectionObserver for better performance than scroll listener
    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: '-50px 0px 0px 0px' }
    );

    // Observe a sentinel element at the top of the page
    const sentinel = document.createElement('div');
    sentinel.style.position = 'absolute';
    sentinel.style.top = '0';
    sentinel.style.height = '50px';
    sentinel.style.width = '1px';
    sentinel.style.pointerEvents = 'none';
    document.body.appendChild(sentinel);

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-gradient-to-b from-black/95 via-black/90 to-black/80 shadow-2xl"
          : "bg-gradient-to-b from-black/80 via-black/60 to-transparent"
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          {/* Logo */}
          <a href="#" className="flex-shrink-0" aria-label="Rifkus Home">
            <div className="relative w-28 h-14 sm:w-36 sm:h-18">
              <Image
                src="/brand/Logo.png"
                alt="Rifkus Chips Logo"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 640px) 112px, 144px"
              />
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group flex items-center gap-3 font-heading text-white/80 hover:text-brand-yellow transition-all duration-300"
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-brand-yellow/60 group-hover:text-brand-yellow transition-colors">
                    {item.index}
                  </span>
                  <span className="text-sm uppercase tracking-wider font-medium">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button Desktop */}
          <a
            href="#flavors"
            className="hidden lg:inline-flex items-center gap-2 bg-brand-yellow text-brand-dark font-heading text-sm uppercase tracking-wider px-8 py-3 hover:bg-brand-orange hover:text-white transition-all duration-300 shadow-lg"
            role="button"
          >
            Taste Now
          </a>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${
                mobileOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/95 border-t border-white/10"
          >
            <ul className="flex flex-col p-8 gap-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-4 font-heading text-white text-lg hover:text-brand-yellow transition-colors duration-300"
                  >
                    <span className="font-mono text-xs tracking-[0.2em] text-brand-yellow">
                      {item.index}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#flavors"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 bg-brand-yellow text-brand-dark font-heading text-sm uppercase tracking-wider px-8 py-4 hover:bg-brand-orange hover:text-white transition-all duration-300 mt-4"
                  role="button"
                >
                  Taste Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
