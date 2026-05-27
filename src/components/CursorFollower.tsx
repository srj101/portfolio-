"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function CursorFollower() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cursor = cursorRef.current;
    const glow = glowRef.current;
    if (!cursor || !glow) return;

    const onMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: "power2.out",
      });
      gsap.to(glow, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  });

  return (
    <>
      {/* Small cursor dot */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-400/80 mix-blend-screen md:block"
        style={{ willChange: "transform" }}
      />
      {/* Glow trail */}
      <div
        ref={glowRef}
        className="pointer-events-none fixed left-0 top-0 z-[9997] hidden h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-radial from-blue-500/8 to-transparent mix-blend-screen md:block"
        style={{
          willChange: "transform",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
        }}
      />
    </>
  );
}
