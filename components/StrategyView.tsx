
import React from 'react';

const StrategyView: React.FC = () => {
  const phases = [
    {
      title: "Phase 1: Architecture",
      items: ["Gemini API Integration", "Responsive UI Design", "Category News Retrieval via Grounding"],
      status: "Done"
    },
    {
      title: "Phase 2: Assistant",
      items: ["Thinking Mode (Gemini Pro)", "Live Search Grounding", "TTS Audio Summaries"],
      status: "In Progress"
    },
    {
      title: "Phase 3: Multimedia",
      items: ["Real-time Voice Conversation (Live API)", "Automatic Newsletter Generation", "Social Media Integration"],
      status: "Backlog"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold text-slate-900 mb-8">Platform Roadmap & Strategy</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
          <h3 className="text-indigo-900 font-bold mb-2">Politics</h3>
          <p className="text-sm text-indigo-700">Tracking global AI regulations, ethical frameworks, and legislative impact on society.</p>
        </div>
        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
          <h3 className="text-blue-900 font-bold mb-2">Corporate</h3>
          <p className="text-sm text-blue-700">Daily updates on M&A, quarterly earnings from tech giants, and enterprise adoption trends.</p>
        </div>
        <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
          <h3 className="text-green-900 font-bold mb-2">Personal</h3>
          <p className="text-sm text-green-700">Practical guides for AI tools, lifestyle automation, and future-of-work readiness.</p>
        </div>
      </div>

      <div className="space-y-8">
        {phases.map((phase, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-xl font-bold text-slate-900">{phase.title}</h4>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                phase.status === 'Done' ? 'bg-green-100 text-green-700' : 
                phase.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {phase.status}
              </span>
            </div>
            <ul className="space-y-3">
              {phase.items.map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-slate-600">
                  <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-slate-900 text-white p-10 rounded-3xl text-center">
        <h3 className="text-2xl font-bold mb-4">Marketing Strategy</h3>
        <p className="text-slate-400 mb-8 max-w-xl mx-auto">
          Targeting early adopters, tech policy makers, and enterprise leaders through focused LinkedIn campaigns and specialized AI subreddits.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Target: 25-50 Tech-Savvy</span>
          <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Email Automation</span>
          <span className="bg-white/10 px-4 py-2 rounded-full text-sm">X (Twitter) Spaces</span>
        </div>
      </div>
    </div>
  );
};

export default StrategyView;
