'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Download, Loader2, UserCircle, Mail, PenTool, Layout } from 'lucide-react';
import { refineSection } from '@/ai/ai-resume-generation';
import { cn } from '@/lib/utils';

export default function ResumeBuilderPage() {
  const [fullName, setFullName] = useState('Alex Doe');
  const [email, setEmail] = useState('alex.doe@example.com');
  const [summary, setSummary] = useState('Driven and detail-oriented Computer Science student with a passion for developing innovative software solutions. Proficient in JavaScript, React, and Node.js.');
  const [experience, setExperience] = useState('');
  const [isRefiningSummary, setIsRefiningSummary] = useState(false);
  const [isRefiningExperience, setIsRefiningExperience] = useState(false);

  const handleRefine = async (section: 'Summary' | 'Experience') => {
    const isSummary = section === 'Summary';
    const setLoader = isSummary ? setIsRefiningSummary : setIsRefiningExperience;
    const content = isSummary ? summary : experience;
    const setContent = isSummary ? setSummary : setExperience;

    if (!content.trim()) return;

    setLoader(true);
    try {
      const result = await refineSection({ section, content });
      if (result?.refinedContent) {
        setContent(result.refinedContent);
      }
    } catch (error) {
      console.error(`Error refining ${section}:`, error);
    } finally {
      setLoader(false);
    }
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <>
      <div className="print:hidden max-w-7xl mx-auto space-y-8 pb-12 px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 mb-1">
              <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">AI Workspace</p>
            </div>
            <h1 className="text-3xl md:text-4xl font-black font-headline tracking-tight">
              Resume <span className="text-primary italic">Engine</span>
            </h1>
            <p className="text-muted-foreground font-medium text-base">
              Craft a professional, industry-ready resume in minutes.
            </p>
          </div>

          <Button onClick={handleDownload} className="rounded-2xl h-11 px-6 font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all">
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="rounded-[2rem] border-foreground/5 bg-background shadow-xl">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="font-headline font-black text-2xl tracking-tight">Your Information</CardTitle>
                <CardDescription className="font-medium text-muted-foreground">
                  Fill in the details below. Our AI will help you professionalize your text.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-4 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Full Name</Label>
                    <div className="relative">
                      <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40" />
                      <Input
                        id="fullName"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="pl-10 rounded-xl border-foreground/10 bg-foreground/[0.02] h-11 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/40" />
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 rounded-xl border-foreground/10 bg-foreground/[0.02] h-11 focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="summary" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Professional Summary</Label>
                  <div className="relative group">
                    <Textarea
                      id="summary"
                      placeholder="A brief summary of your skills and career goals..."
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      className="min-h-[140px] rounded-2xl border-foreground/10 bg-foreground/[0.02] resize-none pb-14 leading-relaxed font-medium focus:ring-primary p-4"
                    />
                    <div className="absolute bottom-3 right-3 flex items-center gap-2">
                      <Button
                        size="sm"
                        disabled={isRefiningSummary}
                        onClick={() => handleRefine('Summary')}
                        className="rounded-xl font-bold bg-primary text-white shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                      >
                        {isRefiningSummary ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
                        Refine with AI
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Experience</Label>
                  <div className="relative group">
                    <Textarea
                      id="experience"
                      placeholder="List your work experience, internships, or academic projects..."
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="min-h-[180px] rounded-2xl border-foreground/10 bg-foreground/[0.02] resize-none pb-14 leading-relaxed font-medium focus:ring-primary p-4"
                    />
                    <div className="absolute bottom-3 right-3">
                      <Button
                        size="sm"
                        disabled={isRefiningExperience}
                        onClick={() => handleRefine('Experience')}
                        className="rounded-xl font-bold bg-primary text-white shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                      >
                        {isRefiningExperience ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
                        Refine with AI
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 flex items-start gap-3">
                  <Layout className="h-5 w-5 text-primary mt-0.5" />
                  <p className="text-[11px] font-bold text-primary/80 leading-relaxed">
                    Note: Your major and minor projects from the portfolio section will be automatically formatted and included in the final export for a complete proof-of-work showcase.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="rounded-[2rem] border-foreground/5 bg-background shadow-xl sticky top-8 overflow-hidden">
              <CardHeader className="bg-foreground/[0.02] border-b border-foreground/5">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-headline font-black text-xl tracking-tight">Live Preview</CardTitle>
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-primary/40" />
                    <div className="h-2 w-2 rounded-full bg-primary/20" />
                  </div>
                </div>
                <CardDescription className="font-medium text-muted-foreground">Industry Standard Format</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div id="resume-preview" className="w-full bg-white text-black p-8 flex flex-col min-h-[500px]">
                  <div className="text-center border-b-2 border-black/10 pb-4 mb-4">
                    <h3 className="text-xl font-black font-headline tracking-tighter uppercase">{fullName || 'Your Name'}</h3>
                    <p className="text-[9px] font-bold text-black/60 mt-1 uppercase tracking-widest">{email || 'email@example.com'} | (555) 123-4567</p>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <h4 className="font-black font-headline text-[10px] uppercase tracking-[0.2em] border-b border-black/10 pb-1 mb-2">Primary Objective</h4>
                      <p className="text-[10px] leading-relaxed text-black/80 font-medium">{summary || 'Start typing to see your summary here...'}</p>
                    </div>

                    <div>
                      <h4 className="font-black font-headline text-[10px] uppercase tracking-[0.2em] border-b border-black/10 pb-1 mb-2">Key Experience</h4>
                      <p className="text-[10px] leading-relaxed text-black/80 whitespace-pre-wrap font-medium">{experience || 'Your professional experience will appear here.'}</p>
                    </div>

                    <div>
                      <h4 className="font-black font-headline text-[10px] uppercase tracking-[0.2em] border-b border-black/10 pb-1 mb-2">Featured Projects</h4>
                      <p className="text-[10px] leading-relaxed text-black/40 italic font-bold">Dynamically synced from your Project Portfolio...</p>
                    </div>

                    <div>
                      <h4 className="font-black font-headline text-[10px] uppercase tracking-[0.2em] border-b border-black/10 pb-1 mb-2">Education</h4>
                      <p className="text-[10px] leading-relaxed text-black/80 font-bold">B.Tech in Computer Science, Tech University (2021-2025)</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Print-only View - Strictly professional */}
      <div className="hidden print:block bg-white text-black min-h-screen p-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center border-b-[3px] border-black pb-8 mb-10">
            <h1 className="text-5xl font-black font-headline tracking-tighter uppercase mb-2">{fullName}</h1>
            <p className="text-sm font-black tracking-widest opacity-70">{email} | (555) 123-4567 | Portfolio: stepahead.app/user</p>
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-xl font-black font-headline uppercase tracking-[0.3em] border-b-2 border-black/10 pb-2 mb-4">Professional Summary</h2>
              <p className="text-base leading-relaxed font-medium">{summary}</p>
            </section>

            <section>
              <h2 className="text-xl font-black font-headline uppercase tracking-[0.3em] border-b-2 border-black/10 pb-2 mb-4">Work & Experience</h2>
              <p className="text-base leading-relaxed whitespace-pre-wrap font-medium">{experience}</p>
            </section>

            <section>
              <h2 className="text-xl font-black font-headline uppercase tracking-[0.3em] border-b-2 border-black/10 pb-2 mb-4">Education</h2>
              <p className="text-base leading-relaxed font-bold">Bachelor of Technology in Computer Science & Engineering</p>
              <p className="text-sm font-bold opacity-60 italic">Tech University, Class of 2025</p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
