'use client';

import { Button } from '@/components/ui/button';
import { MessageSquare, Send, Sparkles, Loader2, X, Minimize2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';
import { AnimatePresence, motion } from 'framer-motion';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([
    {
      content: "Hey! I'm StepAhead AI 👋 Career mentor. How's it going?",
      role: 'assistant',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    const updated = [...messages, { content: userMsg, role: 'user' as const }];
    setMessages(updated);
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updated }),
      });

      const data = await res.json();
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: data.text ?? 'Something went wrong.' },
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: 'Connection issue.' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] font-body">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="trigger"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
          >
            <Button
              size="icon"
              onClick={() => setIsOpen(true)}
              className="h-14 w-14 md:h-16 md:w-16 rounded-full shadow-xl bg-primary hover:bg-primary/90 transition-all border-4 border-white/10"
            >
              <div className="relative">
                <MessageSquare className="h-6 w-6 md:h-7 md:w-7 text-primary-foreground" />
                <Sparkles className="absolute -top-1.5 -right-1.5 h-4 w-4 text-accent animate-pulse" />
              </div>
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="chat-box"
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            className="w-[calc(100vw-3rem)] sm:w-[380px] h-[520px] max-h-[70vh] bg-background border border-foreground/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden glass-card"
          >
            {/* Header */}
            <div className="p-4 border-b border-foreground/5 bg-primary/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold tracking-tight text-foreground">StepAhead Mentor</p>
                  <p className="text-[10px] text-muted-foreground font-semibold flex items-center gap-1 uppercase tracking-wider">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    Online
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full hover:bg-foreground/5 text-muted-foreground"
                onClick={() => setIsOpen(false)}
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={cn(
                      'flex flex-col space-y-1',
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    )}
                  >
                    <div
                      className={cn(
                        'px-4 py-2.5 rounded-2xl text-[13px] font-medium max-w-[85%] leading-snug',
                        msg.role === 'user'
                          ? 'bg-primary text-primary-foreground rounded-tr-sm'
                          : 'bg-muted/50 dark:bg-white/5 text-foreground/90 border border-foreground/5 rounded-tl-sm'
                      )}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-start">
                    <div className="bg-muted/30 px-4 py-2.5 rounded-2xl rounded-tl-sm">
                      <div className="flex gap-1">
                        <span className="h-1 w-1 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="h-1 w-1 bg-primary/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="h-1 w-1 bg-primary rounded-full animate-bounce" />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={bottomRef} className="h-1" />
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 bg-foreground/[0.02] border-t border-foreground/5">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Ask me anything..."
                  className="h-11 rounded-xl bg-background border-foreground/10 text-sm font-medium focus-visible:ring-primary shadow-sm"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  disabled={isLoading}
                />
                <Button
                  size="icon"
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="h-11 w-11 rounded-xl shrink-0 shadow-lg shadow-primary/10"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
