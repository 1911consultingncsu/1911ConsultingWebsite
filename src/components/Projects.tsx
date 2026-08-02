import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "High-Impact Experiences",
    pm: "FALLON",
    description: "Develop a data-driven strategy to increase student awareness and participation in High-Impact Experiences across Poole College.",
    num: "01"
  },
  {
    title: "Business Sustainability Collaborative",
    pm: "DIVYA",
    description: "Launch a comprehensive marketing plan to boost student engagement in PACKImpact and its sustainability mentorship initiatives.",
    num: "02"
  },
  {
    title: "Transfer & First-Year Integration",
    pm: "CONOR",
    description: "Improve integration for transfer and first-year students by redesigning departmental support and communication channels.",
    num: "03"
  },
  {
    title: "Internal Operations Governance",
    pm: "KUNAL",
    description: "Build robust internal systems for project intake and organizational accountability to ensure long-term chapter sustainability.",
    num: "04"
  }
];

export default function Projects() {
  return (
    <section id="work" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16">
          <p className="text-primary-light font-bold uppercase tracking-[0.2em] text-[10px] mb-4">
            Our Work
          </p>
          <h2 className="text-primary text-4xl md:text-5xl font-headline font-semibold mb-6">
            1911 Client History
          </h2>
          <p className="text-foreground/60 text-lg font-light">
            Each semester, our teams tackle high-impact engagements across the university. Here are some of our past partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-border items-stretch">
          {projects.map((p, i) => (
            <div
              key={i}
              className={`p-10 md:p-12 flex flex-col transition-all group ${i % 2 === 0 ? 'bg-primary text-white border-r border-white/5' : 'bg-secondary text-primary border-r border-border'
                } last:border-r-0`}
            >
              {/* Top section: Number and Title */}
              <div className="mb-12">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] block opacity-40 mb-8">
                  {p.num}
                </span>
                <h3 className="text-2xl md:text-3xl font-headline font-medium leading-tight group-hover:text-accent transition-colors duration-300 min-h-[90px] flex items-center">
                  {p.title}
                </h3>
              </div>

              {/* Bottom section: PM and Description pinned to the bottom */}
              <div className="mt-auto pt-8 border-t border-current/10">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 opacity-40">
                  PM: {p.pm}
                </div>
                <p className={`text-[15px] font-light leading-relaxed min-h-[100px] ${i % 2 === 0 ? 'text-white/70' : 'text-primary/70'}`}>
                  {p.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
