import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export default function InterestFormPage() {
  const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdO7HRAPytVf4hRDGD8w22n8FjVyql1gohWeTDC6YLEgL4pTQ/viewform";
  const embedUrl = `${formUrl}?embedded=true`;

  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Header />
      
      <div className="flex-1 container mx-auto px-6 md:px-12 py-16">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <p className="text-primary-light font-bold uppercase tracking-[0.2em] text-[10px] mb-4">
            Get Involved
          </p>
          <h1 className="text-4xl md:text-5xl font-headline font-semibold text-primary mb-4">
            1911 Consulting Interest Form
          </h1>
          <p className="text-base text-foreground/70 font-light max-w-xl mx-auto mb-6">
            Express your interest in joining 1911 Consulting for upcoming semesters. Fill out the form below or open it in a new window.
          </p>
          <Button 
            asChild 
            variant="outline"
            size="sm"
            className="rounded-none border-primary/20 text-primary hover:bg-primary hover:text-white transition-all text-xs font-bold uppercase tracking-wider"
          >
            <a href={formUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
              Open Form in New Window
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </Button>
        </div>
        
        <div className="max-w-4xl mx-auto bg-neutral-50/50 border border-neutral-200 rounded-lg p-2 md:p-6 shadow-sm">
          <iframe 
            src={embedUrl}
            className="w-full min-h-[900px] border-0 rounded"
            title="1911 Consulting Interest Form"
          >
            Loading interest form…
          </iframe>
        </div>
      </div>

      <Footer />
    </main>
  );
}
