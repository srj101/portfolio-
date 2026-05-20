"use client";

import React from "react";
import { Vortex } from "@/components/ui/vortex";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { FlipWords } from "@/components/ui/flip-words";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconArrowDown,
  IconMail,
} from "@tabler/icons-react";

const words = ["Full Stack Developer", "ML Engineer", "Tech Enthusiast", "UI/UX Designer"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{ maxWidth: "100vw" }}
    >
      <Vortex
        backgroundColor="black"
        rangeY={800}
        particleCount={500}
        baseHue={220}
        className="flex min-h-screen items-center px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
              Senior Software Engineer &amp; Instructor
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-8xl">
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Salim Reza Joy
              </span>
            </h1>

            <div className="mt-6 text-xl font-medium text-neutral-300 sm:text-2xl">
              I&apos;m a&nbsp;
              <FlipWords words={words} className="text-blue-400" />
            </div>

            <div className="mt-6 max-w-2xl">
              <TextGenerateEffect
                words="Crafting digital experiences that bridge imagination and innovation, one line of code at a time."
                className="text-base text-neutral-400 sm:text-lg"
              />
            </div>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/50"
              >
                View Projects
                <IconArrowDown className="h-4 w-4" />
              </a>
              <a
                href="mailto:salimreza6835@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-neutral-500 hover:bg-neutral-900"
              >
                <IconMail className="h-4 w-4" />
                Get in Touch
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="https://github.com/srj101"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
              >
                <IconBrandGithub className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/sr-joy"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
              >
                <IconBrandLinkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </Vortex>
    </section>
  );
}
