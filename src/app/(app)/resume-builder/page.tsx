import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Download } from 'lucide-react';

export default function ResumeBuilderPage() {
  return (
    <>
      <PageHeader
        title="AI Resume Builder"
        description="Craft a professional resume in minutes. Your details are pre-filled."
      >
        <Button variant="outline">
            <Download className="mr-2" />
            Download PDF
        </Button>
      </PageHeader>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Your Information</CardTitle>
              <CardDescription>
                Fill in the details below. Our AI will help you craft the perfect descriptions.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input id="fullName" defaultValue="Alex Doe" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue="alex.doe@example.com" />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="summary">Professional Summary</Label>
                    <div className="relative">
                        <Textarea id="summary" placeholder="A brief summary of your skills and career goals..." defaultValue="Driven and detail-oriented Computer Science student with a passion for developing innovative software solutions. Proficient in JavaScript, React, and Node.js." />
                        <Button variant="ghost" size="icon" className="absolute bottom-2 right-2 text-accent"><Sparkles /></Button>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="experience">Experience</Label>
                    <div className="relative">
                        <Textarea id="experience" placeholder="Your work experience..." />
                        <Button variant="ghost" size="icon" className="absolute bottom-2 right-2 text-accent"><Sparkles /></Button>
                    </div>
                </div>

                 <div className="space-y-2">
                    <Label>Projects</Label>
                    <p className="text-sm text-muted-foreground">Your projects from the 'Projects' section will be automatically included.</p>
                </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
                <CardTitle>Resume Preview</CardTitle>
                <CardDescription>This is how your generated resume will look.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="aspect-[8.5/11] w-full bg-muted rounded-lg p-4 border flex flex-col">
                    {/* Simplified Preview */}
                    <div className="text-center border-b pb-2 mb-2">
                        <h3 className="text-lg font-bold font-headline">Alex Doe</h3>
                        <p className="text-xs">alex.doe@example.com | 555-1234 | linkedin.com/in/alexdoe</p>
                    </div>
                    <h4 className="font-bold font-headline text-sm mt-2">Summary</h4>
                    <p className="text-xs text-muted-foreground">Driven and detail-oriented Computer Science student...</p>
                    <h4 className="font-bold font-headline text-sm mt-2">Experience</h4>
                     <p className="text-xs text-muted-foreground">[Your generated experience here]</p>
                    <h4 className="font-bold font-headline text-sm mt-2">Projects</h4>
                     <p className="text-xs text-muted-foreground"><strong>Task Management App:</strong> A simple app to manage daily tasks...</p>
                    <h4 className="font-bold font-headline text-sm mt-2">Education</h4>
                     <p className="text-xs text-muted-foreground">B.Tech in CSE, Tech University (2021-2025)</p>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
