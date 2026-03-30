import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Calendar, Hash, Search, XCircle } from 'lucide-react';
import type { DreamResult } from '@/App';

interface HistoryPanelProps {
  history: DreamResult[];
  onClose: () => void;
}

// 搜索状态接口
interface SearchState {
  searchQuery: string;
  searchResults: DreamResult[];
  isSearching: boolean;
  hasSearched: boolean;
  resultCount: number;
  errorMessage: string;
}

export function HistoryPanel({ history, onClose }: HistoryPanelProps) {
  // 搜索状态管理
  const [searchState, setSearchState] = useState<SearchState>({
    searchQuery: '',
    searchResults: [],
    isSearching: false,
    hasSearched: false,
    resultCount: 0,
    errorMessage: ''
  });

  // 数字输入验证函数
  const validateNumberInput = (value: string): { isValid: boolean; errorMessage: string } => {
    if (value.length === 0) {
      return { isValid: false, errorMessage: '' };
    }
    
    if (!/^\d{4}$/.test(value)) {
      if (value.length !== 4) {
        return { isValid: false, errorMessage: '请输入4位数字' };
      }
      return { isValid: false, errorMessage: '只能输入数字字符' };
    }
    
    return { isValid: true, errorMessage: '' };
  };

  // 搜索执行函数
  const executeSearch = () => {
    if (!searchState.searchQuery.trim()) return;
    
    const validation = validateNumberInput(searchState.searchQuery);
    if (!validation.isValid) {
      setSearchState(prev => ({
        ...prev,
        errorMessage: validation.errorMessage
      }));
      return;
    }

    const results = history.filter(record => record.numbers === searchState.searchQuery);
    
    setSearchState(prev => ({
      ...prev,
      searchResults: results,
      resultCount: results.length,
      isSearching: false,
      hasSearched: true,
      errorMessage: ''
    }));
  };

  // 清空搜索
  const clearSearch = () => {
    setSearchState({
      searchQuery: '',
      searchResults: [],
      resultCount: 0,
      isSearching: false,
      hasSearched: false,
      errorMessage: ''
    });
  };

  // 处理输入变化
  const handleInputChange = (value: string) => {
    // 限制只能输入数字且最多4位
    const numericValue = value.replace(/\D/g, '').slice(0, 4);
    
    setSearchState(prev => ({
      ...prev,
      searchQuery: numericValue,
      errorMessage: ''
    }));

    // 实时验证
    if (numericValue.length === 4) {
      const validation = validateNumberInput(numericValue);
      if (validation.isValid) {
        // 自动触发搜索
        const results = history.filter(record => record.numbers === numericValue);
        setSearchState(prev => ({
          ...prev,
          searchResults: results,
          resultCount: results.length,
          hasSearched: true,
          errorMessage: ''
        }));
      } else {
        setSearchState(prev => ({
          ...prev,
          errorMessage: validation.errorMessage
        }));
      }
    }
  };

  // 确定当前显示的内容
  const displayData = searchState.hasSearched && searchState.searchQuery 
    ? searchState.searchResults 
    : history;

  // 确定是否显示搜索结果信息
  const showSearchInfo = searchState.hasSearched && searchState.searchQuery;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
      <Card className="w-full max-w-2xl max-h-[80vh] flex flex-col border-border/30 shadow-2xl bg-card/95 backdrop-blur-md">
        <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-border/20">
          <CardTitle className="flex items-center">
            <Calendar className="mr-2 h-5 w-5 text-primary" />
            解梦历史记录
          </CardTitle>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            className="h-8 w-8 p-0 hover:bg-destructive/10"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        {/* 搜索区域 */}
        <div className="px-4 sm:px-6 py-4 border-b border-border/20">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center space-x-3 flex-1">
              <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              <div className="flex-1">
                <input
                  type="text"
                  value={searchState.searchQuery}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchState.searchQuery.length === 4) {
                      executeSearch();
                    }
                  }}
                  placeholder="输入4位数字搜索相关梦境"
                  className="w-full px-3 py-2 text-lg border border-border/30 rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  maxLength={4}
                />
                {searchState.errorMessage && (
                  <p className="text-sm text-destructive mt-1">{searchState.errorMessage}</p>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={executeSearch}
                disabled={!searchState.searchQuery || searchState.searchQuery.length !== 4}
                className="whitespace-nowrap"
              >
                搜索
              </Button>
              {(searchState.hasSearched || searchState.searchQuery) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearSearch}
                  className="p-2 h-auto hover:bg-destructive/10"
                >
                  <XCircle className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
          
          {/* 搜索结果统计 */}
          {showSearchInfo && (
            <div className="mt-3 text-sm text-muted-foreground">
              {searchState.resultCount > 0 ? (
                <span className="text-primary">找到 {searchState.resultCount} 条相关记录</span>
              ) : (
                <span>未找到包含数字 {searchState.searchQuery} 的梦境记录</span>
              )}
            </div>
          )}
        </div>
        
        <CardContent className="flex-1 overflow-y-auto py-4">
          {displayData.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Hash className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>{showSearchInfo ? '暂无匹配记录' : '暂无历史记录'}</p>
              <p className="text-sm mt-1">
                {showSearchInfo ? '尝试其他数字搜索' : '开始您的第一次解梦之旅吧'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {displayData.map((record) => (
                <div 
                  key={record.id}
                  className="p-4 rounded-lg border border-border/20 bg-card/30 hover:bg-card/50 transition-all duration-300 group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="h-3 w-3 rounded-full bg-primary animate-pulse"></div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(record.timestamp).toLocaleString('zh-CN')}
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-primary tracking-wider">
                      {record.numbers}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2 group-hover:text-foreground transition-colors">
                    {record.dream}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>#{record.id.slice(-6)}</span>
                    <span>{record.interpretation.substring(0, 30)}...</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}