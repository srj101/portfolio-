"use client";

import React, { useRef, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Vortex } from "@/components/ui/vortex";

gsap.registerPlugin(ScrollToPlugin);
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { FlipWords } from "@/components/ui/flip-words";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconArrowDown,
  IconMail,
} from "@tabler/icons-react";

const words = ["Full Stack Developer", "ML Engineer", "Tech Enthusiast", "UI/UX Designer"];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const scrollTo = useCallback((e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    const el = document.querySelector(target);
    if (!el) return;
    gsap.to(window, {
      scrollTo: { y: el, offsetY: 80 },
      duration: 1,
      ease: "power3.inOut",
    });
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ delay: 0.3 });

      tl.from(".hero-badge", {
        y: -30,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      });

      tl.from(
        ".hero-title",
        {
          clipPath: "inset(0 100% 0 0)",
          opacity: 0,
          duration: 1,
          ease: "power4.inOut",
        },
        "-=0.2"
      );

      tl.from(
        ".hero-subtitle",
        {
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.4"
      );

      tl.from(
        ".hero-description",
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.3"
      );

      tl.from(
        ".hero-cta",
        {
          y: 30,
          opacity: 0,
          scale: 0.9,
          stagger: 0.15,
          duration: 0.6,
          ease: "back.out(1.7)",
        },
        "-=0.2"
      );

      tl.from(
        ".hero-social",
        {
          scale: 0,
          opacity: 0,
          stagger: 0.1,
          duration: 0.4,
          ease: "back.out(2)",
        },
        "-=0.2"
      );

      // Parallax scroll on hero content
      gsap.to(".hero-content", {
        y: 150,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{ maxWidth: "100vw" }}
    >
      <Vortex
        backgroundColor="black"
        rangeY={800}
        particleCount={500}
        baseHue={220}
        className="flex min-h-screen items-center px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="hero-content relative z-10 mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">
            <p className="hero-badge text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
              Senior Software Engineer &amp; Instructor
            </p>

            <h1 className="hero-title mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-8xl">
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Salim Reza Joy
              </span>
            </h1>

            <div className="hero-subtitle mt-6 text-xl font-medium text-neutral-300 sm:text-2xl">
              I&apos;m a&nbsp;
              <FlipWords words={words} className="text-blue-400" />
            </div>

            <div className="hero-description mt-6 max-w-2xl">
              <TextGenerateEffect
                words="Crafting digital experiences that bridge imagination and innovation, one line of code at a time."
                className="text-base text-neutral-400 sm:text-lg"
              />
            </div>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
              <a
                href="#projects"
                onClick={(e) => scrollTo(e, "#projects")}
                className="hero-cta magnetic inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/50"
                data-magnetic-strength="0.25"
              >
                View Projects
                <IconArrowDown className="h-4 w-4" />
              </a>
              <a
                href="mailto:salimreza6835@gmail.com"
                className="hero-cta magnetic inline-flex items-center gap-2 rounded-full border border-neutral-700 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-neutral-500 hover:bg-neutral-900"
                data-magnetic-strength="0.25"
              >
                <IconMail className="h-4 w-4" />
                Get in Touch
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="https://github.com/srj101"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
              >
                <IconBrandGithub className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/sr-joy"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
              >
                <IconBrandLinkedin className="h-5 w-5" />
              </a>
            </div>

            {/* Scroll indicator */}
            <div className="hero-scroll-indicator mt-12 flex flex-col items-center gap-2">
              <span className="text-xs text-neutral-500">Scroll to explore</span>
              <div className="h-10 w-6 rounded-full border-2 border-neutral-700 p-1">
                <div className="h-2 w-1.5 rounded-full bg-blue-400 animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </Vortex>
    </section>
  );
}
