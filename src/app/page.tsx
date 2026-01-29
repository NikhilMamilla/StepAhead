'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Code, Sparkles } from 'lucide-react';
import { Logo } from '@/components/shared/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <div className="relative h-screen flex flex-col overflow-hidden bg-background selection:bg-primary/30 font-body">
      {/* Background Section */}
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

      {/* Header */}
      <header className="relative z-50 p-4 md:p-6 w-full animate-in fade-in duration-700">
        <nav className="container mx-auto flex justify-between items-center">
          <Logo />
          <div className="flex items-center gap-4 md:gap-6">
            <Link
              href="/login"
              className="text-sm font-bold hover:text-primary transition-colors py-2"
            >
              Login
            </Link>
            <Button asChild className="rounded-xl shadow-lg shadow-primary/25 px-5 md:px-7 font-bold h-10 md:h-11 text-sm bg-primary hover:bg-primary/90">
              <Link href="/signup" className="flex items-center gap-2">
                Sign Up <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-4">
        <section className="container mx-auto text-center max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full py-1.5 px-4 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-4 md:mb-6 bg-primary/10 text-primary border border-primary/20 animate-in slide-in-from-bottom-4 duration-1000">
            <Sparkles className="h-3 md:h-3.5 w-3 md:w-3.5" />
            Empowering Next-Gen Engineers
          </div>

          <h1 className="font-headline text-5xl md:text-6xl lg:text-8xl font-black tracking-tight mb-4 md:mb-6 leading-[1.1] animate-in slide-in-from-bottom-8 duration-1000 delay-100">
            Professional <span className="text-primary">Roadmap</span> <br />
            Starts Here
          </h1>

          <p className="text-sm md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8 md:mb-10 font-medium leading-relaxed drop-shadow-sm px-4">
            Transition from student to pro with AI-powered roadmaps
            and real-time tracking. Everything you need to excel.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-5 px-6 sm:px-0">
            <Button size="lg" asChild className="w-full sm:w-auto h-11 md:h-13 px-8 md:px-10 text-base md:text-lg rounded-2xl shadow-xl shadow-primary/25 hover:scale-105 transition-all font-bold">
              <Link href="/signup" className="flex items-center justify-center gap-2">
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto h-11 md:h-13 px-8 md:px-10 text-base md:text-lg rounded-2xl glass border-primary/20 hover:bg-white/10 transition-all font-bold text-foreground">
              <Link href="/roadmap" className="flex items-center justify-center gap-2">
                <Code className="h-5 w-5 opacity-70" />
                Explore Paths
              </Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 px-6 w-full animate-in fade-in duration-1000 delay-300 translate-y-0">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs font-bold gap-4">
          <p className="text-foreground/70 order-2 md:order-1">© 2026 StepAhead. Built for the future.</p>
          <div className="flex gap-6 md:gap-10 uppercase tracking-widest order-1 md:order-2">
            <Link href="#" className="text-foreground/70 hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="text-foreground/70 hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="text-foreground/70 hover:text-primary transition-colors">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
