'use client';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet';
import { Textarea } from '@/components/ui/textarea';
import { Bot, Send, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';

interface Message {
    text: string;
    isUser: boolean;
}

export function ChatWidget() {
    const [messages, setMessages] = useState<Message[]>([
        { text: "Hello! I'm the StepAhead AI assistant. How can I help you with your career path today?", isUser: false }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (input.trim()) {
            setMessages([...messages, { text: input, isUser: true }]);
            // Simulate AI response
            setTimeout(() => {
                 setMessages(prev => [...prev, { text: "That's a great question! Based on your progress, I'd suggest focusing on building a project with React and Node.js to solidify your full-stack skills.", isUser: false }]);
            }, 1000)
            setInput('');
        }
    }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="default"
          size="icon"
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg bg-accent hover:bg-accent/90"
        >
          <Bot className="h-8 w-8" />
          <span className="sr-only">Open AI Chat</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline">AI Doubt Solver</SheetTitle>
          <SheetDescription>
            Ask me anything about your roadmap, career, or tech concepts.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="flex-grow my-4 pr-4">
            <div className="space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={cn("flex items-start gap-3", msg.isUser && "justify-end")}>
                        {!msg.isUser && (
                            <Avatar className="h-8 w-8">
                                <AvatarFallback><Bot size={20} /></AvatarFallback>
                            </Avatar>
                        )}
                        <div className={cn("rounded-lg p-3 max-w-[80%] text-sm", msg.isUser ? "bg-primary text-primary-foreground" : "bg-muted")}>
                           {msg.text}
                        </div>
                         {msg.isUser && (
                            <Avatar className="h-8 w-8">
                                <AvatarFallback><User size={20} /></AvatarFallback>
                            </Avatar>
                        )}
                    </div>
                ))}
            </div>
        </ScrollArea>
        <SheetFooter>
            <div className="flex w-full items-center space-x-2">
                <Input 
                    placeholder="Type your message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <Button onClick={handleSend}><Send className="h-4 w-4" /></Button>
            </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
