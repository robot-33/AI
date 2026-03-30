import React, { useState } from 'react';
import { DreamForm } from '@/components/DreamForm';
import { ResultDisplay } from '@/components/ResultDisplay';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HistoryPanel } from '@/components/HistoryPanel';

export interface DreamResult {
  id: string;
  dream: string;
  numbers: string;
  timestamp: Date;
  interpretation: string;
}

function App() {
  const [currentResult, setCurrentResult] = useState<DreamResult | null>(null);
  const [history, setHistory] = useState<DreamResult[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleDreamSubmit = (dream: string) => {
    // 这里会调用梦境解析算法
    const numbers = generateLotteryNumbers(dream);
    const interpretation = interpretDream(dream);
    
    const result: DreamResult = {
      id: Date.now().toString(),
      dream,
      numbers,
      timestamp: new Date(),
      interpretation
    };

    setCurrentResult(result);
    setHistory(prev => [result, ...prev.slice(0, 9)]); // 保持最多10条记录
  };

  const generateLotteryNumbers = (dream: string): string => {
    // 基于梦境内容生成七星彩前4位数字的算法
    let hash = 0;
    for (let i = 0; i < dream.length; i++) {
      const char = dream.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // 转换为32位整数
    }
    
    // 确保生成0000-9999范围内的数字
    const num = Math.abs(hash) % 10000;
    return num.toString().padStart(4, '0');
  };

  const interpretDream = (dream: string): string => {
    // 简单的梦境解释算法
    const keywords = ['水', '火', '金', '木', '土', '飞', '游', '跑', '笑', '哭'];
    const emotions = ['开心', '悲伤', '兴奋', '恐惧', '平静', '焦虑'];
    
    const foundKeywords = keywords.filter(keyword => dream.includes(keyword));
    
    let interpretation = "根据您的梦境描述，";
    
    if (foundKeywords.length > 0) {
      interpretation += `您梦到了${foundKeywords.join('和')}，这通常象征着`;
    } else {
      interpretation += "这个梦境整体上暗示着";
    }
    
    interpretation += "即将有重要的机遇出现。数字组合反映了这种能量的流动。";
    
    return interpretation;
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="fixed inset-0 opacity-20">
        <img 
          src="/images/background.jpg" 
          alt="星空背景" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* 内容层 */}
      <div className="relative z-10">
        <Header onHistoryToggle={() => setShowHistory(!showHistory)} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {!currentResult ? (
              <DreamForm onSubmit={handleDreamSubmit} />
            ) : (
              <ResultDisplay 
                result={currentResult} 
                onNewDream={() => setCurrentResult(null)}
              />
            )}
          </div>
        </main>
        
        <Footer />
      </div>
      
      {/* 历史记录面板 */}
      {showHistory && (
        <HistoryPanel 
          history={history} 
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  );
}

export default App;