
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { Landmark, Upload, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getFirestore, getStorage } from '@/firebase';
import { parseResumeAction, sendSlackNotification } from '@/app/actions/submissions';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export default function ConsultantApplication() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isWindowOpen, setIsWindowOpen] = useState(true); // Default true, checked in useEffect
  const [formData, setFormData] = useState<any>({
    fullName: '', ncsuEmail: '', personalEmail: '', phone: '', year: '', major: '', minor: '', gpa: '', linkedin: '',
    hoursPerWeek: '', availability: {}, priorExperience: false, priorExperienceDesc: '',
    skillsRatings: { analysis: 3, decks: 3, writing: 3, client: 3, project: 3 },
    tools: [],
    answers: { why1911: '', problemSolving: '', contribution: '', other: '' },
    heardFrom: '', acknowledged: false
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  useEffect(() => {
    const month = new Date().getMonth();
    if (month !== 0 && month !== 7) {
      setIsWindowOpen(false);
    }
  }, []);

  const totalSteps = 4;

  const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      setResumeFile(file);
    } else {
      toast({ variant: "destructive", title: "Invalid File", description: "Please upload a PDF file." });
    }
  };

  const handleSubmit = async () => {
    if (!formData.acknowledged || !resumeFile) return;
    setLoading(true);

    try {
      const db = getFirestore();
      const storage = getStorage();
      
      let resumeUrl = '';
      let resumeText = '';

      try {
        const parseData = new FormData();
        parseData.append('resume', resumeFile);
        const parseResult = await parseResumeAction(parseData);
        if (parseResult.text) resumeText = parseResult.text;

        const resumeRef = ref(storage, `resumes/consultant/${Date.now()}_${resumeFile.name}`);
        await uploadBytes(resumeRef, resumeFile);
        resumeUrl = await getDownloadURL(resumeRef);
      } catch (fileErr) {
        console.error("Resume file error:", fileErr);
      }

      const finalData = {
        ...formData,
        resumeUrl,
        resumeText,
        status: 'pending',
        submittedAt: serverTimestamp(),
      };

      addDoc(collection(db, 'consultant_applications'), finalData)
        .catch(async (serverError) => {
          const permissionError = new FirestorePermissionError({
            path: 'consultant_applications',
            operation: 'create',
            requestResourceData: finalData,
          });
          errorEmitter.emit('permission-error', permissionError);
        });

      sendSlackNotification('consultant', finalData);
      setStep(5);
    } catch (error) {
      console.error("Submission error:", error);
      toast({ variant: "destructive", title: "Error", description: "Failed to submit application. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  if (!isWindowOpen) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-secondary/30 px-6">
        <div className="max-w-md w-full bg-white p-12 text-center shadow-2xl border-t-4 border-accent animate-in fade-in zoom-in-95 duration-700">
          <AlertTriangle className="w-16 h-16 text-accent mx-auto mb-6" />
          <h1 className="text-3xl font-headline text-primary mb-4">Applications Closed</h1>
          <p className="text-foreground/60 mb-8 font-light leading-relaxed">
            The Consultant recruitment cycle is currently closed. We accept new members every August and January.
          </p>
          <Button asChild className="w-full bg-primary rounded-none">
            <Link href="/apply">Notify Me When Open</Link>
          </Button>
        </div>
      </main>
    );
  }

  if (step === 5) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-secondary/50 px-6">
        <div className="max-w-md w-full bg-white p-12 text-center shadow-2xl animate-in fade-in zoom-in-95 duration-700">
          <Landmark className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="text-3xl font-headline text-primary mb-4">Application Received</h1>
          <p className="text-foreground/60 mb-8 font-light">We&apos;ll be in touch soon. Go Pack.</p>
          <Button asChild className="w-full bg-primary rounded-none">
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-secondary/30 pt-24 pb-20 px-6">
      <div className="container mx-auto max-w-3xl">
        <div className="mb-12 space-y-4 text-center">
          <h1 className="text-4xl font-headline font-semibold text-primary">Consultant Application</h1>
          <Progress value={(step / totalSteps) * 100} className="h-1 rounded-none bg-primary/10" />
        </div>

        <Card className="rounded-none border-none shadow-2xl overflow-hidden">
          <CardHeader className="bg-primary text-white p-8">
            <CardTitle className="font-headline text-xl">
              {step === 1 && "Personal Information"}
              {step === 2 && "Availability & Skills"}
              {step === 3 && "Application Questions"}
              {step === 4 && "Resume & Final Details"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 col-span-full">
                  <Label>Full Name*</Label>
                  <Input value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>NC State Email*</Label>
                  <Input value={formData.ncsuEmail} onChange={e => setFormData({...formData, ncsuEmail: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Year in School*</Label>
                  <Select onValueChange={v => setFormData({...formData, year: v})} value={formData.year}>
                    <SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger>
                    <SelectContent>
                      {["Freshman", "Sophomore", "Junior", "Senior", "Graduate Student"].map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Major(s)*</Label>
                  <Input value={formData.major} onChange={e => setFormData({...formData, major: e.target.value})} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div className="space-y-2">
                  <Label>Hours per week you can commit*</Label>
                  <Select onValueChange={v => setFormData({...formData, hoursPerWeek: v})} value={formData.hoursPerWeek}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["3–5 hrs", "5–8 hrs", "8–10 hrs", "10+ hrs"].map(h => <SelectItem key={h} value={h}>{h}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-4">
                  <Label className="text-primary font-bold">Skills Self-Assessment (1-5)</Label>
                  {[
                    { key: 'analysis', label: 'Data analysis / Excel / Sheets' },
                    { key: 'decks', label: 'Slide deck / presentation creation' }
                  ].map(skill => (
                    <div key={skill.key} className="space-y-3">
                      <div className="flex justify-between text-xs">
                        <span>{skill.label}</span>
                        <span className="font-bold">{formData.skillsRatings[skill.key]}</span>
                      </div>
                      <Slider min={1} max={5} step={1} value={[formData.skillsRatings[skill.key]]} onValueChange={([v]) => setFormData({...formData, skillsRatings: {...formData.skillsRatings, [skill.key]: v}})} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label>Why do you want to join 1911 Consulting?*</Label>
                  <Textarea className="min-h-[150px]" value={formData.answers.why1911} onChange={e => setFormData({...formData, answers: {...formData.answers, why1911: e.target.value}})} />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-8">
                <div className="border-2 border-dashed border-border p-12 text-center relative hover:border-primary transition-colors cursor-pointer">
                  <input type="file" accept=".pdf" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                  {resumeFile ? <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" /> : <Upload className="w-12 h-12 text-foreground/20 mx-auto" />}
                  <p className="mt-2 text-sm">{resumeFile ? resumeFile.name : "Upload Resume (PDF)"}</p>
                </div>
                <div className="flex items-start gap-3 p-4 bg-secondary/20">
                  <Checkbox id="ack" checked={formData.acknowledged} onCheckedChange={(c) => setFormData({...formData, acknowledged: !!c})} />
                  <Label htmlFor="ack" className="text-xs">I confirm that the information provided is accurate.</Label>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-10 border-t border-border mt-8">
              <Button variant="ghost" onClick={prevStep} disabled={step === 1 || loading}>Back</Button>
              {step < totalSteps ? (
                <Button onClick={nextStep}>Next</Button>
              ) : (
                <Button onClick={handleSubmit} disabled={!formData.acknowledged || !resumeFile || loading}>
                  {loading ? <Loader2 className="animate-spin" /> : "Submit Application"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
