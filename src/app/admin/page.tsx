
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Landmark, Lock, Search, ExternalLink, Mail, User, Clock, LogOut } from 'lucide-react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { getFirestore, getAuthInstance } from '@/firebase';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  
  const [consultants, setConsultants] = useState<any[]>([]);
  const [associates, setAssociates] = useState<any[]>([]);
  const [faculty, setFaculty] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Only allow your specific email (or future admins) to log in
  const ALLOWED_ADMINS = [
    'marshalherrmann@gmail.com', 
    '1911consulting-org@ncsu.edu', 
    'asunkar@ncsu.edu', 
    'jjgreen4@ncsu.edu', 
    'kvtoomu@ncsu.edu'
  ];

  const handleLogin = async () => {
    try {
      const auth = getAuthInstance();
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      if (ALLOWED_ADMINS.includes(result.user.email || '')) {
        setIsAuthenticated(true);
        setUser(result.user);
        toast({ title: "Authorized", description: `Signed in as ${result.user.email}` });
      } else {
        await signOut(auth);
        toast({ 
          variant: "destructive", 
          title: "Unauthorized", 
          description: "This Google account does not have admin privileges." 
        });
      }
    } catch (e: any) {
      console.error("Authentication Error:", e);
      let message = "Failed to authenticate with Google.";
      
      if (e.code === 'auth/popup-blocked') {
        message = "Sign-in popup was blocked by your browser. Please allow popups for this site.";
      } else if (e.code === 'auth/unauthorized-domain') {
        message = "This domain is not authorized for Firebase Authentication. Please add it in the Firebase Console.";
      } else if (e.code === 'auth/cancelled-popup-request') {
        message = "The sign-in popup was closed before completion.";
      }
      
      toast({ 
        variant: "destructive", 
        title: "Login Failed", 
        description: `${message} (${e.code || 'unknown-error'})`
      });
    }
  };

  const handleLogout = async () => {
    await signOut(getAuthInstance());
    setIsAuthenticated(false);
    setUser(null);
  };

  useEffect(() => {
    const auth = getAuthInstance();
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user && ALLOWED_ADMINS.includes(user.email || '')) {
        setIsAuthenticated(true);
        setUser(user);
      } else {
        setIsAuthenticated(false);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    const db = getFirestore();

    const unsubC = onSnapshot(query(collection(db, 'consultant_applications'), orderBy('submittedAt', 'desc')), s => setConsultants(s.docs.map(d => ({ id: d.id, ...d.data() }))));
    const unsubA = onSnapshot(query(collection(db, 'associate_applications'), orderBy('submittedAt', 'desc')), s => setAssociates(s.docs.map(d => ({ id: d.id, ...d.data() }))));
    const unsubF = onSnapshot(query(collection(db, 'faculty_requests'), orderBy('submittedAt', 'desc')), s => setFaculty(s.docs.map(d => ({ id: d.id, ...d.data() }))));
    const unsubN = onSnapshot(query(collection(db, 'interest_notifications'), orderBy('submittedAt', 'desc')), s => setNotifications(s.docs.map(d => ({ id: d.id, ...d.data() }))));

    return () => { unsubC(); unsubA(); unsubF(); unsubN(); };
  }, [isAuthenticated]);

  const updateStatus = async (coll: string, id: string, newStatus: string) => {
    try {
      const db = getFirestore();
      const collPath = coll === 'consultant' ? 'consultant_applications' : coll === 'associate' ? 'associate_applications' : 'faculty_requests';
      await updateDoc(doc(db, collPath, id), { status: newStatus });
      toast({ title: "Status Updated", description: `Submission marked as ${newStatus}.` });
    } catch (e) {
      toast({ variant: "destructive", title: "Update Failed", description: "Check permissions." });
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '...';
    try {
      return timestamp.toDate().toLocaleDateString();
    } catch (e) {
      return '';
    }
  };

  const filterList = (list: any[]) => list.filter(item => 
    item.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.ncsuEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-primary">
        <Landmark className="w-12 h-12 text-white animate-pulse" />
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-primary p-6">
        <Card className="max-w-md w-full rounded-none border-none shadow-2xl">
          <CardHeader className="text-center p-12">
            <Landmark className="w-12 h-12 text-primary mx-auto mb-4" />
            <CardTitle className="font-headline text-2xl text-primary">Admin Gateway</CardTitle>
            <p className="text-foreground/40 text-[10px] uppercase tracking-widest mt-2">1911 Consulting Dashboard</p>
          </CardHeader>
          <CardContent className="p-12 pt-0">
            <div className="space-y-6">
              <p className="text-center text-xs text-foreground/50 mb-4">
                This dashboard requires organizational administrator authorization.
              </p>
              <Button 
                onClick={handleLogin} 
                className="w-full bg-primary text-white hover:bg-primary-mid rounded-none flex items-center justify-center gap-3"
              >
                <img src="/logo.png" className="w-4 h-4 invert" alt="" />
                Sign in with Google
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-secondary/20">
      <header className="bg-primary text-white px-12 py-6 flex flex-col md:flex-row justify-between items-center sticky top-0 z-50 gap-4">
        <div className="flex items-center gap-3">
          <Landmark className="w-8 h-8" />
          <div>
            <h1 className="font-headline font-semibold text-lg leading-tight">1911 Admin</h1>
            <p className="text-[9px] uppercase tracking-widest text-white/40 font-bold">Organization Control Panel</p>
          </div>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
           <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
            <Input 
              placeholder="Search..." 
              className="bg-white/5 border-white/10 text-white placeholder:text-white/20 h-9 w-full md:w-64 rounded-none pl-9 text-xs" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
           </div>
           <Button variant="outline" className="h-9 border-white/20 text-white hover:bg-white/10 rounded-none text-xs" onClick={handleLogout}>
            <LogOut className="w-3 h-3 mr-2" /> Sign Out
           </Button>
        </div>
      </header>

      <div className="p-12">
        <Tabs defaultValue="consultants" className="space-y-8">
          <TabsList className="bg-white border border-border p-1 rounded-none h-auto flex flex-wrap">
            <TabsTrigger value="consultants" className="rounded-none data-[state=active]:bg-primary data-[state=active]:text-white px-6 uppercase text-[10px] font-bold tracking-widest py-3">
              Consultants ({consultants.length})
            </TabsTrigger>
            <TabsTrigger value="associates" className="rounded-none data-[state=active]:bg-primary data-[state=active]:text-white px-6 uppercase text-[10px] font-bold tracking-widest py-3">
              Associates ({associates.length})
            </TabsTrigger>
            <TabsTrigger value="faculty" className="rounded-none data-[state=active]:bg-primary data-[state=active]:text-white px-6 uppercase text-[10px] font-bold tracking-widest py-3">
              Faculty ({faculty.length})
            </TabsTrigger>
            <TabsTrigger value="notifications" className="rounded-none data-[state=active]:bg-primary data-[state=active]:text-white px-6 uppercase text-[10px] font-bold tracking-widest py-3">
              Waitlist ({notifications.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="consultants">
            <div className="bg-white border border-border overflow-hidden">
                <Table>
                  <TableHeader className="bg-secondary/30">
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Year / Major</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filterList(consultants).map(app => (
                      <TableRow key={app.id}>
                        <TableCell className="text-xs font-light">{formatDate(app.submittedAt)}</TableCell>
                        <TableCell className="font-medium text-primary">{app.fullName}</TableCell>
                        <TableCell className="text-xs text-foreground/50">{app.year} | {app.major}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={`rounded-none border-primary/20 ${app.status === 'accepted' ? 'bg-green-50 text-green-700' : app.status === 'declined' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'} uppercase text-[9px]`}>
                            {app.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DetailDialog type="consultant" item={app} onStatusChange={(s) => updateStatus('consultant', app.id, s)} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
             </div>
          </TabsContent>

          <TabsContent value="associates">
            <div className="bg-white border border-border overflow-hidden">
                <Table>
                  <TableHeader className="bg-secondary/30">
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Year / Major</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filterList(associates).map(app => (
                      <TableRow key={app.id}>
                        <TableCell className="text-xs font-light">{formatDate(app.submittedAt)}</TableCell>
                        <TableCell className="font-medium text-primary">{app.fullName}</TableCell>
                        <TableCell className="text-xs text-foreground/50">{app.year} | {app.major}</TableCell>
                        <TableCell>
                           <Badge variant="outline" className="rounded-none uppercase text-[9px]">{app.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DetailDialog type="associate" item={app} onStatusChange={(s) => updateStatus('associate', app.id, s)} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
             </div>
          </TabsContent>

          <TabsContent value="faculty">
             <div className="bg-white border border-border overflow-hidden">
                <Table>
                  <TableHeader className="bg-secondary/30">
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Faculty Member</TableHead>
                      <TableHead>Project Title</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filterList(faculty).map(req => (
                      <TableRow key={req.id}>
                        <TableCell className="text-xs font-light">{formatDate(req.submittedAt)}</TableCell>
                        <TableCell className="font-medium text-primary">{req.fullName}</TableCell>
                        <TableCell className="text-xs text-foreground/50">{req.projectTitle}</TableCell>
                        <TableCell>
                           <Badge variant="outline" className="rounded-none uppercase text-[9px]">{req.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DetailDialog type="faculty" item={req} onStatusChange={(s) => updateStatus('faculty', req.id, s)} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
             </div>
          </TabsContent>

          <TabsContent value="notifications">
             <div className="bg-white border border-border overflow-hidden">
                <Table>
                  <TableHeader className="bg-secondary/30">
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Full Name</TableHead>
                      <TableHead>Year</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Preferred Track</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filterList(notifications).map(notif => (
                      <TableRow key={notif.id}>
                        <TableCell className="text-xs font-light">{formatDate(notif.submittedAt)}</TableCell>
                        <TableCell className="font-medium text-primary flex items-center gap-2">
                           <User className="w-3 h-3 text-accent" /> {notif.fullName}
                        </TableCell>
                        <TableCell className="text-xs font-bold uppercase">{notif.year}</TableCell>
                        <TableCell className="text-xs text-foreground/60">
                          <a href={`mailto:${notif.email}`} className="flex items-center gap-1 hover:text-accent">
                            <Mail className="w-3 h-3" /> {notif.email}
                          </a>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="rounded-none uppercase text-[9px]">{notif.track}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}

function DetailDialog({ type, item, onStatusChange }: { type: string, item: any, onStatusChange: (s: string) => void }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 rounded-none text-[10px] font-bold tracking-widest uppercase hover:bg-primary/5">View Details</Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-none border-none p-0">
        <DialogHeader className="bg-primary text-white p-8 sticky top-0 z-10">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
              <DialogTitle className="font-headline text-3xl">{item.fullName}</DialogTitle>
              <p className="text-white/60 text-sm mt-1">{item.ncsuEmail || item.email} • {item.year} {item.major || ''}</p>
            </div>
            <div className="text-right">
              <Select defaultValue={item.status} onValueChange={onStatusChange}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white rounded-none h-10 text-xs w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in_review">In Review</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="declined">Declined</SelectItem>
                  {type === 'faculty' && <SelectItem value="new">New</SelectItem>}
                </SelectContent>
              </Select>
            </div>
          </div>
        </DialogHeader>
        <div className="p-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <section className="space-y-4">
               <h4 className="font-bold text-[10px] uppercase tracking-widest text-accent">Summary</h4>
               <p className="text-sm font-light leading-relaxed">Submitted on {new Date(item.submittedAt?.seconds * 1000).toLocaleString()}.</p>
             </section>
             <section className="space-y-4">
               <h4 className="font-bold text-[10px] uppercase tracking-widest text-accent">Contact</h4>
               <p className="text-sm">{item.ncsuEmail || item.email}</p>
             </section>
          </div>
          {item.resumeUrl && (
             <section className="space-y-4 pt-8 border-t border-border">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-[10px] uppercase tracking-widest text-accent">Resume</h4>
                  <Button asChild size="sm" variant="outline" className="rounded-none h-7 text-[10px]">
                    <a href={item.resumeUrl} target="_blank"><ExternalLink className="w-3 h-3 mr-2" /> Open PDF</a>
                  </Button>
                </div>
                <div className="bg-black text-white/70 p-6 font-mono text-xs overflow-auto max-h-96 whitespace-pre-wrap leading-relaxed">
                  {item.resumeText || "Extraction text unavailable."}
                </div>
             </section>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
