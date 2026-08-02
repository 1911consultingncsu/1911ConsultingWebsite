
const pillars = [
  {
    num: "01",
    title: "Faculty Consulting Projects",
    description: "Teams of student consultants work directly with NC State professors and departments to solve real institutional challenges — from strategic planning to data analysis and operational improvement."
  },
  {
    num: "02",
    title: "Professional Development",
    description: "Associates participate in bi-weekly workshops, career panels, resume reviews, mock interviews, and faculty speaker sessions designed to accelerate their professional readiness."
  },
  {
    num: "03",
    title: "Faculty & Alumni Network",
    description: "Members build direct relationships with NC State faculty, department leaders, and alumni — earning mentorship, research opportunities, and career connections unavailable anywhere else on campus."
  }
];

export default function Pillars() {
  return (
    <section id="work" className="py-24 bg-secondary">
      <div className="container mx-auto px-6 md:px-12">
        <p className="text-primary-light font-bold uppercase tracking-[0.2em] text-[10px] mb-4 text-center">
          What We Do
        </p>
        <h2 className="text-primary text-4xl md:text-5xl font-headline font-semibold text-center mb-16">
          Three Pillars of 1911
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {pillars.map((pillar) => (
            <div 
              key={pillar.num} 
              className="group bg-primary p-12 relative overflow-hidden transition-all duration-500 hover:bg-primary-mid min-h-[400px] flex flex-col justify-end"
            >
              <span className="absolute top-8 left-8 text-8xl font-headline font-bold text-white/5 leading-none transition-all group-hover:text-white/10 group-hover:-translate-y-2">
                {pillar.num}
              </span>
              <div className="relative z-10">
                <h3 className="text-white text-2xl font-headline mb-4">
                  {pillar.title}
                </h3>
                <p className="text-white/60 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
