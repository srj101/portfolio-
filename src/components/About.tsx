"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "Years Experience", value: 10, suffix: "+", color: "#3b82f6" },
  { label: "Projects Delivered", value: 500, suffix: "+", color: "#8b5cf6" },
  { label: "Happy Clients", value: 300, suffix: "+", color: "#ec4899" },
  { label: "GitHub Repos", value: 200, suffix: "+", color: "#06b6d4" },
];

const items = [
  {
    title: "Full-Stack Development",
    description:
      "Building end-to-end web applications with React, Next.js, Node.js, Django, and modern databases. 500+ projects delivered across freelance and enterprise.",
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

function StatCounter({
  value,
  suffix,
  color,
  label,
}: {
  value: number;
  suffix: string;
  color: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!ref.current || !numRef.current) return;

      const obj = { val: 0 };
      gsap.to(obj, {
        val: value,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          if (numRef.current) {
            numRef.current.textContent = Math.round(obj.val) + suffix;
          }
        },
      });
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-4 text-center transition-all hover:border-neutral-700"
    >
      <div
        className="absolute inset-0 opacity-0 blur-2xl transition-opacity group-hover:opacity-20"
        style={{ background: color }}
      />
      <div className="relative z-10">
        <p className="text-3xl font-bold" style={{ color }}>
          <span ref={numRef}>0{suffix}</span>
        </p>
        <p className="mt-1 text-xs text-neutral-500">{label}</p>
      </div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Bento grid items stagger with scale
      const bentoItems = sectionRef.current.querySelectorAll(".bento-grid-item");
      gsap.set(bentoItems, { opacity: 0, y: 40, scale: 0.95 });
      gsap.to(bentoItems, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current.querySelector(".bento-grid-container"),
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      // Bio card entrance
      const bioCard = sectionRef.current.querySelector(".bio-card");
      if (bioCard) {
        gsap.set(bioCard, { opacity: 0, y: 60, rotateX: 8 });
        gsap.to(bioCard, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bioCard,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="about" className="relative w-full py-20">
      <TracingBeam className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-12 text-center scroll-fade-up">
            <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
              What I Do
            </p>
            <h2 className="text-reveal mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              About Me
            </h2>
          </div>

          {/* Bio card with glow */}
          <div className="bio-card relative mx-auto mb-12 max-w-3xl">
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
                    <h3 className="text-xl font-bold text-white">Salim Reza Joy</h3>
                    <p className="text-sm text-blue-400">
                      Senior Software Engineer &amp; Instructor
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-neutral-400 leading-relaxed">
                  A results-driven Senior Software Engineer with{" "}
                  <span className="text-white">10+ years</span> of experience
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

          {/* Stats with counter animation */}
          <div className="mx-auto mb-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <StatCounter
                key={index}
                value={stat.value}
                suffix={stat.suffix}
                color={stat.color}
                label={stat.label}
              />
            ))}
          </div>

          {/* Skills bento grid */}
          <div className="bento-grid-container scroll-fade-up">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-500/20">
                <IconTrophy className="h-4 w-4 text-yellow-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Core Expertise</h3>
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
