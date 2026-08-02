
"use client";

import React, { useState } from "react";
import { facultyProjectAssistant, FacultyProjectAssistantOutput } from "@/ai/flows/faculty-project-assistant";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, BookOpen, Clock, Layers, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function FacultyAI() {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FacultyProjectAssistantOutput | null>(null);

  const handleGenerate = async () => {
    if (!description.trim()) return;
    setLoading(true);
    try {
      const output = await facultyProjectAssistant({ problemDescription: description });
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-primary-mid relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-accent" />
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <Badge className="bg-accent text-primary uppercase tracking-widest text-[10px] rounded-none px-3 py-1 mb-6">
              Faculty Hub
            </Badge>
            <h2 className="text-white text-4xl md:text-5xl font-headline font-semibold mb-6">
              AI-Powered Project Architect
            </h2>
            <p className="text-white/60 text-lg font-light mb-10 leading-relaxed max-w-lg">
              Have a research challenge or departmental bottleneck? Use our AI assistant to instantly transform your problem into a structured student consulting proposal.
            </p>
            
            <div className="space-y-4 max-w-lg">
              <Textarea 
                placeholder="Describe your research problem, departmental challenge, or project vision..." 
                className="bg-white/5 border-white/20 text-white placeholder:text-white/30 h-40 focus:border-accent resize-none rounded-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <Button 
                onClick={handleGenerate} 
                disabled={loading || !description}
                className="w-full bg-accent text-primary hover:bg-accent/90 py-6 rounded-none uppercase text-xs font-bold tracking-widest"
              >
                {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Design Project Idea
              </Button>
            </div>
          </div>

          <div className="min-h-[400px]">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center text-white/40 animate-pulse">
                <Sparkles className="h-12 w-12 mb-4 opacity-20" />
                <p className="font-headline italic">Architecting project frameworks...</p>
              </div>
            ) : result ? (
              <div className="space-y-8">
                {result.projectIdeas.map((idea, i) => (
                  <Card key={i} className="bg-white rounded-none border-none shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <CardHeader className="bg-secondary/30 border-b border-border">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-accent uppercase tracking-widest">Proposal 0{i+1}</span>
                        <Badge variant="outline" className="text-primary border-primary/20 text-[10px]">{idea.estimatedDuration}</Badge>
                      </div>
                      <CardTitle className="text-primary text-2xl font-headline">{idea.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 space-y-6">
                      <p className="text-foreground/70 leading-relaxed font-light">{idea.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest mb-3">
                            <Layers className="h-3 w-3" /> Methodologies
                          </h4>
                          <ul className="space-y-2">
                            {idea.suggestedMethodologies.map((m, j) => (
                              <li key={j} className="text-xs text-foreground/60 flex items-start gap-2">
                                <span className="text-accent mt-0.5">•</span> {m}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest mb-3">
                            <CheckCircle2 className="h-3 w-3" /> Deliverables
                          </h4>
                          <ul className="space-y-2">
                            {idea.potentialDeliverables.map((d, j) => (
                              <li key={j} className="text-xs text-foreground/60 flex items-start gap-2">
                                <span className="text-accent mt-0.5">•</span> {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-white/20 border-2 border-dashed border-white/10 p-12 text-center">
                <BookOpen className="h-16 w-16 mb-4 opacity-20" />
                <p className="text-xl font-headline italic">Enter your challenge on the left to begin <br /> drafting institutional solutions.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
