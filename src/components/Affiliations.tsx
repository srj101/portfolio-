"use client";

import React from "react";
import { TracingBeam } from "@/components/ui/tracing-beam";
import {
  IconHeart,
  IconBrain,
  IconCpu,
  IconBrandOpenSource,
} from "@tabler/icons-react";

const affiliations = [
  {
    icon: <IconHeart className="h-6 w-6 text-pink-400" />,
    title: "Nobopushpo Sports & Social Welfare Organization",
    role: "Member",
    period: "Since 2019",
    description:
      "Active member contributing to sports and social welfare initiatives in the community.",
    color: "#ec4899",
  },
  {
    icon: <IconBrain className="h-6 w-6 text-purple-400" />,
    title: "DIU HIRL Lab",
    role: "Member",
    period: "Health & Informatics Research",
    description:
      "Contributing to impactful studies in health informatics and research at Daffodil International University.",
    color: "#a855f7",
  },
  {
    icon: <IconCpu className="h-6 w-6 text-cyan-400" />,
    title: "DIU IoT Club",
    role: "Organizer",
    period: "2023",
    description:
      "Driving IoT education and outreach, organizing workshops, hackathons, and tech events.",
    color: "#06b6d4",
  },
  {
    icon: <IconBrandOpenSource className="h-6 w-6 text-green-400" />,
    title: "GitHub Open Source",
    role: "Contributor",
    period: "Ongoing",
    description:
      "Contributing to open source projects, enhancing global developer resources and tools.",
    color: "#22c55e",
  },
];

export default function Affiliations() {
  return (
    <section id="affiliations" className="relative w-full py-20">
      <TracingBeam className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center scroll-fade-up">
            <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
              Community
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Affiliations
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
              Organizations and communities I&apos;m part of.
            </p>
          </div>

          <div className="mx-auto max-w-3xl space-y-6 scroll-stagger">
            {affiliations.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-6 transition-all hover:border-neutral-700"
              >
                <div
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-20"
                  style={{ background: item.color }}
                />

                <div className="relative z-10 flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl"
                    style={{ background: `${item.color}15` }}
                  >
                    {item.icon}
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                          style={{
                            background: `${item.color}20`,
                            color: item.color,
                          }}
                        >
                          {item.role}
                        </span>
                        <span className="text-xs text-neutral-500">
                          {item.period}
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </TracingBeam>
    </section>
  );
}
