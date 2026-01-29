import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { careerToolsData } from '@/lib/data';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function CareerToolsPage() {
  const categories = Array.from(new Set(careerToolsData.map(t => t.category)));

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-12 px-4 md:px-6">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1.5 mb-1">
          <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Success Kit</p>
        </div>
        <h1 className="text-3xl md:text-4xl font-black font-headline tracking-tight">
          Career <span className="text-primary italic">Elevator</span>
        </h1>
        <p className="text-muted-foreground font-medium text-base max-w-2xl">
          Supercharge your career readiness with our curated suite of professional tools and resources.
        </p>
      </div>

      <div className="space-y-12">
        {categories.map((category) => (
          <div key={category} className="space-y-6">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-black font-headline tracking-widest uppercase text-muted-foreground/80">
                {category}
              </h2>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-foreground/10 to-transparent" />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {careerToolsData
                .filter((t) => t.category === category)
                .map((tool) => (
                  <Link href={tool.url} key={tool.title} className="group outline-none">
                    <Card className="h-full border-foreground/5 bg-background shadow-xl hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 rounded-[2rem] overflow-hidden group-hover:scale-[1.01] flex flex-col">
                      <CardHeader className="p-6 flex flex-row items-start justify-between space-y-0">
                        <div className="space-y-1 pr-4">
                          <div className="flex items-center gap-2 mb-1">
                            {tool.category === 'AI Boosters' && (
                              <Sparkles className="h-3 w-3 text-primary" />
                            )}
                            <CardTitle className="font-headline font-black text-lg tracking-tight group-hover:text-primary transition-colors">
                              {tool.title}
                            </CardTitle>
                          </div>
                          <CardDescription className="text-sm font-medium leading-relaxed line-clamp-2">
                            {tool.description}
                          </CardDescription>
                        </div>
                        <div className={cn(
                          "p-4 rounded-2xl flex-shrink-0 transition-all duration-300 shadow-lg",
                          category === 'AI Boosters' ? "bg-primary text-white shadow-primary/20" : "bg-foreground/[0.03] text-foreground shadow-black/5"
                        )}>
                          <tool.Icon className="h-6 w-6" />
                        </div>
                      </CardHeader>
                      <CardContent className="p-6 pt-0 mt-auto flex items-center justify-between">
                        {tool.isComingSoon ? (
                          <Badge variant="secondary" className="rounded-lg text-[9px] font-black uppercase tracking-widest px-2 py-0.5 opacity-60">
                            Coming Soon
                          </Badge>
                        ) : (
                          <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                            Launch Tool <ArrowRight className="h-3 w-3" />
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
