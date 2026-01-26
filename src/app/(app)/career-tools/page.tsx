import { PageHeader } from '@/components/shared/page-header';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { careerToolsData } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CareerToolsPage() {
  return (
    <>
      <PageHeader
        title="Career Tools"
        description="Enhance your professional presence and career readiness."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {careerToolsData.map((tool) => (
          <Link href={tool.url} key={tool.title} className="group">
            <Card className="h-full transition-all group-hover:border-primary group-hover:shadow-md">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="space-y-1">
                    <CardTitle>{tool.title}</CardTitle>
                    <CardDescription>{tool.description}</CardDescription>
                </div>
                <div className="p-3 bg-primary/10 rounded-md text-primary">
                    <tool.Icon className="h-6 w-6" />
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
