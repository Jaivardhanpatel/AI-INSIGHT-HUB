
import React from 'react';
import { NewsArticle } from '../types';

interface ArticleCardProps {
  article: NewsArticle;
  variant?: 'featured' | 'compact';
  onReadAloud: (text: string) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, variant = 'compact', onReadAloud }) => {
  const getCategoryIcon = () => {
    switch (article.category) {
      case 'Political': return 'policy';
      case 'Corporate': return 'business';
      case 'Personal': return 'psychology';
      default: return 'auto_awesome';
    }
  };

  const getTypeIcon = () => {
    switch (article.type) {
      case 'video': return 'play_circle';
      case 'podcast': return 'mic';
      default: return 'article';
    }
  };

  if (variant === 'featured') {
    return (
      <div className="min-w-[280px] snap-center bg-white dark:bg-surface-dark rounded-xl p-5 border border-slate-200 dark:border-white/5 shadow-sm relative overflow-hidden group transition-all hover:border-primary/30">
        <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <span className="material-symbols-outlined text-6xl">{getCategoryIcon()}</span>
        </div>
        <div className="inline-flex items-center px-2 py-1 rounded-md bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider mb-3">
          {article.category} Insight
        </div>
        <h4 className="text-lg font-bold leading-tight mb-2 line-clamp-2 text-slate-800 dark:text-white transition-colors group-hover:text-primary">
          {article.title}
        </h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
          {article.summary}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-xs">{getTypeIcon()}</span>
            </div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{article.source}</span>
          </div>
          <button 
            onClick={() => onReadAloud(`${article.title}. ${article.summary}`)}
            className="p-1.5 rounded-full hover:bg-primary/10 text-slate-400 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-lg">volume_up</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-4 bg-white dark:bg-surface-dark rounded-xl p-3 border border-slate-200 dark:border-white/5 active:bg-slate-50 dark:active:bg-white/5 transition-colors cursor-pointer group">
      <div className="h-20 w-20 flex-shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-black/5 dark:border-white/5 overflow-hidden">
        <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors text-3xl">
          {getTypeIcon()}
        </span>
      </div>
      <div className="flex flex-col justify-between flex-1 py-0.5">
        <div>
          <span className="text-[9px] text-primary font-bold uppercase tracking-widest mb-1 block">
            {article.category}
          </span>
          <h4 className="text-sm font-bold text-slate-800 dark:text-white leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h4>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-tighter">
            {article.source}
          </span>
          <div className="flex items-center gap-2">
            <button 
              onClick={(e) => { e.stopPropagation(); onReadAloud(`${article.title}. ${article.summary}`); }}
              className="text-slate-400 hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">volume_up</span>
            </button>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">schedule</span> 5m
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;