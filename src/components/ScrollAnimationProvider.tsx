"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Wait for DOM to be fully rendered
    const timer = setTimeout(() => {
      // Fade up
      document.querySelectorAll(".scroll-fade-up").forEach((el) => {
        gsap.set(el, { opacity: 0, y: 60 });
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
            });
          },
        });
      });

      // Fade left
      document.querySelectorAll(".scroll-fade-left").forEach((el) => {
        gsap.set(el, { opacity: 0, x: -80 });
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: "power3.out",
            });
          },
        });
      });

      // Fade right
      document.querySelectorAll(".scroll-fade-right").forEach((el) => {
        gsap.set(el, { opacity: 0, x: 80 });
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: "power3.out",
            });
          },
        });
      });

      // Scale in
      document.querySelectorAll(".scroll-scale-in").forEach((el) => {
        gsap.set(el, { opacity: 0, scale: 0.85 });
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
            });
          },
        });
      });

      // Stagger children
      document.querySelectorAll(".scroll-stagger").forEach((el) => {
        const children = Array.from(el.children);
        gsap.set(children, { opacity: 0, y: 40 });
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => {
            gsap.to(children, {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.12,
              ease: "power3.out",
            });
          },
        });
      });

      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return <>{children}</>;
}
