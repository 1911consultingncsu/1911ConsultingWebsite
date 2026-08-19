import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, Clock } from "lucide-react";

export default function Apply() {
  const consultantFormUrl = "https://forms.gle/9qQV4Sbu7UHSYqSC8";
  const analystFormUrl = "https://forms.gle/JNin1pdm6QMpc4zP9";

  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Header />

      <div className="flex-1 container mx-auto px-6 md:px-12 py-20">
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <p className="text-primary-light font-bold uppercase tracking-[0.2em] text-[10px] mb-4">
            Join Our Team
          </p>
          <h1 className="text-4xl md:text-5xl font-headline font-semibold text-primary mb-6">
            Apply to 1911 Consulting
          </h1>
          <div className="inline-flex items-center gap-2 bg-primary/5 text-primary border border-primary/10 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-sm">
            <Clock className="w-4 h-4 text-primary" />
            Applications are open until <span className="underline decoration-accent underline-offset-4 font-bold">August 30th (8/30)</span>
          </div>
        </div>

        <div className="space-y-12 max-w-4xl mx-auto">
          {/* Consultant Program Section */}
          <section className="bg-neutral-50 p-8 md:p-12 border border-neutral-200/80 shadow-sm rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-headline font-semibold text-primary">Consultant Program</h2>
              </div>
              <p className="text-base text-foreground/80 leading-relaxed font-light mb-4">
                We are seeking driven students with a passion for problem-solving, strategic thinking, and making a tangible impact at NC State. As a consultant, you will work directly with university faculty to tackle their most pressing challenges.
              </p>
              <div className="text-xs font-semibold text-primary/70 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Application Deadline: 8/30
              </div>
            </div>
            <div className="flex-shrink-0">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white rounded-none px-8 py-6 text-sm font-bold uppercase tracking-wider transition-all shadow-md group w-full md:w-auto"
              >
                <a href={consultantFormUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3">
                  Apply for Consultant Program
                  <ExternalLink className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
          </section>

          {/* Analyst Development Program Section */}
          <section className="bg-neutral-50 p-8 md:p-12 border border-neutral-200/80 shadow-sm rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-3xl font-headline font-semibold text-primary">Analyst Development Program</h2>
              </div>
              <p className="text-base text-foreground/80 leading-relaxed font-light mb-4">
                Selective professional development and networking series along with extensive mentorship to prepare you for the future of navigating the competitive job market and landing a prestigious or selective internship along with a strong full-time job. Open to highly-motivated underclassmen - if you're looking to create a strong application, please reach out to one of our board members who can help you.
              </p>
              <div className="text-xs font-semibold text-primary/70 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Application Deadline: 8/30
              </div>
            </div>
            <div className="flex-shrink-0">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white rounded-none px-8 py-6 text-sm font-bold uppercase tracking-wider transition-all shadow-md group w-full md:w-auto"
              >
                <a href={analystFormUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3">
                  Apply for Analyst Program
                  <ExternalLink className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
