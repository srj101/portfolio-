"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  IconSchool,
  IconBook,
  IconStar,
  IconTrophy,
} from "@tabler/icons-react";

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    degree: "BSc in Computer Science & Engineering",
    institution: "Daffodil International University",
    period: "Jan 2020 - June 2024",
    gpa: "3.77/4.00",
    color: "#3b82f6",
    icon: <IconSchool className="h-6 w-6" />,
    achievements: [
      "Honored with a Technical Scholarship for three semesters",
      "Actively participated in coding competitions and hackathons",
      "Member of DIU HIRL Lab (Health & Informatics Research)",
      "Organizer of DIU IoT Club",
    ],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Savar Cantonment Public School and College",
    period: "Aug 2017 - Jul 2019",
    gpa: "4.50/5.00",
    color: "#8b5cf6",
    icon: <IconBook className="h-6 w-6" />,
    achievements: [
      "Science Group",
      "Participated in various academic competitions",
      "Active member of the Science Club",
    ],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Sristy Central School and College",
    period: "Jan 2011 - May 2017",
    gpa: "5.00/5.00",
    color: "#ec4899",
    icon: <IconStar className="h-6 w-6" />,
    achievements: [
      "Achieved perfect GPA",
      "Class representative",
      "Active participation in extracurricular activities",
    ],
  },
];

export default function Education() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Animate each education card
      const cards = section.querySelectorAll(".edu-card");
      cards.forEach((card, index) => {
        // Card entrance
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 80,
            rotateX: 15,
            scale: 0.95,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );

        // GPA counter animation
        const gpaEl = card.querySelector(".gpa-value");
        if (gpaEl) {
          const target = parseFloat(gpaEl.textContent?.replace(/[^0-9.]/g, "") || "0");
          gsap.fromTo(
            gpaEl,
            { innerText: "0.00" },
            {
              innerText: target.toFixed(2),
              duration: 1.5,
              ease: "power2.out",
              snap: { innerText: 0.01 },
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        // Achievement bullets stagger
        const bullets = card.querySelectorAll(".edu-bullet");
        gsap.fromTo(
          bullets,
          { opacity: 0, x: -20, scale: 0.8 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.5)",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Floating decoration elements
      gsap.to(".edu-float-1", {
        y: -50,
        rotation: 15,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".edu-float-2", {
        y: -80,
        rotation: -10,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative w-full overflow-hidden py-20"
    >
      {/* Floating decorations */}
      <div className="edu-float-1 pointer-events-none absolute -right-20 top-20 h-40 w-40 rounded-full bg-blue-500/5 blur-3xl" />
      <div className="edu-float-2 pointer-events-none absolute -left-20 bottom-20 h-60 w-60 rounded-full bg-purple-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center scroll-fade-up">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-1.5">
            <IconTrophy className="h-4 w-4 text-blue-400" />
            <span className="text-xs font-medium text-blue-400">
              Academic Excellence
            </span>
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Education
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            My academic journey and achievements.
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="edu-card group relative"
              style={{ perspective: "1000px" }}
            >
              {/* Glow line on left */}
              <div
                className="absolute -left-px top-0 h-full w-1 rounded-full opacity-50 transition-opacity group-hover:opacity-100"
                style={{
                  background: `linear-gradient(to bottom, ${edu.color}, transparent)`,
                }}
              />

              <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950/80 p-6 backdrop-blur-sm transition-all duration-500 hover:border-neutral-700 hover:shadow-2xl"
                style={{
                  boxShadow: `0 0 0 0 ${edu.color}00`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 8px 40px ${edu.color}15, 0 0 80px ${edu.color}05`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 0 0 ${edu.color}00`;
                }}
              >
                {/* Background gradient on hover */}
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at 0% 50%, ${edu.color}08, transparent 50%)`,
                  }}
                />

                <div className="relative z-10">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div
                        className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: `${edu.color}15`,
                          color: edu.color,
                        }}
                      >
                        {edu.icon}
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-white transition-colors group-hover:text-white/90">
                          {edu.degree}
                        </h3>
                        <p
                          className="text-sm font-medium"
                          style={{ color: edu.color }}
                        >
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className="rounded-full px-3 py-1 text-xs font-medium"
                        style={{
                          background: `${edu.color}15`,
                          color: edu.color,
                        }}
                      >
                        {edu.period}
                      </span>
                      <span
                        className="gpa-value rounded-full px-3 py-1 text-xs font-bold"
                        style={{
                          background: `${edu.color}20`,
                          color: edu.color,
                        }}
                      >
                        {edu.gpa}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {edu.achievements.map((achievement, i) => (
                      <li
                        key={i}
                        className="edu-bullet flex items-start gap-3 text-sm text-neutral-400"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                          style={{ background: edu.color }}
                        />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
