"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  IconTrophy,
  IconCode,
  IconGitBranch,
  IconBook,
  IconMedal,
  IconUsers,
} from "@tabler/icons-react";

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    icon: <IconTrophy className="h-6 w-6 text-yellow-400" />,
    title: "Technical Scholarship",
    description:
      "Honored with a Technical Scholarship for Academic Excellence for three semesters at Daffodil International University.",
    color: "#facc15",
  },
  {
    icon: <IconCode className="h-6 w-6 text-blue-400" />,
    title: "309 Problems on Codeforces (Before ChatGPT)",
    description:
      "Solved 309 problems on Codeforces with a contest rating of 889 — all before the ChatGPT era.",
    color: "#3b82f6",
    link: "https://codeforces.com/profile/srjoy01",
  },
  {
    icon: <IconGitBranch className="h-6 w-6 text-green-400" />,
    title: "200+ GitHub Repositories",
    description: "Published 200+ repositories on GitHub covering various technologies and projects.",
    color: "#22c55e",
  },
  {
    icon: <IconBook className="h-6 w-6 text-purple-400" />,
    title: "Q1 Journal Research Papers",
    description:
      "Contributed to two research papers submitted to Q1 journals on federated learning and image classification & segmentation.",
    color: "#a855f7",
  },
  {
    icon: <IconMedal className="h-6 w-6 text-orange-400" />,
    title: "Basis National Award 2022",
    description:
      "Selected for Basis National Award Preliminary Round 2022.",
    color: "#f97316",
  },
  {
    icon: <IconUsers className="h-6 w-6 text-cyan-400" />,
    title: "National IoT Workshop",
    description:
      "Organized a national-level workshop on IoT, impacting over 200 participants.",
    color: "#06b6d4",
  },
];

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Cards pop in from center outward
      const cards = sectionRef.current.querySelectorAll(".achievement-card");
      gsap.set(cards, { opacity: 0, scale: 0.8, y: 30 });
      gsap.to(cards, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        stagger: {
          amount: 0.5,
          from: "center",
        },
        ease: "back.out(1.5)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="achievements" className="relative w-full py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center scroll-fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
            Milestones
          </p>
          <h2 className="text-reveal mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Achievements
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            Notable achievements and recognitions throughout my career.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="achievement-card group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-6 transition-all hover:border-neutral-700 hover:shadow-lg hover:-translate-y-1"
              style={
                {
                  "--glow": item.color,
                } as React.CSSProperties
              }
            >
              {/* Glow effect on hover */}
              <div
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-30"
                style={{ background: item.color }}
              />

              <div className="relative z-10">
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                  style={{ background: `${item.color}15` }}
                >
                  {item.icon}
                </div>

                <h3 className="mb-2 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-400">
                  {item.description}
                </p>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
                  >
                    View Profile
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
