import { PageHeader } from '@/components/shared/page-header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { roadmapData } from '@/lib/data';
import { CheckCircle2, Circle } from 'lucide-react';
import Link from 'next/link';

export default function RoadmapPage() {
  return (
    <>
      <PageHeader
        title="Your Learning Roadmap"
        description="A semester-wise guide from fundamentals to advanced topics."
      />
      <Accordion type="single" collapsible defaultValue="item-1" className="w-full space-y-4">
        {roadmapData.map((semester) => (
          <AccordionItem value={`item-${semester.id}`} key={semester.id} className="border-none">
            <AccordionTrigger className="bg-card p-4 rounded-lg hover:no-underline text-lg font-semibold font-headline">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary/10 rounded-md text-primary">
                        <CheckCircle2 />
                    </div>
                    <div>
                        <h3 className="text-left">{semester.title}</h3>
                        <p className="text-sm text-muted-foreground font-normal text-left">{semester.description}</p>
                    </div>
                </div>
            </AccordionTrigger>
            <AccordionContent className="p-2 md:p-4">
              <div className="grid gap-4 md:pl-16">
                {semester.modules.map((module) => (
                    <Card key={module.title}>
                        <CardHeader>
                            <CardTitle>{module.title}</CardTitle>
                            <CardDescription>{module.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {module.resources.map((resource) => (
                                    <li key={resource.title} className="flex items-center justify-between p-3 bg-background rounded-md border">
                                        <div className="flex items-center gap-3">
                                            <Checkbox id={resource.title} defaultChecked={resource.isCompleted}/>
                                            <resource.Icon className="h-5 w-5 text-muted-foreground" />
                                            <label htmlFor={resource.title} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                              {resource.title}
                                            </label>
                                        </div>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={resource.url} target="_blank">View</Link>
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  );
}
