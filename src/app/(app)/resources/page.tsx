import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { resourcesData } from '@/lib/data';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExternalLink, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ResourcesPage() {
  const categories = ['All', ...Array.from(new Set(resourcesData.map(r => r.category)))];

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-12 px-4 md:px-6">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1.5 mb-1">
          <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Knowledge Base</p>
        </div>
        <h1 className="text-3xl md:text-4xl font-black font-headline tracking-tight">
          Learning <span className="text-primary italic">Library</span>
        </h1>
        <p className="text-muted-foreground font-medium text-base max-w-2xl">
          A high-quality, handpicked collection of platforms and tools to accelerate your engineering journey.
        </p>
      </div>

      <Tabs defaultValue="All" className="w-full space-y-8">
        <div className="sticky top-[80px] z-10 py-4 bg-background/80 backdrop-blur-md -mx-4 px-4">
          <TabsList className="inline-flex h-12 items-center justify-center rounded-2xl bg-foreground/[0.03] p-1.5 text-muted-foreground border border-foreground/5 overflow-x-auto max-w-full">
            {categories.map(category => (
              <TabsTrigger
                key={category}
                value={category}
                className="rounded-xl px-6 py-2 text-xs font-black uppercase tracking-widest data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {categories.map(category => (
          <TabsContent key={category} value={category} className="mt-0">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {resourcesData.filter(r => category === 'All' || r.category === category).map((resource) => (
                <Link href={resource.url} key={resource.title} target="_blank" className="group flex">
                  <Card className="flex flex-col w-full border-foreground/5 bg-background shadow-xl hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 rounded-[2rem] overflow-hidden group-hover:scale-[1.01]">
                    <CardHeader className="p-7 flex flex-row items-start gap-5 space-y-0">
                      <div className="p-4 rounded-2xl bg-foreground/[0.03] text-foreground group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-lg shadow-black/5">
                        <resource.Icon className="h-6 w-6" />
                      </div>
                      <div className="space-y-1.5 pt-1">
                        <CardTitle className="font-headline font-black text-xl tracking-tight group-hover:text-primary transition-colors">{resource.title}</CardTitle>
                        <CardDescription className="text-sm font-medium leading-relaxed line-clamp-2">{resource.description}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="px-7 pb-7 pt-0 mt-auto">
                      <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                        Visit Platform <ExternalLink className="h-3 w-3" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
