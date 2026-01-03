
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Navbar from './components/Navbar';
import ArticleCard from './components/ArticleCard';
import ChatAssistant from './components/ChatAssistant';
import StrategyView from './components/StrategyView';
import PersonalizationModal from './components/PersonalizationModal';
import { fetchLatestNews, generateSpeech } from './services/geminiService';
import { NewsCategory, NewsArticle, SubTopic, UserPreferences } from './types';

// Audio helper functions for PCM decoding
function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'news' | 'strategy'>('news');
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>(NewsCategory.POLITICAL);
  
  const [politicalNews, setPoliticalNews] = useState<NewsArticle[]>([]);
  const [corporateNews, setCorporateNews] = useState<NewsArticle[]>([]);
  const [personalNews, setPersonalNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [isNarrating, setIsNarrating] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);

  // Expanded User Preferences
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preferences, setPreferences] = useState<UserPreferences>({
    name: 'Jessica Analyst',
    interests: ['Generative AI', 'EthicalAI'],
    tone: 50,
    depth: 75
  });

  const loadAllNews = useCallback(async (prefs: UserPreferences = preferences) => {
    setLoading(true);
    try {
      const [pol, corp, pers] = await Promise.all([
        fetchLatestNews(NewsCategory.POLITICAL, prefs.interests),
        fetchLatestNews(NewsCategory.CORPORATE, prefs.interests),
        fetchLatestNews(NewsCategory.PERSONAL, prefs.interests)
      ]);
      setPoliticalNews(pol);
      setCorporateNews(corp);
      setPersonalNews(pers);
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      setLoading(false);
    }
  }, [preferences]);

  useEffect(() => {
    loadAllNews();
    return () => {
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, []);

  const handleReadAloud = async (text: string) => {
    try {
      if (audioSourceRef.current) {
        audioSourceRef.current.stop();
        audioSourceRef.current = null;
      }
      setIsNarrating(true);
      const base64 = await generateSpeech(text);
      if (!base64) { setIsNarrating(false); return; }
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') await ctx.resume();
      const audioData = decodeBase64(base64);
      const audioBuffer = await decodeAudioData(audioData, ctx, 24000, 1);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.onended = () => setIsNarrating(false);
      audioSourceRef.current = source;
      source.start();
    } catch (e) {
      setIsNarrating(false);
    }
  };

  const NewsletterContent = () => {
    const currentNews = selectedCategory === NewsCategory.POLITICAL ? politicalNews :
                        selectedCategory === NewsCategory.CORPORATE ? corporateNews : personalNews;

    return (
      <div className="flex flex-col min-h-screen w-full max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl pb-24 relative overflow-x-hidden">
        {/* Header / Toolbar */}
        <header className="sticky top-0 z-[50] flex items-center justify-between px-6 py-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-black/5 dark:border-white/5">
          <button onClick={() => setIsModalOpen(true)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">tune</span>
          </button>
          <h1 className="text-[10px] font-black tracking-[0.3em] uppercase text-slate-500 dark:text-slate-400">AI Newsletter</h1>
          <button onClick={() => loadAllNews()} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className={`material-symbols-outlined text-slate-600 dark:text-slate-300 ${loading ? 'animate-spin' : ''}`}>refresh</span>
          </button>
        </header>

        {/* Hero Section: AI Agent */}
        <section className="flex flex-col items-center pt-10 pb-8 px-6">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-primary blur-3xl opacity-20 rounded-full scale-150"></div>
            <div className="relative w-32 h-32 rounded-full bg-surface-dark border-2 border-primary/30 p-1 agent-pulse flex items-center justify-center overflow-hidden">
              <div 
                className="w-full h-full rounded-full bg-cover bg-center" 
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCs6hP0F62-yWbifch_ydYnfP1HXceyQZD-G8bkH_RIUQhF4uxnOvykY3QB6sZ7cuW1wKXIi30C3yu-xD1FYAvjHB_KLZF2q78iSx-babx4wyYPohWEUZeYzczoL0T524CPKq7Q0qzTnXyJn0_IieTO4ts7G9GbYO6ZZxIDXrWyVNvyiDDYu8uwOgFPKMlrLDrmO0WJdFntDst6cjxqF8MVEdofgTjfSipxK4-8FyuRK-EKgPkVKGnEA1UL3tJLRtmce8VqPpwih1fb")` }}
              ></div>
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-surface-dark border border-white/10 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[9px] font-black tracking-widest text-slate-300 uppercase">Jessica Online</span>
            </div>
          </div>
          <h2 className="text-3xl font-black text-center mb-2 bg-gradient-to-br from-slate-900 to-slate-500 dark:from-white dark:to-slate-400 bg-clip-text text-transparent tracking-tighter">
            Good Morning, Alex
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs text-center max-w-[280px] font-medium leading-relaxed">
            I've analyzed the latest breakthroughs and curated {currentNews.length} insights tailored for your {preferences.interests[0] || 'AI'} focus.
          </p>
        </section>

        {/* Section 1: Agent Picks */}
        <section className="mt-4">
          <div className="flex items-center justify-between px-6 mb-3">
            <h3 className="text-[12px] font-black text-slate-800 dark:text-white flex items-center gap-2 uppercase tracking-widest">
              <span className="material-symbols-outlined text-primary text-xl">auto_awesome</span>
              Jessica's Picks
            </h3>
            <a className="text-[10px] font-black uppercase tracking-widest text-primary hover:text-primary/80" href="#">View all</a>
          </div>
          <div className="flex overflow-x-auto gap-4 px-6 pb-4 no-scrollbar snap-x">
            {loading ? (
              [1, 2, 3].map(i => <div key={i} className="min-w-[280px] h-48 bg-slate-100 dark:bg-surface-dark/50 rounded-xl animate-pulse"></div>)
            ) : (
              [...politicalNews.slice(0,1), ...corporateNews.slice(0,1), ...personalNews.slice(0,1)].map(article => (
                <ArticleCard key={article.id} article={article} variant="featured" onReadAloud={handleReadAloud} />
              ))
            )}
          </div>
        </section>

        {/* Section 2: Curated Topics */}
        <section className="mt-6 px-6">
          <h3 className="text-[12px] font-black text-slate-800 dark:text-white mb-4 uppercase tracking-widest">Intelligence Focus</h3>
          <div className="flex flex-wrap gap-2">
            {(Object.values(NewsCategory) as NewsCategory[]).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
                  selectedCategory === cat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/25 border border-primary' 
                    : 'bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                #{cat}
              </button>
            ))}
          </div>
        </section>

        {/* Section 3: Personalized Feed */}
        <section className="mt-8 px-6 mb-12">
          <h3 className="text-[12px] font-black text-slate-800 dark:text-white mb-5 uppercase tracking-widest">{selectedCategory} Intelligence</h3>
          <div className="flex flex-col gap-4">
            {loading ? (
              [1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-slate-100 dark:bg-surface-dark/50 rounded-xl animate-pulse"></div>)
            ) : (
              currentNews.map(article => (
                <ArticleCard key={article.id} article={article} variant="compact" onReadAloud={handleReadAloud} />
              ))
            )}
          </div>
        </section>

        {/* Audio Overlay */}
        {isNarrating && (
          <div className="fixed bottom-28 left-1/2 -translate-x-1/2 z-[60] w-[90%] max-w-sm">
            <div className="bg-white/90 dark:bg-surface-dark/95 backdrop-blur-xl border border-black/5 dark:border-white/10 rounded-2xl p-4 flex items-center justify-between shadow-2xl animate-in slide-in-from-bottom-10">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-ping"></div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest leading-none mb-1">Live Audio</span>
                  <span className="text-[11px] font-bold text-slate-700 dark:text-white">Jessica is summarizing...</span>
                </div>
              </div>
              <button onClick={() => { if (audioSourceRef.current) { audioSourceRef.current.stop(); setIsNarrating(false); } }} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white">
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white selection:bg-primary/30 antialiased overflow-x-hidden">
      <main className="animate-in fade-in duration-500">
        {activeTab === 'news' ? <NewsletterContent /> : <StrategyView />}
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-slate-200 dark:border-white/5 pb-8 pt-4 px-10 z-[50]">
        <ul className="flex justify-between items-center">
          <li>
            <button onClick={() => setActiveTab('news')} className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'news' ? 'text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}>
              <span className={`material-symbols-outlined ${activeTab === 'news' ? 'filled' : ''}`} style={{ fontVariationSettings: activeTab === 'news' ? "'FILL' 1" : "'FILL' 0" }}>home</span>
              <span className="text-[10px] font-black uppercase tracking-widest">Home</span>
            </button>
          </li>
          <li>
            <button className="flex flex-col items-center gap-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <span className="material-symbols-outlined">search</span>
              <span className="text-[10px] font-black uppercase tracking-widest">Search</span>
            </button>
          </li>
          <li>
            <button onClick={() => setActiveTab('strategy')} className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'strategy' ? 'text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}>
              <span className={`material-symbols-outlined ${activeTab === 'strategy' ? 'filled' : ''}`} style={{ fontVariationSettings: activeTab === 'strategy' ? "'FILL' 1" : "'FILL' 0" }}>explore</span>
              <span className="text-[10px] font-black uppercase tracking-widest">Strategy</span>
            </button>
          </li>
          <li>
            <button className="flex flex-col items-center gap-1.5 text-slate-400">
              <div className="w-7 h-7 rounded-full overflow-hidden bg-slate-800 border border-white/10 ring-2 ring-transparent hover:ring-primary/50 transition-all">
                <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4ukBiOZIZc3hkGvT0NL8VU2JKzET7gtSwvmpn7BWzBglyYRPAGYAEQagdM-whRNaHsw8M98fuGegndLsaR1MyXHzTKnsUwlfP-7t6I3p5keGa1jRfCGqWJ4doHssrk_ymPwxOD1Toysusq-om5sQZQa3X2VGf6pbWT8fqvAyS27W6757ZEvaOt5VkwLC95iTajW56EiFzDwwowA2LZ7iH3Tg9f1c8j_no5c9fTaW4lDdFShY1GiLYw3lOXjij6axLuScNkV3DUeej" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">Alex</span>
            </button>
          </li>
        </ul>
      </nav>

      <ChatAssistant />
      
      <PersonalizationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        preferences={preferences}
        onUpdatePreferences={(p) => setPreferences(prev => ({ ...prev, ...p }))}
        onApply={() => { setIsModalOpen(false); loadAllNews(); }}
      />
    </div>
  );
};

export default App;
