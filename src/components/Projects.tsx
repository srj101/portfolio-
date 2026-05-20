"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TracingBeam } from "@/components/ui/tracing-beam";
import {
  IconBrandNextjs,
  IconBrandReact,
  IconBrandPython,
  IconBrandTypescript,
  IconBrandDocker,
  IconBrandMongodb,
  IconBrain,
  IconChartBar,
  IconDeviceMobile,
  IconWorld,
  IconCode,
  IconServer,
  IconExternalLink,
} from "@tabler/icons-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Quran Web Application",
    description:
      "A modern, responsive Quran web application with dynamic API integration, real-time verse tracking, and audio playback.",
    link: "https://quran-wise.vercel.app",
    icon: <IconBrandNextjs className="h-6 w-6" />,
    color: "#3b82f6",
    tags: ["Next.js", "API", "Audio"],
  },
  {
    title: "SRTravels",
    description:
      "A modern travel & tourism website designed for travel agencies and tour operators. Tour booking and adventure tourism support.",
    link: "https://sr-travels.vercel.app",
    icon: <IconBrandReact className="h-6 w-6" />,
    color: "#06b6d4",
    tags: ["React", "Tourism", "Booking"],
  },
  {
    title: "SR Academy LMS",
    description:
      "A feature-rich Learning Management System built to revolutionize online education. Course management and user authentication.",
    link: "https://lms-website-seven.vercel.app/",
    icon: <IconBrandMongodb className="h-6 w-6" />,
    color: "#22c55e",
    tags: ["LMS", "Education", "Auth"],
  },
  {
    title: "JoyNFT Marketplace",
    description:
      "NFT marketplace for crypto collectibles and digital art transactions. NFT buying/selling with crypto payment integration.",
    link: "https://joy-nft.vercel.app/",
    icon: <IconBrain className="h-6 w-6" />,
    color: "#a855f7",
    tags: ["NFT", "Web3", "Crypto"],
  },
  {
    title: "Company Dashboard",
    description:
      "Web-based dashboard application with role-based authentication. Admin and client dashboards with sales and operations management.",
    link: "https://company-dashboard-multi-auth.vercel.app/",
    icon: <IconChartBar className="h-6 w-6" />,
    color: "#f59e0b",
    tags: ["Dashboard", "Auth", "Analytics"],
  },
  {
    title: "Transport System Dashboard",
    description:
      "Advanced transport management system with real-time GPS tracking, ticket booking, GeoFence, and live bus tracking.",
    link: "http://smart-transport.vercel.app",
    icon: <IconServer className="h-6 w-6" />,
    color: "#ec4899",
    tags: ["GPS", "Real-time", "Transport"],
  },
  {
    title: "Smart Wallet",
    description:
      "Digital wallet built with React Native. Secure transactions, user authentication, Stripe payment integration, and transaction history.",
    link: "https://shorturl.at/wnE0r",
    icon: <IconDeviceMobile className="h-6 w-6" />,
    color: "#f97316",
    tags: ["Mobile", "Payments", "Stripe"],
  },
  {
    title: "Amazon Clone",
    description:
      "Full-fledged e-commerce website with Stripe payments, Google authentication, and complete e-commerce functionality.",
    link: "https://6160131031c5f500e9fa92c6--srjoyamazonclone.netlify.app/",
    icon: <IconBrandReact className="h-6 w-6" />,
    color: "#14b8a6",
    tags: ["E-commerce", "Stripe", "Auth"],
  },
  {
    title: "IoT Smart Dustbin System",
    description:
      "IoT-enabled smart line-following dustbin using ESP32 and AWS IoT. Real-time automation, monitoring, and sensor integration.",
    link: "#",
    icon: <IconCode className="h-6 w-6" />,
    color: "#ef4444",
    tags: ["IoT", "ESP32", "AWS"],
  },
  {
    title: "Casabella Windows Website",
    description:
      "Responsive website for a Canadian windows and doors company. Enhanced aesthetics and functionality with custom CSS.",
    link: "https://casabellawindows.ca",
    icon: <IconWorld className="h-6 w-6" />,
    color: "#8b5cf6",
    tags: ["WordPress", "Business", "SEO"],
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Animate each project card
      const cards = section.querySelectorAll(".project-card");
      cards.forEach((card, index) => {
        const isEven = index % 2 === 0;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 60,
            x: isEven ? -40 : 40,
            scale: 0.95,
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );

        // Tag animations
        const tags = card.querySelectorAll(".project-tag");
        gsap.fromTo(
          tags,
          { opacity: 0, scale: 0.8, y: 10 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: card,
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
    <section id="projects" ref={sectionRef} className="relative w-full py-20">
      <TracingBeam className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center scroll-fade-up">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-500/10 px-4 py-1.5">
              <IconCode className="h-4 w-4 text-purple-400" />
              <span className="text-xs font-medium text-purple-400">
                Portfolio
              </span>
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Featured Projects
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
              A selection of projects I&apos;ve built — from full-stack web apps to
              IoT systems and e-commerce platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.link}
                target={project.link !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="project-card group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950/80 p-6 backdrop-blur-sm transition-all duration-500 hover:border-neutral-700 hover:-translate-y-2 hover:shadow-2xl"
                style={{
                  boxShadow: `0 0 0 0 ${project.color}00`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 20px 60px ${project.color}15`;
                  e.currentTarget.style.borderColor = `${project.color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 0 0 ${project.color}00`;
                  e.currentTarget.style.borderColor = "";
                }}
              >
                {/* Background gradient */}
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${project.color}10, transparent 60%)`,
                  }}
                />

                {/* Top accent line */}
                <div
                  className="absolute left-0 top-0 h-1 w-0 transition-all duration-500 group-hover:w-full"
                  style={{ background: project.color }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{
                      background: `${project.color}15`,
                      color: project.color,
                    }}
                  >
                    {project.icon}
                  </div>

                  {/* Title */}
                  <h3 className="mb-2 text-lg font-bold text-white transition-colors group-hover:text-white/90">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-4 text-sm leading-relaxed text-neutral-400">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="project-tag rounded-full px-2.5 py-0.5 text-xs font-medium"
                        style={{
                          background: `${project.color}15`,
                          color: project.color,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  {project.link !== "#" && (
                    <div className="flex items-center gap-1 text-xs text-neutral-500 transition-colors group-hover:text-blue-400">
                      <IconExternalLink className="h-3 w-3" />
                      <span>View Project</span>
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </TracingBeam>
    </section>
  );
}
