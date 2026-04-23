"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseEnterCTA = () => {
      isHoveringRef.current = true;
      setIsHovering(true);
    };

    const handleMouseLeaveCTA = () => {
      isHoveringRef.current = false;
      setIsHovering(false);
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.35;
      cursorY += (mouseY - cursorY) * 0.35;
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) scale(${isHoveringRef.current ? 1.2 : 1})`;
      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);

    const ctaElements = document.querySelectorAll("a, button, [role='button']");
    ctaElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnterCTA);
      el.addEventListener("mouseleave", handleMouseLeaveCTA);
    });

    const rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ctaElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnterCTA);
        el.removeEventListener("mouseleave", handleMouseLeaveCTA);
      });
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block"
      style={{
        width: 48,
        height: 48,
        marginLeft: -24,
        marginTop: -24,
        transition: "transform 0.05s ease-out",
      }}
      aria-hidden="true"
    >
      <Image
        src={isHovering ? "/cursor-click.svg" : "/cursor.svg"}
        alt=""
        width={48}
        height={48}
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
        priority
      />
    </div>
  );
}
