import { PageHeader } from '@/components/shared/page-header';
import { StatsCard } from '@/components/dashboard/stats-card';
import {
  CheckCircle,
  TrendingUp,
  ClipboardList,
  Flame,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ProgressChart } from '@/components/dashboard/progress-chart';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Welcome Back, Alex!"
        description="Here's a snapshot of your journey on StepAhead."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          Icon={TrendingUp}
          title="Overall Progress"
          value="42%"
          description="+5% from last week"
        >
          <Progress value={42} className="mt-2 h-2" />
        </StatsCard>
        <StatsCard
          Icon={CheckCircle}
          title="Tasks Completed"
          value="84"
          description="2 new tasks today"
        />
        <StatsCard
          Icon={ClipboardList}
          title="Projects Uploaded"
          value="3"
          description="1 minor, 2 major"
        />
        <StatsCard
          Icon={Flame}
          title="Daily Streak"
          value="12 Days"
          description="Keep it going!"
        />
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Tasks completed this week.</CardDescription>
          </CardHeader>
          <CardContent>
            <ProgressChart />
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Daily DSA Challenge</CardTitle>
            <CardDescription>Stay sharp with daily problems.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold">Two Sum</h4>
                <p className="text-sm text-muted-foreground mt-1">Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.</p>
            </div>
            <Button className="w-full">
                Solve on LeetCode <ArrowRight className="ml-2" />
            </Button>
          </CardContent>
           <CardHeader>
            <CardTitle>Continue Learning</CardTitle>
            <CardDescription>Your next step in the roadmap.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-4">
                    <BookOpen className="h-8 w-8 text-primary" />
                    <div>
                        <h4 className="font-semibold">Data Structures & Algorithms (DSA)</h4>
                        <p className="text-sm text-muted-foreground">Intro to Data Structures</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/roadmap"><ArrowRight /></Link>
                </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
