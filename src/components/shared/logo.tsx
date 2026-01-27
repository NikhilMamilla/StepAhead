import { cn } from '@/lib/utils';
import { Rocket } from 'lucide-react';
import Link from 'next/link';
import type { FC } from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: FC<LogoProps> = ({ className }) => {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-lg font-bold font-headline',
        className
      )}
    >
      <div className="p-1.5 bg-primary rounded-md text-primary-foreground">
        <Rocket className="h-5 w-5" />
      </div>
      <span>Step<span className="font-bold">Ahead</span></span>
    </Link>
  );
};
