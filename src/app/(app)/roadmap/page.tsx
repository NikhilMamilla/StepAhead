'use client';

import { useState } from 'react';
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

export default function RoadmapPage() {
  const [activeStageId, setActiveStageId] = useState(roadmapStages[0].id);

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

  const getSemestersForStage = (stageId: string) => {
    const stage = roadmapStages.find((s) => s.id === stageId);
    if (!stage) return [];
    return roadmapData.filter((s) => stage.semesters.includes(s.id));
  };

  const overallProgress = calculateProgress(roadmapData);
  const activeStage = roadmapStages.find((s) => s.id === activeStageId);
  const activeSemesters = getSemestersForStage(activeStageId);

  return (
    <>
      <PageHeader
        title="Learning Roadmap"
        description="Structured learning paths designed for B.Tech students"
      />

      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roadmapStages.map((stage) => {
            const stageSemesters = roadmapData.filter((s) =>
              stage.semesters.includes(s.id)
            );
            const progress = calculateProgress(stageSemesters);
            return (
              <Card
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={cn(
                  'cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1',
                  activeStageId === stage.id
                    ? 'border-primary ring-2 ring-primary'
                    : 'border-border'
                )}
              >
                <CardContent className="p-5 flex flex-col justify-between h-full">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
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
                  <div className="mt-4">
                    <Progress value={progress} className="h-2" />
                    <p className="text-sm text-muted-foreground mt-2">
                      {Math.round(progress)}%
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-8 p-6 rounded-lg bg-chart-2/10">
            <div className="flex justify-between items-center mb-2">
                <p className="text-lg font-semibold text-chart-2">Overall Progress</p>
                <p className="text-lg font-bold text-chart-2">{Math.round(overallProgress)}%</p>
            </div>
            <Progress value={overallProgress} className="h-3 bg-chart-2/30 [&>div]:bg-chart-2" />
        </div>
      </div>

      <div>
        {activeStage && (
          <h2 className="text-3xl font-bold font-headline mb-6">
            {activeStage.subtitle}
          </h2>
        )}
        <div className="space-y-8">
          {activeSemesters.map((semester) => (
            <div key={semester.id}>
              <h3 className="text-2xl font-semibold font-headline mb-4 pb-2 border-b-2 border-primary">
                {semester.title}
              </h3>
              <div className="space-y-4">
                {semester.modules.map((module) => (
                  <Card key={module.title}>
                    <CardHeader>
                      <CardTitle>{module.title}</CardTitle>
                      <CardDescription>{module.description}</CardDescription>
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
                            <Button variant="outline" size="sm" asChild>
                              <Link href={resource.url} target="_blank">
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
      </div>
    </>
  );
}
