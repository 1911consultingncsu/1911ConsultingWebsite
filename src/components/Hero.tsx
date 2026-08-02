
"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const stats = [
  { label: "Consultants", value: 30, suffix: "+" },
  { label: "Associates", value: 10, suffix: "+" },
  { label: "of Its Kind", value: 1, suffix: "st" },
];

export default function Hero() {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const intervals = stats.map((stat, idx) => {
        const increment = Math.ceil(stat.value / 20);
        return setInterval(() => {
          setCounts(prev => {
            const next = [...prev];
            if (next[idx] < stat.value) {
              next[idx] = Math.min(stat.value, next[idx] + increment);
            }
            return next;
          });
        }, 50);
      });

      return () => intervals.forEach(clearInterval);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[85vh] flex items-center bg-primary overflow-hidden group/hero"
    >
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none select-none flex items-center justify-center overflow-hidden">
        <div className="relative w-[60%] h-[60%]">
          <Image
            src="/logo.png"
            alt="1911 Consulting"
            fill
            className="object-contain"
            priority
            fetchPriority="high"
          />
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none select-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="opacity-[0.02]">
          <defs>
            <pattern id="grid-base" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-base)" />
        </svg>

        <div
          className="absolute inset-0 transition-opacity duration-700 opacity-0 group-hover/hero:opacity-100"
          style={{
            maskImage: `radial-gradient(circle 200px at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 80%)`,
            WebkitMaskImage: `radial-gradient(circle 200px at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 80%)`
          }}
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="opacity-[0.15]">
            <defs>
              <pattern id="grid-highlight" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="white" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-highlight)" />
          </svg>
        </div>

        <div
          className="absolute inset-0 transition-opacity duration-1000 opacity-0 group-hover/hero:opacity-100"
          style={{
            background: `radial-gradient(circle 400px at ${mousePos.x}px ${mousePos.y}px, rgba(204, 41, 54, 0.08), transparent 100%)`
          }}
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <div className="max-w-2xl">
          <p className="text-white/50 uppercase tracking-[0.2em] text-[11px] mb-6 animate-fade-in-up [animation-delay:200ms] font-bold">
            NC State University · Raleigh, NC
          </p>
          <h1 className="text-white text-5xl md:text-7xl font-headline font-semibold leading-[1.1] mb-8 animate-fade-in-up [animation-delay:400ms]">
            Where Students Solve <br className="hidden md:block" /> Real Campus <br className="hidden md:block" /> <span className="italic font-normal text-white/70 underline decoration-accent/40">Problems</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed mb-10 max-w-lg animate-fade-in-up [animation-delay:600ms]">
            1911 Consulting is NC State&apos;s first student-run consulting organization partnering exclusively with faculty to deliver real solutions.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up [animation-delay:800ms]">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-secondary rounded-none px-10 py-7 uppercase text-xs font-bold tracking-widest border-none transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] active:scale-95">
              <Link href="/apply">Apply to Join</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent border-white/20 text-white hover:bg-white/10 hover:border-white/40 rounded-none px-10 py-7 uppercase text-xs font-bold tracking-widest transition-all duration-300 hover:scale-105 active:scale-95">
              <Link href="#work">Our Projects</Link>
            </Button>
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-end gap-12">
          <div className="flex flex-col gap-12">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="text-right transition-all duration-500 hover:translate-x-[-10px] cursor-default group/stat"
              >
                <span className="block text-white font-headline text-6xl font-semibold leading-none transition-transform duration-500 group-hover/stat:scale-110 group-hover/stat:text-accent origin-right">
                  {counts[idx]}{stat.suffix}
                </span>
                <span className="block text-white/40 uppercase tracking-widest text-[10px] mt-3 font-bold transition-colors duration-500 group-hover/stat:text-white/60">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
