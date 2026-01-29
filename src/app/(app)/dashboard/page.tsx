'use client';

import { useEffect, useState } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import { StatsCard } from '@/components/dashboard/stats-card';
import {
  CheckCircle,
  TrendingUp,
  ClipboardList,
  Flame,
  BookOpen,
  ArrowRight,
  Zap,
  Target
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ProgressChart } from '@/components/dashboard/progress-chart';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { subscribeToUserProfile, UserProfile } from '@/lib/user-service';

export default function DashboardPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      const unsubscribe = subscribeToUserProfile(user.uid, (data) => {
        setProfile(data);
        setError(null);
      });

      const timeout = setTimeout(() => {
        if (!profile) {
          setError("Connection timeout. Please ensure Firestore is enabled.");
        }
      }, 10000);

      return () => {
        unsubscribe();
        clearTimeout(timeout);
      };
    }
  }, [user, profile]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8 glass rounded-3xl border-destructive/20 max-w-2xl mx-auto">
        <div className="h-16 w-16 rounded-2xl bg-destructive/10 flex items-center justify-center text-destructive mb-6">
          <Zap className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-black font-headline mb-4">Sync Issue Detected</h2>
        <p className="text-muted-foreground font-medium mb-8 leading-relaxed">
          We're having trouble reaching your personal roadmap. This usually happens if the database is still initializing.
        </p>
        <Button size="lg" onClick={() => window.location.reload()} className="rounded-xl px-8 shadow-xl shadow-primary/20">
          Retry Sync
        </Button>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-12 w-80 bg-muted/50 rounded-2xl"></div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-muted/30 rounded-3xl border border-white/10"></div>
          ))}
        </div>
        <div className="grid gap-8 md:grid-cols-7">
          <div className="md:col-span-4 h-80 bg-muted/20 rounded-[2rem]"></div>
          <div className="md:col-span-3 h-80 bg-muted/20 rounded-[2rem]"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto space-y-4 pb-6 relative px-2 md:px-0">
      {/* Dynamic Background Element */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 -left-24 w-72 h-72 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="flex flex-col gap-1">
        <h1 className="text-3xl md:text-4xl font-black font-headline tracking-tight">
          Welcome back, <span className="text-primary italic">{profile.displayName.split(' ')[0]}</span>
        </h1>
        <p className="text-muted-foreground font-medium text-base">
          Here's your technical growth overview for today.
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          Icon={TrendingUp}
          title="Growth Velocity"
          value={`${profile.stats.progress}%`}
          description="+4.2% since yesterday"
        >
          <div className="mt-3 space-y-1.5">
            <Progress value={profile.stats.progress} className="h-1 bg-primary/10 shadow-inner" />
            <div className="flex justify-between text-[9px] font-bold uppercase tracking-wider text-muted-foreground/40">
              <span>Novice</span>
              <span>Expert</span>
            </div>
          </div>
        </StatsCard>

        <StatsCard
          Icon={CheckCircle}
          title="Objectives Met"
          value={profile.stats.tasksCompleted.toString()}
          description="92% completion rate"
        />

        <StatsCard
          Icon={ClipboardList}
          title="Resource Assets"
          value={profile.stats.projectsUploaded.toString()}
          description="Ready for review"
        />

        <StatsCard
          Icon={Flame}
          title="Current Streak"
          value={`${profile.stats.dailyStreak} Days`}
          description="Elite status"
          className="xl:border-primary/20"
        />
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-12 items-stretch">
        {/* Column 1: Activity Pulse */}
        <div className="lg:col-span-4 flex flex-col">
          <Card className="flex-1 border-foreground/5 bg-background/50 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl shadow-black/5 flex flex-col">
            <CardHeader className="p-4 pb-1">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Performance</p>
                  </div>
                  <CardTitle className="font-headline font-black text-lg">Activity Pulse</CardTitle>
                </div>
                <Button variant="outline" size="sm" className="h-6 rounded-lg border-foreground/10 font-bold text-[8px] uppercase tracking-widest px-2">
                  Report
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-1 flex-1 flex flex-col justify-end">
              <div className="h-[160px] w-full mt-auto">
                <ProgressChart data={profile.weeklyActivity} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 2: Recent Milestones */}
        <div className="lg:col-span-2 flex flex-col">
          <Card className="flex-1 border-foreground/5 bg-background/50 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-xl shadow-black/5 flex flex-col">
            <CardHeader className="p-4 pb-2">
              <div className="flex items-center gap-2 mb-0.5">
                <Zap className="h-3 w-3 text-amber-500" />
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Milestones</p>
              </div>
              <CardTitle className="font-headline font-black text-lg">Recent</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-1 flex flex-col gap-2">
              {[
                { label: 'DSA Level UP', date: '2h ago', color: 'bg-primary' },
                { label: 'Project Verified', date: 'Yesterday', color: 'bg-emerald-500' },
                { label: 'Skill Matrix Update', date: '1d ago', color: 'bg-purple-500' },
              ].map((m, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 rounded-xl bg-foreground/5 border border-foreground/5 hover:bg-foreground/10 transition-colors">
                  <div className={`h-1.5 w-1.5 rounded-full ${m.color}`} />
                  <div className="flex flex-col text-left min-w-0">
                    <span className="text-[10px] font-bold tracking-tight truncate">{m.label}</span>
                    <span className="text-[8px] font-medium text-muted-foreground">{m.date}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Column 3: Daily Quest */}
        <div className="lg:col-span-3 flex flex-col">
          <Card className="flex-1 border-foreground/5 bg-primary/5 dark:bg-primary/10 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/5 transition-all hover:scale-[1.005] flex flex-col">
            <CardHeader className="p-4 pb-0 text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Target className="h-3.5 w-3.5 text-primary" />
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60">Daily Quest</p>
              </div>
              <CardTitle className="font-headline font-black text-lg leading-tight">Refine Logic</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-1 flex-1 flex flex-col justify-between gap-3 text-center">
              <div className="p-3 bg-foreground/5 rounded-xl border border-primary/10 space-y-1">
                <h4 className="font-headline font-black text-xs truncate">{profile.currentChallenge.title}</h4>
                <p className="text-[9px] text-muted-foreground font-medium leading-relaxed italic line-clamp-3">
                  "{profile.currentChallenge.description}"
                </p>
              </div>
              <Button className="w-full h-9 rounded-lg font-black text-[9px] uppercase tracking-widest shadow-lg shadow-primary/20 hover:translate-y-[-1px] transition-all" asChild>
                <a href={profile.currentChallenge.url} target="_blank" rel="noopener noreferrer">
                  Start Quest <ArrowRight className="ml-2 h-3 w-3" />
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Column 4: Resume Path */}
        <div className="lg:col-span-3 flex flex-col">
          <Card className="flex-1 group border-foreground/5 bg-background/50 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl shadow-black/5 cursor-pointer hover:bg-emerald-500/[0.02] transition-colors flex flex-col">
            <CardHeader className="p-4 pb-0">
              <div className="flex items-center gap-2 mb-0">
                <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-500/60">Next Milestone</p>
              </div>
              <CardTitle className="font-headline font-black text-lg leading-tight">Resume Path</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-1 flex-1 flex flex-col gap-2 justify-center">
              <Link href="/roadmap" className="flex items-center justify-between p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20 group-hover:border-emerald-500/40 transition-all w-full leading-none">
                <div className="space-y-0.5 text-left flex-1 mr-2 min-w-0">
                  <h4 className="font-headline font-black text-xs text-emerald-600 dark:text-emerald-400 truncate">{profile.nextModule.title}</h4>
                  <p className="text-[8px] font-bold uppercase tracking-widest opacity-60 italic truncate">{profile.nextModule.description}</p>
                </div>
                <div className="h-7 w-7 min-w-[28px] rounded-lg bg-emerald-500 text-white flex items-center justify-center group-hover:translate-x-1 transition-transform shadow-lg shadow-emerald-500/20">
                  <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
              <div className="flex items-center justify-between p-3 bg-foreground/5 rounded-xl border border-foreground/5 opacity-50 transition-all w-full leading-none grayscale hover:grayscale-0 hover:opacity-100">
                <div className="space-y-0.5 text-left flex-1 mr-2 min-w-0">
                  <h4 className="font-headline font-black text-[10px] truncate text-muted-foreground">Advanced Optimization</h4>
                  <p className="text-[8px] font-bold uppercase tracking-widest opacity-40 italic truncate">Upcoming Episode</p>
                </div>
                <div className="h-6 w-6 min-w-[24px] rounded-lg bg-muted flex items-center justify-center">
                  <BookOpen className="h-2.5 w-2.5 opacity-30" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
