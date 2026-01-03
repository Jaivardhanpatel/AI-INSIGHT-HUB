
import React from 'react';
import { SubTopic, UserPreferences } from '../types';

interface PersonalizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: UserPreferences;
  onUpdatePreferences: (prefs: Partial<UserPreferences>) => void;
  onApply: () => void;
}

const AVAILABLE_TOPICS: SubTopic[] = [
  'Generative AI',
  'Hardware',
  'Robotics',
  'Funding',
  'EthicalAI',
  'Machine Learning',
  'AI Regulation',
  'Startups'
];

const PersonalizationModal: React.FC<PersonalizationModalProps> = ({
  isOpen,
  onClose,
  preferences,
  onUpdatePreferences,
  onApply
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4 bg-background-dark/95 backdrop-blur-md overflow-y-auto no-scrollbar">
      <div className="relative flex min-h-screen md:min-h-0 w-full flex-col max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark md:rounded-[2rem] overflow-hidden">
        {/* Header */}
        <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-10 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-transparent dark:border-[#192233]">
          <div 
            onClick={onClose}
            className="text-[#111418] dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
          </div>
          <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">New Agent</h2>
        </div>

        <div className="flex flex-col w-full px-6 pt-4 pb-24 overflow-y-auto no-scrollbar">
          <h2 className="text-[#111418] dark:text-white tracking-tight text-[32px] font-bold leading-tight text-center pb-6">Setup Your Analyst</h2>
          
          <div className="flex w-full flex-col gap-6 items-center justify-center mb-8">
            <div className="relative group cursor-pointer">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 border-4 border-[#324467] dark:border-[#324467]/50 shadow-xl ring-4 ring-transparent hover:ring-primary/20 transition-all duration-300" 
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuABRnJIMmjBCxuoOia71FzkaAZooy1N4ZR5qCVk7wZJpZgXIdYAzBkzJ3OulnFXEQJ3meTg5BAuutxz_zUXBKIotQ6OyeB8rg75pOV6p1X9LpE67bB_nOk0xb3XPAmSfVhJZFo6G0Kj05Re5ZDnofcSMg8umdsOBQDwrVtZJqG0c_90_4zmAXWlfYYpi3uEMetg5-6LfMpa0AyXdgVQ2C8riQ99k-uLn1-BrF0TDkQUHTRHbiY_E02M96fHv0jne7lXf_Cq0V5RTwSJ")` }}
              ></div>
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
              </div>
              <div className="absolute bottom-1 right-1 bg-primary p-2 rounded-full border-4 border-background-light dark:border-background-dark flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-white text-sm">edit</span>
              </div>
            </div>

            <label className="flex flex-col w-full">
              <p className="text-[#637588] dark:text-[#93adc8] text-sm font-medium leading-normal pb-2 ml-1 uppercase tracking-widest text-[10px]">Agent Name</p>
              <input 
                value={preferences.name}
                onChange={(e) => onUpdatePreferences({ name: e.target.value })}
                className="flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-[#dce0e5] dark:border-[#324467] bg-white dark:bg-[#192233] h-14 placeholder:text-[#9ca3af] dark:placeholder:text-[#586576] px-4 text-base font-normal transition-all" 
                placeholder="e.g. Daily Briefing Bot"
              />
            </label>
          </div>

          <div className="flex flex-col gap-6 mb-8">
            <h3 className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] border-b border-[#dce0e5] dark:border-[#324467] pb-2 uppercase text-[12px] tracking-widest">Personality Settings</h3>
            
            <div className="bg-white dark:bg-[#192233] p-5 rounded-xl border border-[#dce0e5] dark:border-[#324467] shadow-sm">
              <div className="flex justify-between mb-5 items-center">
                <span className="text-[#111418] dark:text-white font-bold text-sm flex items-center gap-2 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-primary text-[20px]">psychology</span>
                  Tone
                </span>
                <span className="text-primary bg-primary/10 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                  {preferences.tone < 40 ? 'Witty' : preferences.tone > 60 ? 'Professional' : 'Balanced'}
                </span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={preferences.tone}
                onChange={(e) => onUpdatePreferences({ tone: parseInt(e.target.value) })}
                className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between mt-3 text-[10px] font-black uppercase text-[#637588] dark:text-[#93adc8] tracking-widest">
                <span>Witty</span>
                <span>Professional</span>
              </div>
            </div>

            <div className="bg-white dark:bg-[#192233] p-5 rounded-xl border border-[#dce0e5] dark:border-[#324467] shadow-sm">
              <div className="flex justify-between mb-5 items-center">
                <span className="text-[#111418] dark:text-white font-bold text-sm flex items-center gap-2 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-primary text-[20px]">tune</span>
                  Depth
                </span>
                <span className="text-primary bg-primary/10 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                  {preferences.depth < 40 ? 'Brief' : preferences.depth > 60 ? 'Comprehensive' : 'Balanced'}
                </span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={preferences.depth}
                onChange={(e) => onUpdatePreferences({ depth: parseInt(e.target.value) })}
                className="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between mt-3 text-[10px] font-black uppercase text-[#637588] dark:text-[#93adc8] tracking-widest">
                <span>Brief</span>
                <span>Comprehensive</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 mb-8">
            <h3 className="text-[#111418] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] border-b border-[#dce0e5] dark:border-[#324467] pb-2 uppercase text-[12px] tracking-widest">Core Interests</h3>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_TOPICS.map(topic => {
                const isSelected = preferences.interests.includes(topic);
                return (
                  <button 
                    key={topic}
                    onClick={() => {
                      const newInterests = isSelected 
                        ? preferences.interests.filter(i => i !== topic)
                        : [...preferences.interests, topic];
                      onUpdatePreferences({ interests: newInterests });
                    }}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all active:scale-95 text-xs font-bold uppercase tracking-widest ${
                      isSelected 
                        ? 'bg-primary/10 border border-primary text-primary' 
                        : 'bg-white dark:bg-[#192233] border border-[#dce0e5] dark:border-[#324467] text-slate-500'
                    }`}
                  >
                    {isSelected && <span className="material-symbols-outlined text-[16px]">check</span>}
                    <span>#{topic.replace(' ', '')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-4 pb-12">
            <div className="flex items-center justify-between">
              <h3 className="text-[#111418] dark:text-white text-xl font-bold uppercase text-[12px] tracking-widest">Preview Output</h3>
              <button className="text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 bg-primary/5 px-3 py-1.5 rounded-lg">
                <span className="material-symbols-outlined text-[16px] animate-spin-slow">refresh</span>
                Regenerate
              </button>
            </div>
            <div className="relative bg-white dark:bg-[#192233] p-5 rounded-xl border border-[#dce0e5] dark:border-[#324467] shadow-sm">
              <div className="flex items-start gap-3">
                <div className="size-10 shrink-0 rounded-full bg-cover bg-center ring-2 ring-primary/20" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCuMbG9_z7IKN2QxI5rr2_duVaePaC4D0sgkmYlmh8q6J8HS8n1OffEL6h2EGUt8n3tFfD4HzaOtNUU-2E86nuboY1f9h0gRWLIzRqQ7x43aL9fh0Z1mjTVqoiD9aMYtAy5Bkml5I6fQlXklEobkOy4rlEUPuxh5CQuHTAnOrkzVYrRJh4G_56SLuagsvruqz3daK1R8AafqGjaDnD4GU049zH_YeWi5Oj5U9z22sWIUm_zX8LT0f28MTW4psquGMVG8sAurskFJ9fl")` }}></div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-black text-[#111418] dark:text-white uppercase tracking-widest">{preferences.name || 'Your Analyst'}</span>
                    <span className="size-1 rounded-full bg-green-500"></span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Live Preview</span>
                  </div>
                  <div className="p-3 bg-background-light dark:bg-background-dark/50 rounded-lg rounded-tl-none border border-transparent dark:border-[#324467]/30">
                    <p className="text-sm text-[#111418] dark:text-[#d0dbe7] leading-relaxed">
                      Hey! Based on your {preferences.tone > 60 ? 'professional' : 'dynamic'} settings, I've curated a deep dive into {preferences.interests[0] || 'AI Trends'}. Expect {preferences.depth > 60 ? 'comprehensive insights' : 'quick takeaways'} in today's report.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="fixed bottom-0 left-0 w-full p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-[#dce0e5] dark:border-[#324467] z-50 flex justify-center">
          <button 
            onClick={onApply}
            className="w-full max-w-md h-14 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-[0.2em] text-xs rounded-xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] shadow-lg shadow-primary/25"
          >
            <span className="material-symbols-outlined">smart_toy</span>
            Deploy Analyst
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonalizationModal;