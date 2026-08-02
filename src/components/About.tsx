
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-primary-light font-bold uppercase tracking-[0.2em] text-[10px] mb-4">
            Who We Are
          </p>
          <h2 className="text-primary text-4xl md:text-5xl font-headline font-semibold leading-tight mb-8">
            Consulting With Purpose, Built for NC State
          </h2>
          <div className="space-y-6 text-foreground/80 leading-relaxed text-lg font-light">
            <p>
              1911 Consulting is NC State&apos;s first student-run organization dedicated exclusively to internal faculty consulting. We bring together driven students from all majors to tackle real challenges facing university departments.
            </p>
            <p>
              We are the first student-run organization that provides pro-bono consulting services exclusively to our university, proving that students can drive meaningful institutional excellence from within. Our mission is to bridge the gap between student ambition and faculty research needs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 h-[500px]">
          <div className="relative col-span-1 row-span-2 overflow-hidden bg-secondary">
            <Image 
              src="/1911a.jpg" 
              alt="Consultants collaborating" 
              fill 
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700" 
            />
          </div>
          <div className="relative overflow-hidden bg-secondary">
             <Image 
              src="/1911b.jpg" 
              alt="University library setting" 
              fill 
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="relative overflow-hidden bg-secondary">
             <Image 
              src="/1911c.jpg" 
              alt="Strategic planning session" 
              fill 
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
