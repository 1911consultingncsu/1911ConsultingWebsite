
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Landmark, CheckCircle2, Loader2, Clock, AlertTriangle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getFirestore, getStorage } from '@/firebase';
import { parseResumeAction, sendSlackNotification } from '@/app/actions/submissions';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export default function AssociateApplication() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isWindowOpen, setIsWindowOpen] = useState(true); // Default true, checked in useEffect
  const [formData, setFormData] = useState<any>({
    fullName: '', ncsuEmail: '', personalEmail: '', year: '', major: '',
    interests: [], goal: '', why1911: '', interestedInConsulting: '',
    heardFrom: '', acknowledged: false
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  useEffect(() => {
    const month = new Date().getMonth();
    if (month !== 0 && month !== 7) {
      setIsWindowOpen(false);
    }
  }, []);

  const totalSteps = 2;

  const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async () => {
    if (!formData.acknowledged) return;
    setLoading(true);

    try {
      const db = getFirestore();
      const storage = getStorage();
      
      let resumeUrl = '';
      let resumeText = '';

      if (resumeFile) {
        try {
          const parseData = new FormData();
          parseData.append('resume', resumeFile);
          const parseResult = await parseResumeAction(parseData);
          if (parseResult.text) resumeText = parseResult.text;

          const resumeRef = ref(storage, `resumes/associate/${Date.now()}_${resumeFile.name}`);
          await uploadBytes(resumeRef, resumeFile);
          resumeUrl = await getDownloadURL(resumeRef);
        } catch (fileErr) {
          console.error("Resume processing error:", fileErr);
        }
      }

      const finalData = {
        ...formData,
        resumeUrl,
        resumeText,
        status: 'pending',
        submittedAt: serverTimestamp(),
      };

      addDoc(collection(db, 'associate_applications'), finalData)
        .catch(async (serverError) => {
          const permissionError = new FirestorePermissionError({
            path: 'associate_applications',
            operation: 'create',
            requestResourceData: finalData,
          });
          errorEmitter.emit('permission-error', permissionError);
        });

      sendSlackNotification('associate', finalData);
      setStep(3);
    } catch (error) {
      console.error("Submission failed:", error);
      toast({ 
        variant: "destructive", 
        title: "Error", 
        description: "Failed to submit application. Please try again." 
      });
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
            The Associate recruitment cycle is currently closed. We accept new members every August and January.
          </p>
          <Button asChild className="w-full bg-primary rounded-none">
            <Link href="/apply">Notify Me When Open</Link>
          </Button>
        </div>
      </main>
    );
  }

  if (step === 3) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-secondary/50 px-6">
        <div className="max-w-md w-full bg-white p-12 text-center shadow-2xl animate-in fade-in zoom-in-95 duration-700">
          <Landmark className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="text-3xl font-headline text-primary mb-4">Application Received</h1>
          <Button asChild className="w-full bg-primary rounded-none">
            <Link href="/">Return Home</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-secondary/30 pt-24 pb-20 px-6">
      <div className="container mx-auto max-w-2xl">
        <Progress value={(step / totalSteps) * 100} className="h-1 rounded-none bg-primary/10 mb-8" />
        <Card className="rounded-none border-none shadow-2xl overflow-hidden">
          <CardHeader className="bg-primary text-white p-8">
            <CardTitle className="font-headline text-xl">
              {step === 1 ? "Personal Information" : "Interests & Goals"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Full Name*</Label>
                  <Input value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>NC State Email*</Label>
                  <Input value={formData.ncsuEmail} onChange={e => setFormData({...formData, ncsuEmail: e.target.value})} />
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>What&apos;s your professional goal?*</Label>
                  <Textarea value={formData.goal} onChange={e => setFormData({...formData, goal: e.target.value})} />
                </div>
                <div className="flex items-start gap-3 p-4 bg-secondary/20">
                  <Checkbox id="ack" checked={formData.acknowledged} onCheckedChange={(c) => setFormData({...formData, acknowledged: !!c})} />
                  <Label htmlFor="ack" className="text-xs">I confirm that the information is accurate.</Label>
                </div>
              </div>
            )}
            <div className="flex justify-between pt-10 border-t border-border mt-8">
              <Button variant="ghost" onClick={prevStep} disabled={step === 1 || loading}>Back</Button>
              {step < totalSteps ? (
                <Button onClick={nextStep}>Next</Button>
              ) : (
                <Button onClick={handleSubmit} disabled={!formData.acknowledged || loading}>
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
