
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getFirestore } from '@/firebase';

const quizQuestions = [
  {
    id: 1,
    question: "What's your primary goal for joining 1911?",
    options: [
      { id: 'A', text: "I want to work directly on consulting projects and solve real problems for NC State departments.", path: 'consultant' },
      { id: 'B', text: "I want to build my resume, attend workshops, network, and grow professionally.", path: 'associate' }
    ]
  },
  {
    id: 2,
    question: "How much time can you commit per week?",
    options: [
      { id: 'A', text: "5–10+ hours — I'm ready to put in the work.", path: 'consultant' },
      { id: 'B', text: "2–5 hours — I want to stay engaged but keep it flexible.", path: 'associate' }
    ]
  },
  {
    id: 3,
    question: "What sounds more like you?",
    options: [
      { id: 'A', text: "I love digging into a problem, building decks, and presenting recommendations.", path: 'consultant' },
      { id: 'B', text: "I love networking events, career panels, skill workshops, and meeting new people.", path: 'associate' }
    ]
  }
];

export default function ApplyPage() {
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [isWindowOpen, setIsWindowOpen] = useState(false);
  const [notifyForm, setNotifyForm] = useState({
    fullName: '',
    year: '',
    email: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const month = new Date().getMonth();
    setIsWindowOpen(month === 0 || month === 7);
  }, []);

  const handleAnswer = (path: string) => {
    const newAnswers = [...answers, path];
    setAnswers(newAnswers);
    if (step < quizQuestions.length - 1) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  };

  const getResult = () => {
    const consultantCount = answers.filter(a => a === 'consultant').length;
    const associateCount = answers.filter(a => a === 'associate').length;
    if (consultantCount > associateCount) return 'consultant';
    if (associateCount > consultantCount) return 'associate';
    return 'mixed';
  };

  const handleNotifyMe = async () => {
    if (!notifyForm.email || !notifyForm.fullName || !notifyForm.year) {
      toast({ variant: "destructive", title: "Missing Fields", description: "Please complete all fields to join the waitlist." });
      return;
    }
    setSubmitting(true);
    try {
      const db = getFirestore();
      await addDoc(collection(db, 'interest_notifications'), {
        fullName: notifyForm.fullName,
        year: notifyForm.year,
        email: notifyForm.email,
        track: getResult(),
        submittedAt: serverTimestamp()
      });
      setSubmitted(true);
      toast({ title: "Waitlist joined", description: "We'll reach out when the next cycle begins!" });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Could not save your request. Try again later." });
    } finally {
      setSubmitting(false);
    }
  };

  const result = getResult();

  const renderAction = (track: string, isDark: boolean = false) => {
    if (isWindowOpen) {
      return (
        <Button 
          asChild 
          size="lg" 
          className={isDark ? "bg-accent text-white hover:bg-accent/90 rounded-none uppercase text-xs font-bold tracking-widest px-10" : "bg-primary text-white hover:bg-primary-mid rounded-none uppercase text-xs font-bold tracking-widest px-10"}
        >
          <Link href={`/apply/${track === 'mixed' ? 'consultant' : track}`}>Apply Now</Link>
        </Button>
      );
    }

    if (submitted) {
      return (
        <div className={`flex flex-col items-center gap-4 p-8 border ${isDark ? 'bg-white/10 border-white/20' : 'bg-green-50 border-green-200'} animate-in fade-in duration-500`}>
          <CheckCircle2 className={isDark ? "w-8 h-8 text-accent" : "w-8 h-8 text-green-600"} />
          <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-green-800'}`}>Success! You&apos;re on the list.</p>
        </div>
      );
    }

    return (
      <div className="space-y-6 max-w-md mx-auto">
        <div className={`p-8 border space-y-4 text-left shadow-xl ${isDark ? 'bg-white/10 border-white/20' : 'bg-white border-border'}`}>
          <p className={`text-xs font-light leading-relaxed mb-4 ${isDark ? 'text-white/80' : 'text-foreground/80'}`}>
            Recruitment is currently paused. Submit your details to be notified exactly when the {track === 'mixed' ? 'recruitment cycle' : track + ' track'} opens. (Next Cycle: August & January)
          </p>
          <div className="space-y-3">
            <Input 
              placeholder="Full Name" 
              className="rounded-none bg-white text-black border-border h-11" 
              value={notifyForm.fullName}
              onChange={e => setNotifyForm({...notifyForm, fullName: e.target.value})}
            />
            <Select onValueChange={v => setNotifyForm({...notifyForm, year: v})} value={notifyForm.year}>
              <SelectTrigger className="rounded-none bg-white text-black border-border h-11">
                <SelectValue placeholder="Year in School" />
              </SelectTrigger>
              <SelectContent>
                {["Freshman", "Sophomore", "Junior", "Senior", "Graduate Student"].map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}
              </SelectContent>
            </Select>
            <Input 
              type="email" 
              placeholder="NCSU Email address" 
              className="rounded-none bg-white text-black border-border h-11" 
              value={notifyForm.email}
              onChange={e => setNotifyForm({...notifyForm, email: e.target.value})}
            />
            <Button 
              onClick={handleNotifyMe} 
              disabled={submitting || !notifyForm.email || !notifyForm.fullName || !notifyForm.year}
              className={`w-full h-11 rounded-none uppercase text-[10px] font-bold tracking-widest ${isDark ? 'bg-accent text-white hover:bg-accent/90' : 'bg-primary text-white hover:bg-primary-mid'}`}
            >
              {submitting ? <Loader2 className="animate-spin w-4 h-4" /> : "Notify Me"}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-secondary/50 pt-24 pb-12">
      <div className="container mx-auto px-6 max-w-4xl">
        {!showResult ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center space-y-4">
              <Badge variant="outline" className="text-primary border-primary/20 uppercase tracking-widest text-[10px]">Decision Helper</Badge>
              <h1 className="text-4xl md:text-5xl font-headline font-semibold text-primary">Which path is right for you?</h1>
              <p className="text-foreground/60 max-w-xl mx-auto font-light">Answer 3 quick questions to find your fit in 1911 Consulting.</p>
            </div>

            <Card className="rounded-none border-none shadow-xl overflow-hidden">
              <div className="h-1 bg-accent w-full" style={{ width: `${((step + 1) / quizQuestions.length) * 100}%`, transition: 'width 0.5s ease' }} />
              <CardHeader className="pt-12 pb-8 px-12">
                <CardTitle className="text-2xl font-headline text-primary">Question {step + 1} of 3</CardTitle>
                <CardDescription className="text-lg text-foreground/80 pt-2">{quizQuestions[step].question}</CardDescription>
              </CardHeader>
              <CardContent className="px-12 pb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                {quizQuestions[step].options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleAnswer(option.path)}
                    className="p-8 border border-border text-left hover:border-primary hover:bg-primary/5 transition-all group relative overflow-hidden"
                  >
                    <span className="block text-accent font-bold mb-4">Option {option.id}</span>
                    <p className="text-foreground/70 leading-relaxed">{option.text}</p>
                    <ArrowRight className="absolute bottom-6 right-6 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-headline text-primary mb-12">Your Result</h2>
              {result === 'consultant' && (
                <div className="space-y-8">
                  <div className="bg-primary p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
                    <div className="relative z-10">
                      <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-8" />
                      <h3 className="text-4xl md:text-5xl font-headline mb-6">You&apos;re a Consultant</h3>
                      <p className="text-white/70 max-w-md mx-auto mb-12 text-lg font-light leading-relaxed">
                        You sound ready to tackle real departmental challenges and deliver professional-grade solutions.
                      </p>
                      {renderAction('consultant', true)}
                    </div>
                  </div>
                </div>
              )}
              {result === 'associate' && (
                <div className="space-y-8">
                   <div className="bg-white p-12 md:p-20 border border-border shadow-2xl">
                    <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-8" />
                    <h3 className="text-4xl md:text-5xl font-headline text-primary mb-6">You&apos;re an Associate</h3>
                    <p className="text-foreground/60 max-w-md mx-auto mb-12 text-lg font-light leading-relaxed">
                      You sound like a great fit for our professional development track — workshops, networking, and growth.
                    </p>
                    {renderAction('associate', false)}
                  </div>
                </div>
              )}
              {result === 'mixed' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-primary p-12 text-white shadow-xl flex flex-col justify-between">
                    <div>
                      <h3 className="text-3xl font-headline mb-4">Consultant Track</h3>
                      <p className="text-white/60 mb-12 text-sm font-light">Best for active project involvement and client-facing work.</p>
                    </div>
                    {isWindowOpen ? (
                       <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 rounded-none uppercase text-xs font-bold tracking-widest">
                        <Link href="/apply/consultant">Apply Now</Link>
                      </Button>
                    ) : (
                      <p className="text-white/30 text-[10px] uppercase font-bold tracking-[0.2em] border-t border-white/10 pt-6">Opening August & January</p>
                    )}
                  </div>
                  <div className="bg-white p-12 border border-border shadow-xl flex flex-col justify-between">
                    <div>
                      <h3 className="text-3xl font-headline text-primary mb-4">Associate Track</h3>
                      <p className="text-foreground/50 mb-12 text-sm font-light">Best for skill-building, networking, and career prep.</p>
                    </div>
                    {isWindowOpen ? (
                       <Button asChild size="lg" className="w-full bg-primary hover:bg-primary-mid rounded-none uppercase text-xs font-bold tracking-widest">
                        <Link href="/apply/associate">Apply Now</Link>
                      </Button>
                    ) : (
                      <p className="text-primary/30 text-[10px] uppercase font-bold tracking-[0.2em] border-t border-border pt-6">Opening August & January</p>
                    )}
                  </div>
                </div>
              )}
              {!isWindowOpen && result === 'mixed' && (
                <div className="mt-12 pt-12 border-t border-border">
                  <h4 className="text-xl font-headline text-primary mb-8">Get Notified</h4>
                  {renderAction('mixed', false)}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
