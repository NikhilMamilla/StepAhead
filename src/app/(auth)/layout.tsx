'use client';

import { Logo } from '@/components/shared/logo';
import { Sparkles, CheckCircle2, Rocket, LayoutDashboard } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isLoginPage = pathname?.includes('login');
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-4 bg-background overflow-hidden selection:bg-primary/20">
      {/* Landing Page Sync Background */}
      <div className="absolute inset-0 z-0">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/60 to-background/30 backdrop-blur-[1px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl grid lg:grid-cols-2 glass-card rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 min-h-[580px]">
        {/* Left Side - Form Area */}
        <div className="flex items-center justify-center p-8 bg-white/10 dark:bg-black/20 backdrop-blur-xl">
          <div className="w-full max-w-[340px] animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="space-y-6">
              <Logo className="justify-center text-2xl mb-8 translate-y-2" />
              {children}
            </div>
          </div>
        </div>

        {/* Right Side - Dynamic Professional Content */}
        <div className="hidden lg:flex flex-col justify-center p-16 bg-muted/30 border-l border-white/5 relative overflow-hidden">
          <div className="space-y-8 max-w-sm animate-in fade-in slide-in-from-right-4 duration-700">
            {isLoginPage ? (
              <>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest border border-primary/20">
                  <LayoutDashboard className="h-3 w-3" />
                  Continue Progress
                </div>

                <div className="space-y-4">
                  <h2 className="text-4xl font-headline font-black leading-tight tracking-tighter text-foreground">
                    Your <span className="text-primary italic">Roadmap</span> <br />
                    is <span className="text-gradient">Waiting.</span>
                  </h2>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                    Log back in to track your achievements, update your skills, and stay on course for your technical milestones.
                  </p>
                </div>

                <div className="space-y-3 pt-4">
                  {[
                    "View updated skill matrices",
                    "Resume pending project tasks",
                    "Check mentor feedback logs"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-semibold text-foreground/80">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {text}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-widest border border-emerald-500/20">
                  <Rocket className="h-3 w-3" />
                  New Adventure
                </div>

                <div className="space-y-4">
                  <h2 className="text-4xl font-headline font-black leading-tight tracking-tighter text-foreground">
                    Start your <span className="text-emerald-500 italic">Technical</span> <br />
                    Legacy <span className="text-gradient text-emerald-500">Today.</span>
                  </h2>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                    Join StepAhead to transform your learning into a structured professional identity that recruiters notice.
                  </p>
                </div>

                <div className="space-y-3 pt-4">
                  {[
                    "Generate custom pathing",
                    "Build industry-ready profiles",
                    "Unlock career guidance tools"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-semibold text-foreground/80">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      {text}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Subtle Decorative Gradient */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
        </div>
      </div>
    </div>
  );
}
