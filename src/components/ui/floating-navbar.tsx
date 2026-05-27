"use client";
import React, { useCallback } from "react";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
      if (!link.startsWith("#")) return;
      e.preventDefault();
      const target = document.querySelector(link);
      if (!target) return;

      gsap.to(window, {
        scrollTo: { y: target, offsetY: 80 },
        duration: 1,
        ease: "power3.inOut",
      });
    },
    []
  );

  return (
    <div
      className={cn(
        "flex max-w-fit fixed top-4 inset-x-0 mx-auto z-[5000] items-center justify-center",
        className
      )}
    >
      <div className="flex items-center justify-center gap-1 rounded-full border border-white/10 bg-black/70 px-2 py-1.5 shadow-lg shadow-black/20 backdrop-blur-xl">
        {navItems.map((navItem, idx: number) => (
          <a
            key={`link-${idx}`}
            href={navItem.link}
            onClick={(e) => handleClick(e, navItem.link)}
            className="relative flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <span className="block sm:hidden">{navItem.icon}</span>
            <span className="hidden sm:block">{navItem.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
};
