import { PageHeader } from '@/components/shared/page-header';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { resourcesData } from '@/lib/data';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ResourcesPage() {
    const categories = ['All', ...Array.from(new Set(resourcesData.map(r => r.category)))];

  return (
    <>
      <PageHeader
        title="Curated Resources"
        description="A handpicked list of tools and platforms to accelerate your growth."
      />
      <Tabs defaultValue="All" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-6">
            {categories.map(category => (
                <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
        </TabsList>
        
        {categories.map(category => (
            <TabsContent key={category} value={category}>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {resourcesData.filter(r => category === 'All' || r.category === category).map((resource) => (
                    <Link href={resource.url} key={resource.title} target="_blank" className="group">
                        <Card className="h-full transition-all group-hover:border-primary group-hover:shadow-md">
                        <CardHeader>
                            <div className="flex items-center gap-4 mb-2">
                                <div className="p-3 bg-primary/10 rounded-md text-primary">
                                    <resource.Icon className="h-6 w-6" />
                                </div>
                                <CardTitle>{resource.title}</CardTitle>
                            </div>
                            <CardDescription>{resource.description}</CardDescription>
                        </CardHeader>
                        </Card>
                    </Link>
                    ))}
                </div>
            </TabsContent>
        ))}
        
      </Tabs>
    </>
  );
}
