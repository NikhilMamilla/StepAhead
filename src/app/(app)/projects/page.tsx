import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { projectsData } from '@/lib/data';
import { Github, PlusCircle } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        description="Showcase your skills with these minor and major projects."
      >
        <Button>
          <PlusCircle className="mr-2" />
          Add Your Project
        </Button>
      </PageHeader>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project) => (
          <Card key={project.id} className="flex flex-col">
            <div className="relative h-48 w-full">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                className="object-cover rounded-t-lg"
                data-ai-hint={project.imageHint}
              />
            </div>
            <CardHeader>
              <div className='flex justify-between items-start'>
                <CardTitle>{project.title}</CardTitle>
                <Badge variant={project.category === 'Major' ? 'default' : 'secondary'}>{project.category}</Badge>
              </div>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href="#">
                  <Github className="mr-2" />
                  View on GitHub
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}
