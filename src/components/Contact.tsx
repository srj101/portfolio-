"use client";

import React, { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Meteors } from "@/components/ui/meteors";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconPhone,
  IconSend,
} from "@tabler/icons-react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const sectionRef = useRef<HTMLElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:salimreza6835@gmail.com?subject=${subject}&body=${body}`;

    // Reset form after a short delay
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
    }, 500);
  };

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Form fields stagger in
      const formFields = sectionRef.current.querySelectorAll(".form-field");
      gsap.set(formFields, { opacity: 0, y: 20, x: 20 });
      gsap.to(formFields, {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      // Contact links slide in from left
      const contactLinks = sectionRef.current.querySelectorAll(".contact-link");
      gsap.set(contactLinks, { opacity: 0, x: -40 });
      gsap.to(contactLinks, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="contact" className="relative w-full py-20">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center scroll-fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-blue-400 sm:text-sm">
            Let&apos;s Connect
          </p>
          <h2 className="text-reveal mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Get in Touch
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-400">
            Have a project in mind or want to collaborate? I&apos;d love to hear
            from you.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Contact Info */}
            <div className="space-y-6">
              <a
                href="mailto:salimreza6835@gmail.com"
                className="contact-link flex items-center gap-4 rounded-xl border border-neutral-800 bg-neutral-950 p-4 transition-all hover:border-blue-500/50 hover:-translate-y-0.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10">
                  <IconMail className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-300">Email</p>
                  <p className="text-neutral-400">salimreza6835@gmail.com</p>
                </div>
              </a>

              <a
                href="https://wa.me/8801616346835"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link flex items-center gap-4 rounded-xl border border-neutral-800 bg-neutral-950 p-4 transition-all hover:border-green-500/50 hover:-translate-y-0.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10">
                  <IconPhone className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-300">
                    WhatsApp
                  </p>
                  <p className="text-neutral-400">+880 1616346835</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/srj101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link magnetic flex h-12 w-12 items-center justify-center rounded-full border border-neutral-800 bg-neutral-950 text-neutral-400 transition-colors hover:border-blue-500/50 hover:text-white"
                  data-magnetic-strength="0.4"
                >
                  <IconBrandGithub className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sr-joy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link magnetic flex h-12 w-12 items-center justify-center rounded-full border border-neutral-800 bg-neutral-950 text-neutral-400 transition-colors hover:border-blue-500/50 hover:text-white"
                  data-magnetic-strength="0.4"
                >
                  <IconBrandLinkedin className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-6 scroll-fade-right">
              <Meteors number={15} />

              <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
                <div className="form-field">
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-neutral-300"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-white placeholder-neutral-500 transition-all focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                  />
                </div>
                <div className="form-field">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-neutral-300"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-white placeholder-neutral-500 transition-all focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                  />
                </div>
                <div className="form-field">
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-neutral-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project..."
                    required
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-white placeholder-neutral-500 transition-all focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                  />
                </div>

                <div className="form-field">
                  <button
                    type="submit"
                    className="magnetic inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-blue-500/50 hover:scale-[1.02]"
                    data-magnetic-strength="0.15"
                  >
                    <IconSend className="h-4 w-4" />
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <BackgroundBeams className="absolute inset-0" />
    </section>
  );
}
