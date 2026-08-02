'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Landmark, Loader2, CheckCircle2, FileText, Send } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getFirestore, getStorage } from '@/firebase';
import { sendSlackNotification } from '@/app/actions/submissions';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const deliverableOptions = [
  "Strategic recommendation report",
  "Data analysis / visualization",
  "Process improvement plan",
  "Student/stakeholder survey design",
  "Financial or budget analysis",
  "Marketing or communications strategy",
  "Research synthesis / literature review"
];

export default function FacultyRequest() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<any>({
    fullName: '', title: '', department: '', ncsuEmail: '', phone: '', contactMethod: 'Email',
    projectTitle: '', problem: '', success: '', deliverables: [],
    deadline: '', size: 'Medium', consultants: '3-4',
    confidentiality: false, confidentialityNotes: '',
    heardFrom: '', acknowledged: false
  });
  const [docFile, setDocFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acknowledged) return;
    setLoading(true);

    try {
      const db = getFirestore();
      const storage = getStorage();
      
      let backgroundDocsUrl = '';

      if (docFile) {
        try {
          const fileRef = ref(storage, `faculty/docs/${Date.now()}_${docFile.name}`);
          await uploadBytes(fileRef, docFile);
          backgroundDocsUrl = await getDownloadURL(fileRef);
        } catch (storageError) {
          console.error("Storage upload failed:", storageError);
          // We continue anyway, the request itself is more important than the attachment for now
        }
      }

      const finalData = {
        ...formData,
        backgroundDocsUrl,
        status: 'new',
        submittedAt: serverTimestamp(),
      };

      // Non-blocking Firestore write
      addDoc(collection(db, 'faculty_requests'), finalData)
        .catch(async (serverError) => {
          const permissionError = new FirestorePermissionError({
            path: 'faculty_requests',
            operation: 'create',
            requestResourceData: finalData,
          });
          errorEmitter.emit('permission-error', permissionError);
        });

      // Background notification
      sendSlackNotification('faculty', finalData);
      
      // Immediate success transition
      setSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      toast({ 
        variant: "destructive", 
        title: "Submission Failed", 
        description: "There was an error processing your request. Please check your connection and try again." 
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-secondary/30 px-6">
        <div className="max-w-xl w-full bg-white p-12 text-center shadow-2xl border-t-4 border-primary animate-in fade-in zoom-in-95 duration-700">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-headline text-primary mb-4">Request Submitted</h1>
          <p className="text-foreground/60 mb-8 font-light leading-relaxed">
            Thank you, {formData.fullName}. We&apos;ve received your project request and will review it within 3–5 business days. Expect an email from our team shortly.
          </p>
          <Button asChild className="bg-primary rounded-none uppercase text-xs font-bold tracking-widest px-10">
            <a href="/">Back to Site</a>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-secondary/20 pt-24 pb-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-12 text-center space-y-4">
          <Landmark className="w-12 h-12 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-headline font-semibold text-primary">Faculty Consulting Request</h1>
          <p className="text-foreground/60 max-w-2xl mx-auto font-light text-lg italic">
            Submit your departmental challenge or research problem to NC State&apos;s premier student-led consulting team.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          <Card className="rounded-none border-none shadow-xl">
            <CardHeader className="bg-primary/5 border-b border-border">
              <CardTitle className="text-primary font-headline text-xl">Section A — Your Information</CardTitle>
            </CardHeader>
            <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Full Name*</Label>
                <Input required value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Title / Role*</Label>
                <Input required placeholder="e.g. Associate Professor" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Department / College*</Label>
                <Input required placeholder="e.g. Poole College of Management" value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>NC State Email*</Label>
                <Input required type="email" placeholder="email@ncsu.edu" value={formData.ncsuEmail} onChange={e => setFormData({...formData, ncsuEmail: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Preferred Contact Method</Label>
                <RadioGroup value={formData.contactMethod} onValueChange={v => setFormData({...formData, contactMethod: v})} className="flex gap-4 pt-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Email" id="email" /><Label htmlFor="email" className="text-xs">Email</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Phone" id="phone" /><Label htmlFor="phone" className="text-xs">Phone</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-none border-none shadow-xl">
            <CardHeader className="bg-primary/5 border-b border-border">
              <CardTitle className="text-primary font-headline text-xl">Section B — Project Overview</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label>Project / Challenge Title*</Label>
                <Input required value={formData.projectTitle} onChange={e => setFormData({...formData, projectTitle: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>What problem are you trying to solve?*</Label>
                <Textarea required className="min-h-[150px]" value={formData.problem} onChange={e => setFormData({...formData, problem: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>What does success look like?*</Label>
                <Textarea required className="min-h-[100px]" value={formData.success} onChange={e => setFormData({...formData, success: e.target.value})} />
              </div>
              <div className="space-y-4">
                <Label>Expected Deliverables</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {deliverableOptions.map(opt => (
                    <div key={opt} className="flex items-center gap-2">
                      <Checkbox 
                        id={opt} 
                        checked={formData.deliverables.includes(opt)}
                        onCheckedChange={c => {
                          const newDels = c ? [...formData.deliverables, opt] : formData.deliverables.filter((d: string) => d !== opt);
                          setFormData({...formData, deliverables: newDels});
                        }}
                      />
                      <Label htmlFor={opt} className="text-xs">{opt}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-none border-none shadow-xl">
            <CardHeader className="bg-primary/5 border-b border-border">
              <CardTitle className="text-primary font-headline text-xl">Section C — Scope & Logistics</CardTitle>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label>Desired Timeline / Deadline</Label>
                  <Input type="date" value={formData.deadline} onChange={e => setFormData({...formData, deadline: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label>Project Size Estimation</Label>
                  <Select value={formData.size} onValueChange={v => setFormData({...formData, size: v})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Small">Small (1–2 weeks)</SelectItem>
                      <SelectItem value="Medium">Medium (3–6 weeks)</SelectItem>
                      <SelectItem value="Large">Large (6+ weeks)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Checkbox id="conf" checked={formData.confidentiality} onCheckedChange={c => setFormData({...formData, confidentiality: !!c})} />
                  <Label htmlFor="conf">This project involves sensitive or confidential information</Label>
                </div>
                {formData.confidentiality && (
                  <Textarea placeholder="Describe confidentiality constraints..." value={formData.confidentialityNotes} onChange={e => setFormData({...formData, confidentialityNotes: e.target.value})} />
                )}
              </div>

              <div className="space-y-4">
                <Label>Background Materials (Optional)</Label>
                <div className="flex items-center gap-4 p-4 border border-border bg-secondary/10">
                  <FileText className="text-foreground/20" />
                  <div className="flex-1">
                    <p className="text-xs font-medium">{docFile ? docFile.name : "No file selected"}</p>
                    <p className="text-[10px] text-foreground/40">PDF, DOCX, XLSX max 10MB</p>
                  </div>
                  <Button type="button" variant="outline" className="rounded-none relative">
                    Upload
                    <input type="file" onChange={e => setDocFile(e.target.files?.[0] || null)} className="absolute inset-0 opacity-0 cursor-pointer" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <div className="flex items-start gap-3 p-6 bg-primary text-white shadow-lg">
              <Checkbox id="fac-ack" checked={formData.acknowledged} onCheckedChange={c => setFormData({...formData, acknowledged: !!c})} className="mt-1 border-white/40 bg-white" />
              <Label htmlFor="fac-ack" className="text-sm leading-relaxed text-white/80">
                I understand that 1911 Consulting is a student-run organization and project acceptance is subject to team availability and scope review.
              </Label>
            </div>

            <Button 
              type="submit" 
              disabled={!formData.acknowledged || loading}
              className="w-full bg-accent text-white hover:bg-accent/90 py-8 rounded-none uppercase font-bold tracking-[0.2em] shadow-xl"
            >
              {loading ? <Loader2 className="animate-spin mr-2" /> : <><Send className="mr-2 h-4 w-4" /> Submit Project Request</>}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
