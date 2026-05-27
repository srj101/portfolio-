"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "Was very nice to work with him. He implemented everything as I wanted it and the result speaks for itself.",
    name: "Altaso",
    designation: "Germany",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    quote:
      "Reliable, fast, professional, fun to work with.",
    name: "Cobieco",
    designation: "Israel",
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
  {
    quote: "His work is more Professional, I like it.",
    name: "Victor",
    designation: "India",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  },
  {
    quote:
      "Honestly really impressed with his commitment and care.",
    name: "Jammie Harris",
    designation: "United States",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
  },
  {
    quote:
      "I would like to thank Salimreza and his team for a great service and quality work throughout the project. He is such a hard worker & has a great work ethic. He put in 100% effort and will go the extra mile to give you the best work.",
    name: "Emmanuelodu",
    designation: "United Kingdom",
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face",
  },
  {
    quote:
      "Once again, Salim has demonstrated wonderful communication skills and his capabilities as a developer. Very responsive!",
    name: "Qasigi",
    designation: "United States",
    src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Floating quote marks parallax
      const quotes = sectionRef.current.querySelectorAll(".quote-float");
      quotes.forEach((q, i) => {
        gsap.to(q, {
          y: i % 2 === 0 ? -40 : 40,
          rotation: i % 2 === 0 ? 5 : -5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1 + i * 0.3,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="testimonials" className="relative w-full py-20 overflow-hidden">
      {/* Floating decorative quotes */}
      <div className="quote-float pointer-events-none absolute left-10 top-20 text-8xl font-bold text-blue-500/5">&ldquo;</div>
      <div className="quote-float pointer-events-none absolute right-10 bottom-20 text-8xl font-bold text-purple-500/5">&rdquo;</div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center scroll-fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
            Testimonials
          </p>
          <h2 className="text-reveal mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            What Clients Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            Feedback from clients around the world.
          </p>
        </div>

        <div className="scroll-scale-in">
          <AnimatedTestimonials testimonials={testimonials} />
        </div>
      </div>
    </section>
  );
}
