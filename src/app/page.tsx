import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Code, Rocket } from 'lucide-react';
import { Logo } from '@/components/shared/logo';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="absolute top-0 left-0 right-0 z-10 p-4">
        <nav className="container mx-auto flex justify-between items-center">
          <Logo />
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/signup">
                Sign Up <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="relative h-screen flex items-center justify-center text-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background"></div>

          <div className="relative z-10 container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="inline-flex items-center rounded-full py-1 px-4 text-sm mb-6 bg-primary/10 text-primary border border-primary/20">
                <Rocket className="mr-2 h-4 w-4 text-primary" />
                Launch Your Tech Career With Confidence
              </div>
              <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-foreground">
                Your Personal Roadmap to a{' '}
                <span className="text-primary">Tech Career</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                StepAhead provides interactive roadmaps, AI-powered tools, and curated resources to guide you from student to professional.
              </p>
              <div className="flex justify-center items-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/signup">
                    Get Started For Free
                    <ArrowRight className="ml-2" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/roadmap">
                    <Code className="mr-2" />
                    Explore Roadmap
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
