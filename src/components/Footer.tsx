import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/20 backdrop-blur-sm bg-background/50 mt-16">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">
              七星彩解梦网 - 让梦境指引您的幸运之路
            </span>
            <Sparkles className="h-4 w-4 text-accent animate-pulse-slow" />
          </div>
          
          <div className="flex items-center justify-center space-x-1 text-xs text-muted-foreground">
            <span>用心制作</span>
            <Heart className="h-3 w-3 text-red-500 fill-current" />
            <span>仅供娱乐 · 理性购彩</span>
          </div>
          
          <div className="mt-3 text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} 七星彩解梦网. 保留所有权利.
          </div>
        </div>
      </div>
    </footer>
  );
}