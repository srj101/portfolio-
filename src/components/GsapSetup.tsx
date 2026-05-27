"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

// Register plugins once at module level
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 0.8 });
}

export default function GsapSetup({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Set up prefers-reduced-motion support
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          normalMotion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const conditions = context.conditions as { reduceMotion: boolean; normalMotion: boolean };
          const { reduceMotion } = conditions;

          if (reduceMotion) {
            // Instantly reveal all scroll-animated elements
            gsap.set(
              ".scroll-fade-up, .scroll-fade-left, .scroll-fade-right, .scroll-scale-in, .scroll-stagger > *",
              { opacity: 1, y: 0, x: 0, scale: 1, rotateX: 0, clearProps: "all" }
            );
            return;
          }

          // ─── Scroll-triggered fade-up ───
          const fadeUpEls = gsap.utils.toArray<HTMLElement>(".scroll-fade-up");
          fadeUpEls.forEach((el) => {
            gsap.set(el, { opacity: 0, y: 60 });
            ScrollTrigger.create({
              trigger: el,
              start: "top 90%",
              onEnter: () =>
                gsap.to(el, { opacity: 1, y: 0, duration: 0.8 }),
            });
          });

          // ─── Scroll-triggered fade-left ───
          const fadeLeftEls = gsap.utils.toArray<HTMLElement>(".scroll-fade-left");
          fadeLeftEls.forEach((el) => {
            gsap.set(el, { opacity: 0, x: -80 });
            ScrollTrigger.create({
              trigger: el,
              start: "top 90%",
              onEnter: () =>
                gsap.to(el, { opacity: 1, x: 0, duration: 0.8 }),
            });
          });

          // ─── Scroll-triggered fade-right ───
          const fadeRightEls = gsap.utils.toArray<HTMLElement>(".scroll-fade-right");
          fadeRightEls.forEach((el) => {
            gsap.set(el, { opacity: 0, x: 80 });
            ScrollTrigger.create({
              trigger: el,
              start: "top 90%",
              onEnter: () =>
                gsap.to(el, { opacity: 1, x: 0, duration: 0.8 }),
            });
          });

          // ─── Scroll-triggered scale-in ───
          const scaleEls = gsap.utils.toArray<HTMLElement>(".scroll-scale-in");
          scaleEls.forEach((el) => {
            gsap.set(el, { opacity: 0, scale: 0.85 });
            ScrollTrigger.create({
              trigger: el,
              start: "top 90%",
              onEnter: () =>
                gsap.to(el, { opacity: 1, scale: 1, duration: 0.8 }),
            });
          });

          // ─── Scroll-triggered stagger children ───
          const staggerEls = gsap.utils.toArray<HTMLElement>(".scroll-stagger");
          staggerEls.forEach((el) => {
            const children = Array.from(el.children) as HTMLElement[];
            gsap.set(children, { opacity: 0, y: 40 });
            ScrollTrigger.create({
              trigger: el,
              start: "top 90%",
              onEnter: () =>
                gsap.to(children, {
                  opacity: 1,
                  y: 0,
                  duration: 0.6,
                  stagger: 0.12,
                }),
            });
          });

          // ─── Text reveal (clip-path) ───
          const textRevealEls = gsap.utils.toArray<HTMLElement>(".text-reveal");
          textRevealEls.forEach((el) => {
            gsap.set(el, {
              clipPath: "inset(0 100% 0 0)",
              opacity: 0,
            });
            ScrollTrigger.create({
              trigger: el,
              start: "top 88%",
              onEnter: () =>
                gsap.to(el, {
                  clipPath: "inset(0 0% 0 0)",
                  opacity: 1,
                  duration: 1,
                  ease: "power4.inOut",
                }),
            });
          });

          // ─── Magnetic hover for buttons ───
          const magneticEls = gsap.utils.toArray<HTMLElement>(".magnetic");
          magneticEls.forEach((el) => {
            const strength = parseFloat(el.dataset.magneticStrength || "0.3");
            let bounds: DOMRect;

            const onMove = (e: MouseEvent) => {
              bounds = el.getBoundingClientRect();
              const centerX = bounds.left + bounds.width / 2;
              const centerY = bounds.top + bounds.height / 2;
              const deltaX = (e.clientX - centerX) * strength;
              const deltaY = (e.clientY - centerY) * strength;

              gsap.to(el, {
                x: deltaX,
                y: deltaY,
                duration: 0.4,
                ease: "power2.out",
              });
            };

            const onLeave = () => {
              gsap.to(el, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: "elastic.out(1, 0.3)",
              });
            };

            el.addEventListener("mousemove", onMove);
            el.addEventListener("mouseleave", onLeave);
          });

          // ─── Section reveal (scale + opacity as section enters) ───
          const sectionRevealEls = gsap.utils.toArray<HTMLElement>(".section-reveal");
          sectionRevealEls.forEach((el) => {
            gsap.set(el, { opacity: 0.3, scale: 0.97 });
            ScrollTrigger.create({
              trigger: el,
              start: "top 85%",
              end: "top 20%",
              onEnter: () =>
                gsap.to(el, {
                  opacity: 1,
                  scale: 1,
                  duration: 1,
                  ease: "power3.out",
                }),
            });
          });

          // ─── Parallax layers ───
          const parallaxEls = gsap.utils.toArray<HTMLElement>("[data-parallax]");
          parallaxEls.forEach((el) => {
            const speed = parseFloat(el.dataset.parallax || "0.1");
            gsap.to(el, {
              yPercent: speed * 100,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          });

          ScrollTrigger.refresh();
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="contents">
      {children}
    </div>
  );
}
