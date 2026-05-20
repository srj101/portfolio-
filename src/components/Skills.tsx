"use client";

import React from "react";
import { WavyBackground } from "@/components/ui/wavy-background";

const SkillBadge = ({
  name,
  color,
}: {
  name: string;
  color: string;
}) => (
  <span
    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-transform hover:scale-110"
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

// Scrolling row of badges
const ScrollRow = ({
  skills,
  direction,
  speed,
}: {
  skills: { name: string; color: string }[];
  direction: "left" | "right";
  speed: string;
}) => {
  const duplicated = [...skills, ...skills];
  return (
    <div className="flex overflow-hidden py-1.5">
      <div
        className={`flex gap-2 ${
          direction === "right" ? "animate-scroll-right" : "animate-scroll-left"
        }`}
        style={{ animationDuration: speed }}
      >
        {duplicated.map((skill, idx) => (
          <SkillBadge key={idx} name={skill.name} color={skill.color} />
        ))}
      </div>
    </div>
  );
};

export default function Skills() {
  return (
    <section id="skills" className="relative w-full py-20">
      <WavyBackground
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        colors={["#0ea5e9", "#7c3aed", "#ec4899", "#06b6d4"]}
      >
        <div className="mb-12 text-center scroll-fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
            Tech Stack
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Skills &amp; Technologies
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            Technologies I work with to bring ideas to life.
          </p>
        </div>

        {/* Category grid */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 scroll-stagger">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group rounded-xl border border-neutral-800 bg-neutral-950/80 p-5 backdrop-blur-sm transition-all hover:border-neutral-700"
              style={
                {
                  "--cat-color": category.color,
                } as React.CSSProperties
              }
            >
              {/* Category header */}
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold"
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

        {/* Scrolling rows below */}
        <div className="mt-12 space-y-2 scroll-fade-up">
          <ScrollRow
            skills={categories[0].skills}
            direction="right"
            speed="25s"
          />
          <ScrollRow
            skills={categories[1].skills}
            direction="left"
            speed="30s"
          />
          <ScrollRow
            skills={categories[4].skills}
            direction="right"
            speed="28s"
          />
        </div>
      </WavyBackground>
    </section>
  );
}
