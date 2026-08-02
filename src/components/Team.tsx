
"use client";

import Image from "next/image";

const board = [
  { name: "Aman Sunkara", role: "President", img: "/aman.png" },
  { name: "Jeffrey Greene", role: "Managing Director", img: "/jeffery greene.png" },
  { name: "Kunal Toomu", role: "Treasurer", img: "/kunal.png" },
  { name: "Harrison Williams", role: "Growth Strategy Director", img: "/harrison.png" },
  { name: "Fallon Reidy", role: "Consulting Director", img: "/fallon.png" },
  { name: "Jack Welsh", role: "Operations Director", img: "/jack.png" },
];

export default function Team() {
  const renderMember = (member: typeof board[0], i: number) => {
    return (
      <div key={`${member.name}-${i}`} className="flex-shrink-0 w-[280px] md:w-[320px] group relative bg-white/5 overflow-hidden flex flex-col border border-white/5 mx-2">
        <div className="aspect-[4/5] relative grayscale hover:grayscale-0 transition-all duration-500 overflow-hidden">
          <Image 
            src={member.img} 
            alt={member.name} 
            fill 
            className="object-cover"
            data-ai-hint="professional portrait"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        <div className="p-6 bg-primary/40 backdrop-blur-sm border-t border-white/5 relative z-10 flex-grow flex flex-col justify-center">
          <h4 className="text-white font-headline text-lg font-medium">{member.name}</h4>
          <p className="text-white/40 text-[10px] uppercase tracking-widest mt-1 font-bold">{member.role}</p>
        </div>
      </div>
    );
  };

  return (
    <section id="team" className="py-24 bg-primary overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-16">
        <div className="max-w-2xl">
          <p className="text-white/40 font-bold uppercase tracking-[0.2em] text-[10px] mb-4">
            Leadership
          </p>
          <h2 className="text-white text-4xl md:text-5xl font-headline font-semibold mb-6">
            2026 Executive Board
          </h2>
          <p className="text-white/60 text-lg font-light">
            Our board brings together students from across NC State united by a drive to build institutional excellence.
          </p>
        </div>
      </div>

      <div className="relative w-full">
        <div className="flex animate-marquee whitespace-nowrap">
          {board.map((member, i) => renderMember(member, i))}
          {board.map((member, i) => renderMember(member, i + board.length))}
        </div>
        
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />
      </div>

      <style jsx>{`
        .animate-marquee {
          display: flex;
          width: fit-content;
          animation: marquee 40s linear infinite;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
