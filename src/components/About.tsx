"use client";

import React from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { TracingBeam } from "@/components/ui/tracing-beam";
import {
  IconCode,
  IconBrain,
  IconCloud,
  IconDatabase,
  IconDeviceMobile,
  IconPalette,
  IconRocket,
  IconTrophy,
} from "@tabler/icons-react";

const stats = [
  { label: "Years Experience", value: "4+", color: "#3b82f6" },
  { label: "Projects Delivered", value: "50+", color: "#8b5cf6" },
  { label: "Happy Clients", value: "30+", color: "#ec4899" },
  { label: "GitHub Repos", value: "158", color: "#06b6d4" },
];

const items = [
  {
    title: "Full-Stack Development",
    description:
      "Building end-to-end web applications with React, Next.js, Node.js, Django, and modern databases. 50+ projects delivered across freelance and enterprise.",
    icon: <IconCode className="h-6 w-6 text-blue-400" />,
    className: "md:col-span-2",
    headerColor: "#3b82f6",
  },
  {
    title: "Machine Learning",
    description:
      "Training and deploying ML models with TensorFlow, PyTorch, and Scikit-Learn for computer vision, NLP, and predictive analytics.",
    icon: <IconBrain className="h-6 w-6 text-purple-400" />,
    className: "md:col-span-1",
    headerColor: "#a855f7",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Deploying scalable infrastructure with Docker, Kubernetes, AWS, GCP, CI/CD pipelines, and server configurations.",
    icon: <IconCloud className="h-6 w-6 text-cyan-400" />,
    className: "md:col-span-1",
    headerColor: "#06b6d4",
  },
  {
    title: "Database Design",
    description:
      "Designing efficient database schemas with PostgreSQL, MongoDB, MySQL, Firebase, Supabase, DynamoDB, and Redis.",
    icon: <IconDatabase className="h-6 w-6 text-green-400" />,
    className: "md:col-span-1",
    headerColor: "#22c55e",
  },
  {
    title: "Mobile Development",
    description:
      "Creating cross-platform mobile experiences with React Native, Expo, and deploying to App Store and Play Store.",
    icon: <IconDeviceMobile className="h-6 w-6 text-orange-400" />,
    className: "md:col-span-1",
    headerColor: "#f97316",
  },
  {
    title: "UI/UX & Design",
    description:
      "Designing beautiful, accessible interfaces with Figma, Adobe XD, Tailwind CSS, and modern design systems. Motion graphics with After Effects.",
    icon: <IconPalette className="h-6 w-6 text-pink-400" />,
    className: "md:col-span-2",
    headerColor: "#ec4899",
  },
];

export default function About() {
  return (
    <section id="about" className="relative w-full py-20">
      <TracingBeam className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-12 text-center scroll-fade-up">
            <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
              What I Do
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              About Me
            </h2>
          </div>

          {/* Bio card with glow */}
          <div className="relative mx-auto mb-12 max-w-3xl scroll-fade-up">
            <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-8">
              {/* Background glow */}
              <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />
              <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
                    <IconRocket className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Salim Reza Joy
                    </h3>
                    <p className="text-sm text-blue-400">
                      Senior Software Engineer &amp; Instructor
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-neutral-400 leading-relaxed">
                  A results-driven Senior Software Engineer with{" "}
                  <span className="text-white">4+ years</span> of experience
                  architecting and delivering scalable web applications,
                  enterprise SaaS platforms, and intelligent systems. Currently
                  engineering full-stack solutions at{" "}
                  <span className="text-white">digiground.com.au</span> while
                  shaping the next generation of developers as Lead Instructor
                  at <span className="text-white">Ostad.app</span>.
                </p>
                <p className="mt-4 text-neutral-400 leading-relaxed">
                  As CEO &amp; Founder of{" "}
                  <span className="text-white">Sleekfusions LTD</span>, I bring
                  an entrepreneurial mindset to every project — blending
                  technical depth with product thinking. From building
                  real-time dashboards and e-commerce platforms to deploying ML
                  pipelines, I thrive on turning complex problems into elegant,
                  production-ready solutions.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto mb-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 scroll-stagger">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-center transition-all hover:border-neutral-700"
              >
                <div
                  className="absolute inset-0 opacity-0 blur-2xl transition-opacity group-hover:opacity-20"
                  style={{ background: stat.color }}
                />
                <div className="relative z-10">
                  <p
                    className="text-3xl font-bold"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Skills bento grid */}
          <div className="scroll-fade-up">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-500/20">
                <IconTrophy className="h-4 w-4 text-yellow-400" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Core Expertise
              </h3>
            </div>

            <BentoGrid className="mx-auto max-w-5xl">
              {items.map((item, i) => (
                <BentoGridItem
                  key={i}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  className={item.className}
                />
              ))}
            </BentoGrid>
          </div>
        </div>
      </TracingBeam>
    </section>
  );
}
