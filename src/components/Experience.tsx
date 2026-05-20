"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LampContainer } from "@/components/ui/lamp";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    title: "Senior Software Engineer",
    company: "digiground.com.au",
    period: "2024 - Present",
    description:
      "Develop and maintain full-stack web applications using React.js/Next.js for dynamic UIs, Node.js and Python for backend services, and manage cloud deployments and server configurations.",
    highlights: [
      "Contributing to the development of a new SaaS platform",
      "Web scraping and data analysis for SaaS projects",
      "Managed cloud deployments and server configurations",
      "Increased project efficiency by 30%",
    ],
    color: "#3b82f6",
  },
  {
    title: "Lead Instructor - React & Next.js",
    company: "Ostad.app",
    period: "2025 - Present",
    description:
      "Teaching advanced React and Next.js concepts to students in a virtual classroom setting.",
    highlights: [
      "Developing curriculum for advanced React and Next.js courses",
      "Mentoring students on real-world projects",
      "Creating a supportive learning environment",
    ],
    color: "#8b5cf6",
  },
  {
    title: "CEO & Founder",
    company: "Sleekfusions LTD",
    period: "Present",
    description:
      "Established and managed international health and beauty e-commerce platforms.",
    highlights: [
      "Directed marketing campaigns that increased brand awareness by 40%",
      "Maintained 95% customer satisfaction rate",
      "Expanded business operations to diverse markets",
      "Platforms include Sleekfusion.shop and Sleekphones.shop",
    ],
    color: "#ec4899",
  },
  {
    title: "Content Writer",
    company: "Hashnode",
    period: "Present",
    description:
      "Writing technical articles and blog posts about web development, React, Next.js, and modern technologies.",
    highlights: [
      "Published articles on React, Next.js, and web development",
      "Building a personal brand through technical writing",
      "Sharing knowledge with the developer community",
    ],
    color: "#06b6d4",
  },
  {
    title: "Freelance Web Developer",
    company: "Fiverr & Upwork",
    period: "2022 - 2023",
    description:
      "Delivered custom web development solutions for diverse international clients.",
    highlights: [
      "Built dynamic interfaces using React and Next.js",
      "Integrated various APIs for enhanced functionality",
      "Maintained 5-star rating across platforms",
      "Successfully completed 50+ projects",
    ],
    color: "#10b981",
  },
  {
    title: "Web Developer",
    company: "Duber.uk",
    period: "2022",
    description:
      "Developed innovative features for a UK-based drone freelance platform.",
    highlights: [
      "Developed two portals & landing page",
      "Implemented client-side hiring system",
      "Integrated mapbox with turf.js",
    ],
    color: "#f59e0b",
  },
  {
    title: "Organizer",
    company: "DIU IoT Club",
    period: "2023",
    description:
      "Organized IoT workshops, hackathons, and tech events at Daffodil International University.",
    highlights: [
      "Organized workshops on IoT and embedded systems",
      "Coordinated hackathons and coding competitions",
      "Mentored students in IoT projects",
    ],
    color: "#ef4444",
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const timeline = timelineRef.current;
    const progress = progressRef.current;
    if (!section || !timeline || !progress) return;

    const ctx = gsap.context(() => {
      // Animate the progress line
      gsap.to(progress, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: timeline,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
        },
      });

      // Animate each timeline item
      const items = timeline.querySelectorAll(".timeline-item");
      items.forEach((item, index) => {
        const isEven = index % 2 === 0;

        // Card slides in from left or right
        gsap.fromTo(
          item.querySelector(".timeline-card"),
          {
            opacity: 0,
            x: isEven ? -80 : 80,
            scale: 0.9,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );

        // Dot pulses and scales in
        gsap.fromTo(
          item.querySelector(".timeline-dot"),
          {
            scale: 0,
            opacity: 0,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );

        // Highlight bullets stagger
        const bullets = item.querySelectorAll(".timeline-bullet");
        gsap.fromTo(
          bullets,
          { opacity: 0, x: isEven ? -20 : 20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.4,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative w-full">
      <LampContainer>
        <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
          Career Path
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Experience
        </h2>
      </LampContainer>

      <div
        ref={timelineRef}
        className="relative mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8"
      >
        {/* Background timeline line */}
        <div className="absolute left-6 top-0 h-full w-0.5 bg-neutral-800 sm:left-1/2 sm:-translate-x-px" />

        {/* Animated progress line */}
        <div
          ref={progressRef}
          className="absolute left-6 top-0 w-0.5 sm:left-1/2 sm:-translate-x-px"
          style={{
            height: "0%",
            background:
              "linear-gradient(to bottom, #3b82f6, #8b5cf6, #ec4899, #06b6d4, #10b981)",
          }}
        />

        <div className="relative space-y-12 pt-8">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className="timeline-item relative sm:flex sm:items-start"
              >
                {/* Dot */}
                <div
                  className="timeline-dot absolute left-4 top-2 z-10 sm:left-1/2 sm:-translate-x-1/2"
                >
                  <div
                    className="h-5 w-5 rounded-full border-4 border-black"
                    style={{ background: exp.color }}
                  />
                  <div
                    className="absolute inset-0 animate-ping rounded-full opacity-30"
                    style={{ background: exp.color }}
                  />
                </div>

                {/* Card - alternating sides on desktop */}
                <div
                  className={`timeline-card ml-14 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                    isEven ? "sm:mr-auto sm:pr-8" : "sm:ml-auto sm:pl-8"
                  }`}
                >
                  <div className="group rounded-xl border border-neutral-800 bg-neutral-950 p-5 transition-all hover:border-neutral-700 hover:shadow-lg"
                    style={{
                      boxShadow: `0 0 0 0 ${exp.color}00`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = `0 4px 30px ${exp.color}15`;
                      e.currentTarget.style.borderColor = `${exp.color}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = `0 0 0 0 ${exp.color}00`;
                      e.currentTarget.style.borderColor = "";
                    }}
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {exp.title}
                        </h3>
                        <p className="text-sm font-medium" style={{ color: exp.color }}>
                          {exp.company}
                        </p>
                      </div>
                      <span
                        className="w-fit rounded-full px-3 py-1 text-xs font-medium"
                        style={{
                          background: `${exp.color}15`,
                          color: exp.color,
                        }}
                      >
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-neutral-400">
                      {exp.description}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {exp.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="timeline-bullet flex items-start gap-2 text-xs text-neutral-400"
                        >
                          <span
                            className="mt-1 h-1 w-1 flex-shrink-0 rounded-full"
                            style={{ background: exp.color }}
                          />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
