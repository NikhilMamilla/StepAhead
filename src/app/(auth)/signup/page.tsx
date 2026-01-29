'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function SignupPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signInWithGoogle } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Passwords do not match",
        description: "Please check your passwords.",
      });
      return;
    }

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, {
        displayName: `${firstName} ${lastName}`,
      });
      toast({
        title: "Account Created",
        description: "Welcome back!",
        className: "bg-emerald-500 text-white border-none",
      });
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: "Please check your details and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      await signInWithGoogle();
      toast({
        title: "Google Signup Successful",
        className: "bg-emerald-500 text-white border-none",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Google Signup Failed",
        description: error.message,
      });
    }
  };

  return (
    <div className="space-y-4 flex flex-col items-center w-full max-h-[90vh]">
      <div className="text-center space-y-0.5">
        <h1 className="text-3xl font-black font-headline tracking-tighter text-foreground">
          Sign Up
        </h1>
        <p className="text-xs text-muted-foreground font-medium">
          Create your account to get started
        </p>
      </div>

      <form onSubmit={handleSignup} className="space-y-2.5 w-full max-w-[340px]">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label htmlFor="first-name" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground ml-1">First Name</Label>
            <Input
              id="first-name"
              placeholder="First"
              className="h-10 bg-white/50 dark:bg-white/5 border-foreground/10 rounded-xl text-sm"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="last-name" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground ml-1">Last Name</Label>
            <Input
              id="last-name"
              placeholder="Last"
              className="h-10 bg-white/50 dark:bg-white/5 border-foreground/10 rounded-xl text-sm"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground ml-1">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="pl-9 h-10 bg-white/50 dark:bg-white/5 border-foreground/10 rounded-xl text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <Label htmlFor="password" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground ml-1">Create Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create password"
              className="pl-9 pr-9 h-10 bg-white/50 dark:bg-white/5 border-foreground/10 rounded-xl text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground p-1"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <Label htmlFor="confirm-password" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground ml-1">Confirm Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              id="confirm-password"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm password"
              className="pl-9 pr-9 h-10 bg-white/50 dark:bg-white/5 border-foreground/10 rounded-xl text-sm"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <Button type="submit" className="w-full h-11 rounded-xl text-sm font-bold shadow-lg shadow-primary/10 mt-1" disabled={loading}>
          {loading ? 'Creating Account...' : 'Sign Up'}
          {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
        </Button>

        <div className="relative py-0.5">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-foreground/5" /></div>
          <div className="relative flex justify-center text-[10px] uppercase tracking-wider"><span className="bg-transparent px-3 text-muted-foreground font-bold">Or</span></div>
        </div>

        <Button
          variant="outline"
          type="button"
          className="w-full h-10 rounded-xl text-xs font-bold border-foreground/10 hover:bg-foreground/10 hover:text-foreground transition-all duration-200"
          onClick={handleGoogleSignup}
        >
          <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Sign in with Google
        </Button>
      </form>

      <div className="text-center font-bold text-[10px] uppercase tracking-wider text-muted-foreground/60">
        Already registered?{' '}
        <Link href="/login" className="text-primary font-bold hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}
