
import React from 'react';

interface NavbarProps {
  onTabChange: (tab: 'news' | 'strategy') => void;
  activeTab: string;
}

const Navbar: React.FC<NavbarProps> = ({ onTabChange, activeTab }) => {
  return (
    <nav className="sticky top-0 z-[50] bg-white/80 backdrop-blur-md border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => onTabChange('news')}>
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-2xl">A</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-slate-900 tracking-tight leading-none">AI Insight Hub</span>
              <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mt-1">Intelligence Daily</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50">
            <button
              onClick={() => onTabChange('news')}
              className={`px-5 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                activeTab === 'news' 
                ? 'bg-white text-indigo-600 shadow-sm shadow-slate-200/50' 
                : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Newsletter
            </button>
            <button
              onClick={() => onTabChange('strategy')}
              className={`px-5 py-2.5 text-sm font-bold rounded-xl transition-all duration-300 ${
                activeTab === 'strategy' 
                ? 'bg-white text-indigo-600 shadow-sm shadow-slate-200/50' 
                : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Dev Strategy
            </button>
          </div>

          <div className="hidden md:flex items-center">
            <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all hover:shadow-lg active:scale-95">
              Subscribe Free
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
