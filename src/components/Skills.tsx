"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WavyBackground } from "@/components/ui/wavy-background";

gsap.registerPlugin(ScrollTrigger);

const SkillBadge = ({
  name,
  color,
  className = "",
}: {
  name: string;
  color: string;
  className?: string;
}) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-transform hover:scale-110 ${className}`}
    style={{
      background: `${color}15`,
      color: color,
      border: `1px solid ${color}30`,
    }}
  >
    <span
      className="h-1.5 w-1.5 rounded-full"
      style={{ background: color }}
    />
    {name}
  </span>
);

const categories = [
  {
    name: "Languages",
    icon: "{}",
    color: "#f59e0b",
    skills: [
      { name: "JavaScript", color: "#f7df1e" },
      { name: "TypeScript", color: "#3178c6" },
      { name: "Python", color: "#3776ab" },
      { name: "C++", color: "#00599c" },
      { name: "PHP", color: "#777bb4" },
      { name: "Java", color: "#ed8b00" },
      { name: "HTML5", color: "#e34f26" },
      { name: "CSS3", color: "#1572b6" },
      { name: "SQL", color: "#4479a1" },
    ],
  },
  {
    name: "Frontend",
    icon: "</>",
    color: "#06b6d4",
    skills: [
      { name: "React", color: "#61dafb" },
      { name: "Next.js", color: "#ffffff" },
      { name: "Vue.js", color: "#4fc08d" },
      { name: "Angular", color: "#dd0031" },
      { name: "Svelte", color: "#ff3e00" },
      { name: "Redux", color: "#764abc" },
      { name: "Tailwind CSS", color: "#06b6d4" },
      { name: "ShadCN UI", color: "#ffffff" },
      { name: "Material UI", color: "#007fff" },
      { name: "Chakra UI", color: "#319795" },
    ],
  },
  {
    name: "Backend",
    icon: "()",
    color: "#22c55e",
    skills: [
      { name: "Node.js", color: "#339933" },
      { name: "Express.js", color: "#ffffff" },
      { name: "Django", color: "#092e20" },
      { name: "Laravel", color: "#ff2d20" },
      { name: "Flask", color: "#ffffff" },
      { name: "GraphQL", color: "#e10098" },
      { name: "REST APIs", color: "#ff6b35" },
      { name: "WebSockets", color: "#f7df1e" },
      { name: "Microservices", color: "#22c55e" },
    ],
  },
  {
    name: "Databases",
    icon: "[]",
    color: "#3b82f6",
    skills: [
      { name: "MongoDB", color: "#47a248" },
      { name: "PostgreSQL", color: "#4169e1" },
      { name: "MySQL", color: "#4479a1" },
      { name: "Firebase", color: "#ffca28" },
      { name: "Supabase", color: "#3ecf8e" },
      { name: "Redis", color: "#dc382d" },
      { name: "DynamoDB", color: "#4053d6" },
      { name: "SQLite", color: "#003b57" },
    ],
  },
  {
    name: "AI / ML",
    icon: "[]",
    color: "#a855f7",
    skills: [
      { name: "TensorFlow", color: "#ff6f00" },
      { name: "PyTorch", color: "#ee4c2c" },
      { name: "Scikit-Learn", color: "#f7931e" },
      { name: "Pandas", color: "#150458" },
      { name: "NumPy", color: "#013243" },
      { name: "Keras", color: "#d00000" },
      { name: "Computer Vision", color: "#7c3aed" },
      { name: "NLP", color: "#06b6d4" },
    ],
  },
  {
    name: "DevOps",
    icon: "{}",
    color: "#f97316",
    skills: [
      { name: "AWS", color: "#ff9900" },
      { name: "GCP", color: "#4285f4" },
      { name: "Docker", color: "#2496ed" },
      { name: "Kubernetes", color: "#326ce5" },
      { name: "Git", color: "#f05032" },
      { name: "GitHub Actions", color: "#2088ff" },
      { name: "CI/CD", color: "#00d084" },
      { name: "Linux", color: "#fcc624" },
    ],
  },
  {
    name: "Mobile",
    icon: "()",
    color: "#ec4899",
    skills: [
      { name: "React Native", color: "#61dafb" },
      { name: "Expo", color: "#ffffff" },
      { name: "Android", color: "#3ddc84" },
      { name: "iOS", color: "#147efb" },
      { name: "Mobile UI/UX", color: "#ec4899" },
    ],
  },
  {
    name: "Design",
    icon: "<>",
    color: "#ef4444",
    skills: [
      { name: "Figma", color: "#f24e1e" },
      { name: "Adobe XD", color: "#ff61f6" },
      { name: "Photoshop", color: "#31a8ff" },
      { name: "Illustrator", color: "#ff9a00" },
      { name: "After Effects", color: "#9999ff" },
      { name: "Premiere Pro", color: "#9999ff" },
      { name: "UI/UX Design", color: "#ec4899" },
    ],
  },
  {
    name: "IoT",
    icon: "<>",
    color: "#14b8a6",
    skills: [
      { name: "Arduino", color: "#00979d" },
      { name: "ESP32", color: "#e7352c" },
      { name: "Sensor Integration", color: "#14b8a6" },
      { name: "IoT Protocols", color: "#0ea5e9" },
      { name: "AWS IoT", color: "#ff9900" },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !scrollContainerRef.current) return;

      // GSAP-driven infinite horizontal marquee for skill rows
      const rows = gsap.utils.toArray<HTMLElement>(".skill-scroll-row");
      rows.forEach((row) => {
        const inner = row.querySelector(".skill-scroll-inner") as HTMLElement;
        if (!inner) return;

        const direction = row.dataset.direction || "left";
        const speed = parseFloat(row.dataset.speed || "30");

        // Clone content for seamless loop
        const children = Array.from(inner.children);
        children.forEach((child) => {
          inner.appendChild(child.cloneNode(true));
        });

        const totalWidth = inner.scrollWidth / 2;
        const startX = direction === "left" ? 0 : -totalWidth;
        const endX = direction === "left" ? -totalWidth : 0;

        gsap.set(inner, { x: startX });

        gsap.to(inner, {
          x: endX,
          duration: speed,
          ease: "none",
          repeat: -1,
        });

        // Pause on hover
        row.addEventListener("mouseenter", () => {
          gsap.to(inner, { timeScale: 0, duration: 0.5 });
        });
        row.addEventListener("mouseleave", () => {
          gsap.to(inner, { timeScale: 1, duration: 0.5 });
        });
      });

      // Category cards stagger with rotation
      const cards = sectionRef.current!.querySelectorAll(".skill-category-card");
      gsap.set(cards, { opacity: 0, y: 50, rotateY: -8 });
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        rotateY: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="skills" className="relative w-full py-20">
      <WavyBackground
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        colors={["#0ea5e9", "#7c3aed", "#ec4899", "#06b6d4"]}
      >
        <div className="mb-12 text-center scroll-fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
            Tech Stack
          </p>
          <h2 className="text-reveal mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Skills &amp; Technologies
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            Technologies I work with to bring ideas to life.
          </p>
        </div>

        {/* Category grid */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <div
              key={index}
              className="skill-category-card group rounded-xl border border-neutral-800 bg-neutral-950/80 p-5 backdrop-blur-sm transition-all hover:border-neutral-700 hover:-translate-y-1"
              style={
                {
                  "--cat-color": category.color,
                  perspective: "800px",
                } as React.CSSProperties
              }
            >
              {/* Category header */}
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{
                    background: `${category.color}20`,
                    color: category.color,
                  }}
                >
                  {category.icon}
                </div>
                <h3
                  className="text-lg font-bold"
                  style={{ color: category.color }}
                >
                  {category.name}
                </h3>
                <span className="ml-auto text-xs text-neutral-500">
                  {category.skills.length}
                </span>
              </div>

              {/* Skills badges */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <SkillBadge
                    key={i}
                    name={skill.name}
                    color={skill.color}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GSAP-driven scrolling rows */}
        <div ref={scrollContainerRef} className="mt-12 space-y-2 scroll-fade-up">
          {[
            { cat: 0, dir: "left", speed: "25" },
            { cat: 1, dir: "right", speed: "30" },
            { cat: 4, dir: "left", speed: "28" },
          ].map((row, i) => (
            <div
              key={i}
              className="skill-scroll-row flex overflow-hidden py-1.5"
              data-direction={row.dir}
              data-speed={row.speed}
            >
              <div className="skill-scroll-inner flex gap-2">
                {categories[row.cat].skills.map((skill, idx) => (
                  <SkillBadge key={idx} name={skill.name} color={skill.color} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </WavyBackground>
    </section>
  );
}
