import { Card, CardContent } from '@/components/ui/card';
import type { LucideIcon } from 'lucide-react';
import type { FC, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  Icon: LucideIcon;
  title: string;
  value: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export const StatsCard: FC<StatsCardProps> = ({
  Icon,
  title,
  value,
  description,
  children,
  className,
}) => {
  return (
    <Card className={cn(
      "relative overflow-hidden group border-foreground/5 bg-background/50 backdrop-blur-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 rounded-[2rem]",
      className
    )}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">{title}</p>
            <div className="text-3xl font-black font-headline tracking-tighter">{value}</div>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
            <Icon className="h-6 w-6" />
          </div>
        </div>

        {description && (
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-muted-foreground">{description}</span>
          </div>
        )}

        {children && <div className="mt-4">{children}</div>}
      </CardContent>
    </Card>
  );
};
