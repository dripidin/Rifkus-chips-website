"use client";

import Image from "next/image";

const FOOTER_LINKS = [
  {
    title: "Flavors",
    links: [
      { label: "Harissa", href: "#flavors" },
      { label: "Three Cheese", href: "#flavors" },
      { label: "Ketchup", href: "#flavors" },
      { label: "Pizza", href: "#flavors" },
      { label: "Chicken", href: "#flavors" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "The Vibe", href: "#vibe" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Instagram", href: "#" },
      { label: "TikTok", href: "#" },
      { label: "Facebook", href: "#" },
      { label: "YouTube", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-black py-16 sm:py-24"
      role="contentinfo"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-16">
          {/* Logo + tagline */}
          <div>
            <div className="relative w-32 h-16 mb-6">
              <Image
                src="/brand/Logo.png"
                alt="Rifkus Chips Logo"
                fill
                className="object-contain"
                sizes="128px"
              />
            </div>
            <p className="font-heading text-sm text-white/50 max-w-sm leading-relaxed">
              Bold flavors. Bold crunch. Algeria&apos;s favorite chips since day one.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading text-xs uppercase tracking-[0.2em] text-white mb-6">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-heading text-sm text-white/40 hover:text-brand-yellow transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-white/30">
            &copy; {new Date().getFullYear()} Rifkus Chips. All rights reserved.
          </span>
          <span className="font-mono text-xs text-white/30">
            Made with crunch in Algeria
          </span>
        </div>
      </div>
    </footer>
  );
}
