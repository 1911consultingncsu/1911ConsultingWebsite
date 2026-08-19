"use client";

import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Join() {
  return (
    <section id="join" className="py-24 bg-secondary">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="bg-primary p-12 md:p-20 text-center flex flex-col items-center justify-center shadow-2xl">
          <p className="text-white/40 font-bold uppercase tracking-[0.2em] text-[10px] mb-4">
            Get Involved
          </p>
          <h2 className="text-white text-4xl md:text-5xl font-headline font-semibold mb-8">
            Become Part of 1911
          </h2>
          <p className="text-white/70 text-lg font-light leading-relaxed mb-10 max-w-2xl">
            We recruit driven students from all majors who want to build real experience, grow their network with NC State faculty, and make a measurable impact on campus.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
            <Button 
              asChild 
              size="lg"
              className="rounded-none px-10 py-7 uppercase text-xs font-bold tracking-widest transition-all shadow-xl bg-accent text-white hover:bg-accent/90 group"
            >
              <Link href="/apply" className="flex items-center gap-3">
                Apply Now
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="inline-flex items-center gap-2.5 bg-white/10 border border-white/20 px-5 py-2.5 text-white text-xs uppercase tracking-widest font-bold">
            <Clock className="w-4 h-4 text-accent" /> Applications Open Until 8/30
          </div>
        </div>
      </div>
    </section>
  );
}