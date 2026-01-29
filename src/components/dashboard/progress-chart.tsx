"use client";

import { Bar, BarChart, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

interface ProgressChartProps {
  data: { day: string; tasks: number }[];
}

const chartConfig = {
  tasks: {
    label: 'Tasks Completed',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function ProgressChart({ data }: ProgressChartProps) {
  const chartData = data.map(d => ({ name: d.day, tasks: d.tasks }));

  return (
    <ChartContainer config={chartConfig} className="w-full h-full min-h-[160px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 25 }}>
          <XAxis
            dataKey="name"
            stroke="currentColor"
            fontSize={9}
            fontWeight={800}
            tickLine={false}
            axisLine={false}
            className="text-muted-foreground/40 uppercase tracking-[0.15em]"
            dy={16}
          />
          <Tooltip
            cursor={{ fill: 'hsl(var(--primary) / 0.05)', radius: 6 }}
            content={<ChartTooltipContent hideLabel />}
          />
          <Bar
            dataKey="tasks"
            fill="var(--color-tasks)"
            radius={[6, 6, 6, 6]}
            barSize={28}
            className="drop-shadow-[0_0_8px_rgba(var(--primary),0.1)]"
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
