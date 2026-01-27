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
      <PageHeader
        title="Learning Roadmap"
        description="Structured learning paths designed for B.Tech students"
      />

      <div className="mb-8">
        <div className="mt-8 p-6 rounded-lg bg-chart-2/10">
          <div className="flex justify-between items-center mb-2">
            <p className="text-lg font-semibold text-chart-2">
              Overall Progress
            </p>
            <p className="text-lg font-bold text-chart-2">
              {Math.round(overallProgress)}%
            </p>
          </div>
          <Progress
            value={overallProgress}
            className="h-3 bg-chart-2/30 [&>div]:bg-chart-2"
          />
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
              <AccordionTrigger className="p-0 rounded-lg hover:no-underline focus:outline-none focus:ring-2 focus:ring-ring data-[state=open]:ring-2 data-[state=open]:ring-primary">
                <Card
                  className={cn(
                    'w-full cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1'
                  )}
                >
                  <CardContent className="p-5 flex flex-col justify-between h-full">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 text-left">
                        <p className="font-semibold text-lg">{stage.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {stage.subtitle}
                        </p>
                      </div>
                      <div
                        className={cn(
                          'p-3 rounded-lg text-primary-foreground',
                          stage.iconBgClass
                        )}
                      >
                        <stage.icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="mt-4 text-left">
                      <Progress value={progress} className="h-2" />
                      <p className="text-sm text-muted-foreground mt-2">
                        {Math.round(progress)}% completed
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </AccordionTrigger>
              <AccordionContent className="pt-4">
                <div className="space-y-8">
                  {stageSemesters.map((semester) => (
                    <div key={semester.id}>
                      <h3 className="text-2xl font-semibold font-headline mb-4 pb-2 border-b-2 border-primary">
                        {semester.title}
                      </h3>
                      <div className="space-y-4">
                        {semester.modules.map((module) => (
                          <Card key={module.title}>
                            <CardHeader>
                              <CardTitle>{module.title}</CardTitle>
                              {module.description && (
                                <CardDescription>
                                  {module.description}
                                </CardDescription>
                              )}
                            </CardHeader>
                            <CardContent>
                              <ul className="space-y-3">
                                {module.resources.map((resource) => (
                                  <li
                                    key={resource.title}
                                    className="flex items-center justify-between p-3 bg-background rounded-md border"
                                  >
                                    <div className="flex items-center gap-3">
                                      <Checkbox
                                        id={`${semester.id}-${module.title}-${resource.title}`}
                                        defaultChecked={resource.isCompleted}
                                      />
                                      <resource.Icon className="h-5 w-5 text-muted-foreground" />
                                      <label
                                        htmlFor={`${semester.id}-${module.title}-${resource.title}`}
                                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                      >
                                        {resource.title}
                                      </label>
                                    </div>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      asChild
                                    >
                                      <Link
                                        href={resource.url}
                                        target="_blank"
                                      >
                                        View
                                      </Link>
                                    </Button>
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
    </>
  );
}
