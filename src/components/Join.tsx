"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Join() {
  return (
    <section id="join" className="py-24 bg-secondary">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden shadow-2xl">
        <div className="bg-primary p-12 md:p-20 flex flex-col justify-center">
          <p className="text-white/40 font-bold uppercase tracking-[0.2em] text-[10px] mb-4">
            Get Involved
          </p>
          <h2 className="text-white text-4xl md:text-5xl font-headline font-semibold mb-8">
            Become Part of 1911
          </h2>
          <p className="text-white/60 text-lg font-light leading-relaxed mb-10">
            We recruit driven students from all majors who want to build real experience, grow their network with NC State faculty, and make a measurable impact on campus.
          </p>
          <div className="flex items-center gap-2 text-white/90 text-sm uppercase tracking-widest font-bold mb-6">
            <Clock className="w-4 h-4" /> Applications opening early fall 2026
          </div>

        </div>

        <div className="bg-white p-12 md:p-20 flex flex-col justify-center border-l border-border">
          <iframe 
            src="https://docs.google.com/forms/d/e/1FAIpQLSdO7HRAPytVf4hRDGD8w22n8FjVyql1gohWeTDC6YLEgL4pTQ/viewform?embedded=true" 
            className="w-full min-h-[500px]" 
            height="800" 
            frameBorder="0" 
            marginHeight={0} 
            marginWidth={0}
          >
            Loading…
          </iframe>
        </div>
      </div>
    </section>
  );
}