import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'StepAhead',
  description: 'Your personalized roadmap to a successful tech career.',
  icons: [
    {
      rel: 'icon',
      url: "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3e%3crect width='100' height='100' rx='20' fill='%234ab7ff' /%3e%3cpath fill='%23ffffff' d='M50 15, 60 30, 55 30, 55 50, 65 65, 65 70, 35 70, 35 65, 45 50, 45 30, 40 30z' /%3e%3c/svg%3e",
    },
  ],
};

import { AuthProvider } from '@/contexts/AuthContext';
import { ChatWidget } from '@/components/shared/chat-widget';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        <AuthProvider>
          {children}
          <ChatWidget />
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
