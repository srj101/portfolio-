"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Large floating orbs that move with scroll
      gsap.to(".parallax-orb-1", {
        y: -300,
        x: 100,
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      gsap.to(".parallax-orb-2", {
        y: -500,
        x: -150,
        scale: 0.8,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      gsap.to(".parallax-orb-3", {
        y: -400,
        x: 200,
        rotation: 180,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 2,
        },
      });

      gsap.to(".parallax-orb-4", {
        y: -600,
        x: -100,
        scale: 1.5,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      // Grid lines that move slowly
      gsap.to(".parallax-grid", {
        y: -200,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 3,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Large gradient orbs */}
      <div className="parallax-orb-1 absolute -right-32 top-1/4 h-[600px] w-[600px] rounded-full bg-blue-500/5 blur-[120px]" />
      <div className="parallax-orb-2 absolute -left-32 top-1/2 h-[500px] w-[500px] rounded-full bg-purple-500/5 blur-[120px]" />
      <div className="parallax-orb-3 absolute left-1/3 top-3/4 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[100px]" />
      <div className="parallax-orb-4 absolute right-1/4 top-[10%] h-[700px] w-[700px] rounded-full bg-pink-500/3 blur-[150px]" />

      {/* Subtle grid pattern */}
      <div className="parallax-grid absolute inset-0 opacity-[0.02]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute h-1 w-1 rounded-full bg-white/5"
          style={{
            left: `${(i * 5.3) % 100}%`,
            top: `${(i * 7.1) % 100}%`,
            animation: `float-particle ${8 + (i % 5) * 2}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
    </div>
  );
}
