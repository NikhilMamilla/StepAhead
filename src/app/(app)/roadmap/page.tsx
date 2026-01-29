'use client';

import { PageHeader } from '@/components/shared/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { roadmapData, roadmapStages, type Semester } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Checkbox } from '@/components/ui/checkbox';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Rocket
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function RoadmapPage() {
  const calculateProgress = (semesters: Semester[]) => {
    if (!semesters || semesters.length === 0) return 0;
    const allResources = semesters.flatMap((s) =>
      s.modules.flatMap((m) => m.resources)
    );
    if (allResources.length === 0) return 0;
    const completedResources = allResources.filter(
      (r) => r.isCompleted
    ).length;
    return (completedResources / allResources.length) * 100;
  };

  const overallProgress = calculateProgress(roadmapData);

  return (
    <>
      <div className="max-w-5xl mx-auto space-y-8 pb-12">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl md:text-4xl font-black font-headline tracking-tight">
            Learning <span className="text-primary italic">Roadmap</span>
          </h1>
          <p className="text-muted-foreground font-medium text-base">
            Structured learning paths designed for B.Tech students
          </p>
        </div>

        <div className="relative overflow-hidden p-8 rounded-[2rem] border border-foreground/5 bg-background shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full translate-x-12 -translate-y-12" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 mb-1">
                <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Your Journey</p>
              </div>
              <h2 className="text-2xl font-black font-headline">Overall Progress</h2>
              <p className="text-xs font-medium text-muted-foreground">Track your engineering milestones across all semesters</p>
            </div>
            <div className="text-right flex flex-col items-end gap-2">
              <p className="text-5xl font-black font-headline tracking-tighter text-primary">
                {Math.round(overallProgress)}<span className="text-2xl opacity-50">%</span>
              </p>
              <div className="w-48 h-2 bg-primary/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary shadow-[0_0_12px_rgba(var(--primary),0.3)] transition-all duration-1000"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <Accordion
          type="single"
          collapsible
          className="w-full space-y-4"
          defaultValue="foundation"
        >
          {roadmapStages.map((stage) => {
            const stageSemesters = roadmapData.filter((s) =>
              stage.semesters.includes(s.id)
            );
            const progress = calculateProgress(stageSemesters);

            return (
              <AccordionItem value={stage.id} key={stage.id} className="border-b-0">
                <AccordionTrigger className="p-0 rounded-[2rem] hover:no-underline focus:outline-none focus:ring-2 focus:ring-ring data-[state=open]:ring-2 data-[state=open]:ring-primary">
                  <Card
                    className={cn(
                      'w-full cursor-pointer transition-all hover:scale-[1.01] border-foreground/5 bg-background rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl'
                    )}
                  >
                    <CardContent className="p-6 flex flex-col justify-between h-full">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1 text-left">
                          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/[0.03] text-[9px] font-black uppercase tracking-widest border border-foreground/5 w-fit mb-2">
                            Stage {stage.id === 'foundation' ? '01' : stage.id === 'specialization' ? '02' : '03'}
                          </div>
                          <p className="font-headline font-black text-xl tracking-tight">{stage.title}</p>
                          <p className="text-xs font-medium text-muted-foreground">
                            {stage.subtitle}
                          </p>
                        </div>
                        <div
                          className={cn(
                            'p-4 rounded-2xl shadow-lg border border-white/10',
                            stage.iconBgClass
                          )}
                        >
                          <stage.icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <div className="mt-8 text-left space-y-3">
                        <div className="flex justify-between items-end">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Completion</p>
                          <p className="text-xs font-black font-headline text-primary">{Math.round(progress)}%</p>
                        </div>
                        <Progress value={progress} className="h-1.5 bg-foreground/5" />
                      </div>
                    </CardContent>
                  </Card>
                </AccordionTrigger>
                <AccordionContent className="pt-6 px-4">
                  <div className="space-y-10">
                    {stageSemesters.map((semester) => (
                      <div key={semester.id} className="space-y-6">
                        <div className="flex items-center gap-4">
                          <h3 className="text-2xl font-black font-headline tracking-tight">
                            {semester.title}
                          </h3>
                          <div className="h-[2px] flex-1 bg-gradient-to-r from-primary/30 to-transparent" />
                        </div>
                        <div className="grid gap-6">
                          {semester.modules.map((module) => (
                            <Card key={module.title} className="border-foreground/5 bg-foreground/[0.01] rounded-3xl overflow-hidden shadow-sm">
                              <CardHeader className="p-6 pb-2">
                                <CardTitle className="font-headline font-bold text-lg">{module.title}</CardTitle>
                                {module.description && (
                                  <CardDescription className="text-xs font-medium leading-relaxed italic opacity-70">
                                    "{module.description}"
                                  </CardDescription>
                                )}
                              </CardHeader>
                              <CardContent className="p-6 pt-2">
                                <ul className="grid gap-3">
                                  {module.resources.map((resource) => (
                                    <li
                                      key={resource.title}
                                      className="group flex items-center justify-between p-3.5 bg-background rounded-2xl border border-foreground/5 hover:border-primary/20 hover:bg-primary/[0.01] transition-all"
                                    >
                                      <div className="flex items-center gap-4">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-xl bg-foreground/[0.03] border border-foreground/5">
                                          <resource.Icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                        </div>
                                        <div className="flex flex-col text-left">
                                          <label
                                            htmlFor={`${semester.id}-${module.title}-${resource.title}`}
                                            className="text-xs font-bold tracking-tight cursor-pointer"
                                          >
                                            {resource.title}
                                          </label>
                                          <span className="text-[9px] font-medium text-muted-foreground uppercase tracking-widest leading-none mt-1">Resource</span>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-4">
                                        <Checkbox
                                          id={`${semester.id}-${module.title}-${resource.title}`}
                                          defaultChecked={resource.isCompleted}
                                          className="h-5 w-5 rounded-lg border-2 border-primary/20"
                                        />
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          asChild
                                          className="h-8 w-8 p-0 rounded-lg hover:bg-primary hover:text-white transition-all shadow-none"
                                        >
                                          <Link
                                            href={resource.url}
                                            target="_blank"
                                          >
                                            <ArrowRight className="h-4 w-4" />
                                          </Link>
                                        </Button>
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </>
  );
}
