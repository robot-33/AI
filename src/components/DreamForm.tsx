import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Moon, Star } from 'lucide-react';

interface DreamFormProps {
  onSubmit: (dream: string) => void;
}

export function DreamForm({ onSubmit }: DreamFormProps) {
  const [dream, setDream] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dream.trim()) return;
    
    setIsSubmitting(true);
    // 模拟处理时间
    await new Promise(resolve => setTimeout(resolve, 1500));
    onSubmit(dream);
    setIsSubmitting(false);
  };

  const exampleDreams = [
    "梦见自己在清澈的湖水中游泳",
    "梦见满天繁星坠落到手中",
    "梦见古老的寺庙和金色的佛像",
    "梦见飞翔在云层之上"
  ];

  const handleExampleClick = (example: string) => {
    setDream(example);
  };

  return (
    <div className="space-y-8">
      {/* 主要表单卡片 */}
      <Card className="border-border/30 shadow-2xl animate-float">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <Moon className="h-12 w-12 text-primary animate-pulse" />
              <Star className="absolute -top-2 -right-2 h-6 w-6 text-accent animate-pulse-slow" />
            </div>
          </div>
          <CardTitle className="text-3xl">分享您的梦境</CardTitle>
          <CardDescription className="text-base mt-2">
            详细描述您最近的梦境，我们的智能系统将为您解析出幸运的七星彩数字
          </CardDescription>
        </CardHeader>
        
        <form onSubmit={handleSubmit}>
          <CardContent>
            <div className="space-y-4">
              <Textarea
                value={dream}
                onChange={(e) => setDream(e.target.value)}
                placeholder="请详细描述您的梦境...比如：我梦见自己在一片花海中奔跑，天空中有七彩的蝴蝶飞舞..."
                className="min-h-[150px] text-lg p-4 bg-card/50 border-border/50 focus:border-primary focus:ring-primary/30 transition-all duration-300 resize-none"
                disabled={isSubmitting}
              />
              
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4" />
                <span>建议描述梦境中的关键元素、情感和场景细节</span>
              </div>
            </div>
          </CardContent>
          
          <CardFooter className="flex flex-col space-y-4">
            <Button 
              type="submit" 
              className="w-full text-lg py-3 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all duration-300"
              disabled={!dream.trim() || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground mr-2"></div>
                  正在解析梦境...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  解析梦境获得幸运数字
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {/* 示例梦境卡片 */}
      <Card className="border-border/20 bg-card/30 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-xl flex items-center">
            <Sparkles className="mr-2 h-5 w-5 text-accent" />
            梦境示例
          </CardTitle>
          <CardDescription>
            点击以下示例快速体验梦境解析功能
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {exampleDreams.map((example, index) => (
              <button
                key={index}
                onClick={() => handleExampleClick(example)}
                className="text-left p-3 rounded-lg border border-border/30 bg-card/20 hover:bg-primary/10 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex items-start space-x-2">
                  <div className="mt-1 flex-shrink-0">
                    <div className="h-2 w-2 rounded-full bg-primary/60 group-hover:bg-primary transition-colors"></div>
                  </div>
                  <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {example}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 特色说明卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="text-center border-border/20 bg-card/20 backdrop-blur-sm hover:bg-card/30 transition-all duration-300">
          <CardContent className="pt-6">
            <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Moon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">深度解析</h3>
            <p className="text-sm text-muted-foreground">
              基于梦境心理学和传统文化的智能分析算法
            </p>
          </CardContent>
        </Card>
        
        <Card className="text-center border-border/20 bg-card/20 backdrop-blur-sm hover:bg-card/30 transition-all duration-300">
          <CardContent className="pt-6">
            <div className="mx-auto h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-3">
              <Star className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-semibold mb-2">精准预测</h3>
            <p className="text-sm text-muted-foreground">
              将梦境元素转化为具体的七星彩前四位数字组合
            </p>
          </CardContent>
        </Card>
        
        <Card className="text-center border-border/20 bg-card/20 backdrop-blur-sm hover:bg-card/30 transition-all duration-300">
          <CardContent className="pt-6">
            <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">神秘体验</h3>
            <p className="text-sm text-muted-foreground">
              沉浸式的占卜体验，感受古老智慧与现代科技的结合
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}