'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import {
  LayoutGrid,
  Map,
  Code2,
  FileText,
  Rocket,
  BookOpen,
  LogOut,
  Settings,
} from 'lucide-react';
import { Logo } from '@/components/shared/logo';
import { Header } from '@/components/shared/header';
import { ChatWidget } from '@/components/shared/chat-widget';

import { ProtectedRoute } from '@/components/auth/protected-route';
import { useAuth } from '@/contexts/AuthContext';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <SidebarWithLogout>{children}</SidebarWithLogout>
    </ProtectedRoute>
  );
}

function SidebarWithLogout({ children }: { children: React.ReactNode }) {
  const { signOut } = useAuth();

  return (
    <SidebarProvider>
      <Sidebar className="border-r border-foreground/5 bg-background/50 backdrop-blur-xl">
        <SidebarHeader className="h-16 flex items-center px-6 border-b border-foreground/5">
          <Logo className="justify-center translate-y-1" />
        </SidebarHeader>
        <SidebarContent className="px-3 py-6">
          <SidebarMenu className="gap-2">
            {[
              { href: '/dashboard', icon: LayoutGrid, label: 'Dashboard' },
              { href: '/roadmap', icon: Map, label: 'Roadmap' },
              { href: '/projects', icon: Code2, label: 'Projects' },
              { href: '/resume-builder', icon: FileText, label: 'Resume Builder' },
              { href: '/career-tools', icon: Rocket, label: 'Career Tools' },
              { href: '/resources', icon: BookOpen, label: 'Resources' },
            ].map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.label}
                  className="h-11 px-4 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-200 group"
                >
                  <Link href={item.href} className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-sm tracking-tight">{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-4 border-t border-foreground/5">
          <SidebarMenu className="gap-2">
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="Settings"
                className="h-11 px-4 rounded-xl hover:bg-foreground/5 hover:text-foreground transition-all"
              >
                <Settings className="h-5 w-5" />
                <span className="font-bold text-sm tracking-tight">Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip="Logout"
                onClick={() => signOut()}
                className="h-11 px-4 rounded-xl hover:bg-destructive/10 hover:text-destructive transition-all group"
              >
                <LogOut className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                <span className="font-bold text-sm tracking-tight">Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="overflow-x-hidden">
        <div className="flex flex-col h-screen overflow-x-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8">
            {children}
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
