import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Copy, RotateCcw, Star, Moon } from 'lucide-react';
import type { DreamResult } from '@/App';

interface ResultDisplayProps {
  result: DreamResult;
  onNewDream: () => void;
}

export function ResultDisplay({ result, onNewDream }: ResultDisplayProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(result.numbers);
  };

  return (
    <div className="space-y-6">
      {/* 主要结果卡片 */}
      <Card className="border-border/30 shadow-2xl bg-gradient-to-br from-card to-card/80 backdrop-blur-sm animate-in slide-in-from-bottom-4 duration-500">
        <CardHeader className="text-center pb-6">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="h-16 w-16 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center animate-pulse-glow">
                <Sparkles className="h-8 w-8 text-primary-foreground" />
              </div>
              <Star className="absolute -top-2 -right-2 h-6 w-6 text-yellow-400 animate-pulse" />
              <Star className="absolute -bottom-2 -left-2 h-4 w-4 text-accent animate-pulse-slow" />
            </div>
          </div>
          <CardTitle className="text-3xl">梦境解析完成</CardTitle>
          <CardDescription className="text-base mt-2">
            根据您的梦境描述，我们为您解析出了专属的幸运数字
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* 梦境内容 */}
          <div className="bg-card/30 rounded-lg p-4 border border-border/20">
            <h3 className="font-semibold text-lg mb-2 flex items-center">
              <Moon className="mr-2 h-5 w-5 text-primary" />
              您的梦境
            </h3>
            <p className="text-muted-foreground">{result.dream}</p>
          </div>
          
          {/* 幸运数字展示 */}
          <div className="text-center py-8">
            <h3 className="text-xl font-semibold mb-4 text-foreground">七星彩前四位数字</h3>
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl px-8 py-6 border border-primary/30 shadow-lg">
              {result.numbers.split('').map((digit: string, index: number) => (
                <div 
                  key={index}
                  className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-primary-foreground shadow-lg animate-in zoom-in-50 duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {digit}
                </div>
              ))}
            </div>
            <p className="mt-4 text-muted-foreground">
              这组数字蕴含着您梦境中的神秘能量
            </p>
          </div>
          
          {/* 解释说明 */}
          <div className="bg-card/30 rounded-lg p-4 border border-border/20">
            <h3 className="font-semibold text-lg mb-2 flex items-center">
              <Sparkles className="mr-2 h-5 w-5 text-accent" />
              解梦解读
            </h3>
            <p className="text-muted-foreground leading-relaxed">{result.interpretation}</p>
          </div>
          
          {/* 使用建议 */}
          <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
            <h3 className="font-semibold mb-2">🔮 使用建议</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• 这组数字可以用于七星彩票投注</li>
              <li>• 建议结合直觉选择购买时机</li>
              <li>• 可以保存此结果用于参考</li>
              <li>• 梦境解析仅供参考，理性购彩</li>
            </ul>
          </div>
        </CardContent>
        
        <CardFooter className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button 
            onClick={copyToClipboard}
            variant="default"
            className="flex-1 sm:flex-none"
          >
            <Copy className="mr-2 h-4 w-4" />
            复制数字
          </Button>
          <Button 
            onClick={onNewDream}
            variant="outline"
            className="flex-1 sm:flex-none border-border/30 hover:bg-primary/10"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            新的梦境
          </Button>
        </CardFooter>
      </Card>

      {/* 统计信息卡片 */}
      <Card className="border-border/20 bg-card/20 backdrop-blur-sm">
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{result.numbers}</div>
              <div className="text-sm text-muted-foreground">幸运数字</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent">
                {new Date(result.timestamp).toLocaleDateString('zh-CN')}
              </div>
              <div className="text-sm text-muted-foreground">解析日期</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">
                {result.dream.length}
              </div>
              <div className="text-sm text-muted-foreground">字符长度</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent">A+</div>
              <div className="text-sm text-muted-foreground">解析质量</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}