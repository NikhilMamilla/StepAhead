'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Search, Bell, Settings, LogOut, LayoutGrid, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export function Header() {
  const { user, signOut } = useAuth();
  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar-1');

  return (
    <header className="flex h-16 items-center gap-4 border-b border-foreground/5 bg-background/50 backdrop-blur-xl px-6 sticky top-0 z-30">
      <SidebarTrigger className="md:hidden h-9 w-9 rounded-lg hover:bg-foreground/5 hover:text-foreground mr-2 transition-colors" />

      <div className="hidden md:flex items-center gap-2 mr-4 text-muted-foreground/60">
        <LayoutGrid className="h-4 w-4" />
        <span className="text-xs font-bold uppercase tracking-widest">Dashboard</span>
        <span className="text-xs opacity-40">/</span>
      </div>

      <div className="flex-1 flex items-center max-w-2xl">
        <div className="relative w-full group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            type="search"
            placeholder="Search resources, projects..."
            className="w-full h-11 bg-foreground/5 border-none rounded-2xl pl-11 pr-4 focus-visible:ring-primary/20 transition-all font-medium text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 ml-auto">
        <Button variant="outline" size="sm" className="hidden xl:flex h-9 rounded-xl border-foreground/5 bg-foreground/5 gap-2 px-4 hover:bg-foreground/10 hover:text-primary transition-all group">
          <Sparkles className="h-3.5 w-3.5 text-primary group-hover:animate-pulse" />
          <span className="text-[11px] font-bold uppercase tracking-wider">Quick Action</span>
        </Button>

        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-2xl hover:bg-foreground/5 hover:text-foreground relative transition-colors">
          <Bell className="h-5 w-5 text-muted-foreground" />
          <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-primary rounded-full ring-2 ring-background" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-12 px-2 hover:bg-foreground/5 hover:text-foreground rounded-2xl gap-3 transition-all">
              <Avatar className="h-9 w-9 rounded-xl border-2 border-primary/20">
                {user?.photoURL ? (
                  <AvatarImage src={user.photoURL} alt={user.displayName || "User"} />
                ) : (
                  userAvatar && <AvatarImage asChild src={userAvatar.imageUrl}><Image src={userAvatar.imageUrl} width={36} height={36} alt={userAvatar.description} /></AvatarImage>
                )}
                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                  {user?.displayName?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="hidden lg:flex flex-col items-start text-left">
                <span className="text-sm font-bold sparking-tight">{user?.displayName || 'Pioneer'}</span>
                <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest leading-none">Standard Member</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl shadow-xl border-foreground/5">
            <DropdownMenuLabel className="px-3 py-2">
              <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">My Identity</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-foreground/5" />
            <DropdownMenuItem className="rounded-xl px-3 py-2 cursor-pointer gap-2 focus:bg-primary/10 focus:text-primary transition-colors">
              <Settings className="h-4 w-4" />
              <span className="text-sm font-bold">Account Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl px-3 py-2 cursor-pointer gap-2 focus:bg-primary/10 focus:text-primary transition-colors">
              <Bell className="h-4 w-4" />
              <span className="text-sm font-bold">Notifications</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-foreground/5" />
            <DropdownMenuItem
              onClick={() => signOut()}
              className="rounded-xl px-3 py-2 cursor-pointer gap-2 text-destructive focus:bg-destructive/10 focus:text-destructive transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm font-bold">Disconnect</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
