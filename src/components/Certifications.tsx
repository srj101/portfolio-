"use client";

import React from "react";
import {
  IconCertificate,
  IconExternalLink,
} from "@tabler/icons-react";

const certifications = [
  {
    title: "AWS Technical Essentials Course",
    year: "2022",
    link: "https://shorturl.at/KWMKn",
    color: "#ff9900",
  },
  {
    title: "Mobile Development in IoT Course",
    year: "2022",
    link: "https://shorturl.at/2IpqD",
    color: "#0ea5e9",
  },
  {
    title: "Common Etiquette of Life: A 30-Minute Lesson",
    year: "2022",
    link: "https://drive.google.com/drive/folders/1-3UuNYi1bYk13KeE9JCXWls3EInzJDVm?usp=sharing",
    color: "#10b981",
  },
  {
    title: "Positivity: How to Build a Positive Mentality",
    year: "2022",
    link: null,
    color: "#f59e0b",
  },
  {
    title: "Coursera: Full-Stack Web Development with React Specialization",
    year: "2020",
    link: null,
    color: "#0056d2",
  },
  {
    title: "Udemy: Complete React Developer (with Redux, Hooks, GraphQL)",
    year: null,
    link: null,
    color: "#a435f0",
  },
  {
    title: "Motion Design School: MAD VFX in After Effects",
    year: null,
    link: null,
    color: "#ec4899",
  },
  {
    title: "Udemy: ChatGPT Complete Guide - Learn Midjourney, ChatGPT 4 & More",
    year: null,
    link: null,
    color: "#10a37f",
  },
  {
    title: "WordPress Theme Development - RR Foundation Bangladesh",
    year: null,
    link: null,
    color: "#21759b",
  },
  {
    title: "Udemy: JavaScript Algorithms and Data Structures Masterclass",
    year: null,
    link: null,
    color: "#f7df1e",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative w-full py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center scroll-fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
            Credentials
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Certifications
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            Professional certifications and completed courses.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 scroll-stagger">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-5 transition-all hover:border-neutral-700"
            >
              <div
                className="absolute left-0 top-0 h-full w-1 transition-all group-hover:w-2"
                style={{ background: cert.color }}
              />

              <div className="flex items-start gap-4 pl-3">
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg"
                  style={{ background: `${cert.color}20` }}
                >
                  <IconCertificate
                    className="h-5 w-5"
                    style={{ color: cert.color }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white leading-tight">
                    {cert.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-3">
                    {cert.year && (
                      <span
                        className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                        style={{
                          background: `${cert.color}20`,
                          color: cert.color,
                        }}
                      >
                        {cert.year}
                      </span>
                    )}
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-blue-400 transition-colors hover:text-blue-300"
                      >
                        <IconExternalLink className="h-3 w-3" />
                        View
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
