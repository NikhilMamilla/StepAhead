'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { projectsData as initialProjects } from '@/lib/data';
import { Github, PlusCircle, ExternalLink, Code2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function ProjectsPage() {
  const [projects, setProjects] = useState(initialProjects);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    category: 'Minor',
    techStack: '',
    githubUrl: '#'
  });

  const handleAddProject = () => {
    if (!newProject.title || !newProject.description) return;

    const project = {
      id: Date.now().toString(),
      title: newProject.title,
      description: newProject.description,
      imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80', // Default placeholder
      category: newProject.category as 'Minor' | 'Major',
      techStack: newProject.techStack.split(',').map(s => s.trim()).filter(Boolean),
      githubUrl: newProject.githubUrl,
      imageHint: 'Software development context'
    };

    setProjects([project, ...projects]);
    setNewProject({ title: '', description: '', category: 'Minor', techStack: '', githubUrl: '#' });
    setIsDialogOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12 px-4 md:px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Portfolio</p>
          </div>
          <h1 className="text-3xl md:text-4xl font-black font-headline tracking-tight">
            Your <span className="text-primary italic">Projects</span>
          </h1>
          <p className="text-muted-foreground font-medium text-base">
            Showcase your engineering skills with minor and major projects.
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-2xl h-11 px-6 font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Your Project
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] rounded-[2rem] border-foreground/5 bg-background/95 backdrop-blur-xl">
            <DialogHeader>
              <DialogTitle className="font-headline font-black text-2xl">New Project</DialogTitle>
              <DialogDescription className="font-medium text-muted-foreground">
                Add a new project to your engineering portfolio.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Project Title</Label>
                <Input
                  id="title"
                  placeholder="e.g. AI Content Engine"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  className="rounded-xl border-foreground/10 bg-foreground/[0.02]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Briefly describe what you built..."
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="rounded-xl border-foreground/10 bg-foreground/[0.02] min-h-[80px] resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Category</Label>
                  <select
                    id="category"
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    className="w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] h-10 px-3 text-sm font-medium focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Minor">Minor</option>
                    <option value="Major">Major</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tech" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Tech Stack</Label>
                  <Input
                    id="tech"
                    placeholder="React, Node, etc."
                    value={newProject.techStack}
                    onChange={(e) => setNewProject({ ...newProject, techStack: e.target.value })}
                    className="rounded-xl border-foreground/10 bg-foreground/[0.02]"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddProject} className="w-full rounded-xl font-bold h-11">
                Save Project
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="group flex flex-col border-foreground/5 bg-background shadow-xl rounded-[2rem] overflow-hidden transition-all hover:scale-[1.01] hover:shadow-2xl hover:shadow-primary/5">
            <div className="relative h-56 w-full overflow-hidden">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint={project.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60" />
              <div className="absolute top-4 right-4">
                <Badge className={cn(
                  "rounded-full px-3 py-1 font-black text-[10px] uppercase tracking-widest border-none",
                  project.category === 'Major' ? 'bg-primary text-white' : 'bg-secondary text-secondary-foreground'
                )}>
                  {project.category}
                </Badge>
              </div>
            </div>
            <CardHeader className="p-6 pb-2">
              <CardTitle className="font-headline font-black text-xl tracking-tight group-hover:text-primary transition-colors">{project.title}</CardTitle>
              <CardDescription className="line-clamp-2 text-sm font-medium text-muted-foreground leading-relaxed">
                {project.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-2 flex-grow">
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="outline" className="rounded-lg text-[10px] font-bold uppercase tracking-wider py-0.5 border-foreground/10 bg-foreground/[0.02]">
                    <Code2 className="h-2.5 w-2.5 mr-1 opacity-60" />
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="p-6 pt-0">
              <Button asChild className="w-full rounded-2xl h-12 font-black shadow-lg shadow-black/5 hover:shadow-primary/20 transition-all border border-foreground/5 bg-foreground/[0.03] text-foreground hover:bg-primary hover:text-white dark:hover:text-black">
                <Link href={project.githubUrl} target="_blank">
                  <Github className="mr-2 h-4 w-4" />
                  View Repository
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
