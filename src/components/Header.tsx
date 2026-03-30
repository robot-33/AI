import React from 'react';
import { Button } from '@/components/ui/button';
import { History, Sparkles } from 'lucide-react';

interface HeaderProps {
  onHistoryToggle: () => void;
}

export function Header({ onHistoryToggle }: HeaderProps) {
  return (
    <header className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Sparkles className="h-8 w-8 text-primary animate-pulse" />
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full animate-ping"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                七星彩解梦网
              </h1>
              <p className="text-sm text-muted-foreground">
                梦境预测 · 数字启示
              </p>
            </div>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onHistoryToggle}
            className="flex items-center space-x-2 hover:bg-primary/10 transition-all duration-300"
          >
            <History className="h-4 w-4" />
            <span>历史记录</span>
          </Button>
        </div>
      </div>
    </header>
  );
}