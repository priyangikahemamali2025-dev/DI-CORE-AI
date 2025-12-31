
import React, { useState, useEffect } from 'react';
import { UserProfile, SpecializedAI, ChatSession, SynthItem } from './types';
import AccountTab from './components/AccountTab';
import SpecializedAITab from './components/SpecializedAITab';
import GenerationTab from './components/GenerationTab';
import HistoryTab from './components/HistoryTab';
import SetupProfile from './components/SetupProfile';
import { SYSTEM_AIS } from './constants/aiPersonas';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<'account' | 'neural' | 'synth' | 'history'>('neural');
  const [specializedAIs, setSpecializedAIs] = useState<SpecializedAI[]>(SYSTEM_AIS);
  const [favoriteAIIds, setFavoriteAIIds] = useState<string[]>([]);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [synthHistory, setSynthHistory] = useState<SynthItem[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('di-core-user');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    const savedFavs = localStorage.getItem('di-core-fav-ais');
    if (savedFavs) setFavoriteAIIds(JSON.parse(savedFavs));

    const savedSessions = localStorage.getItem('di-core-sessions');
    if (savedSessions) setSessions(JSON.parse(savedSessions));

    const savedSynth = localStorage.getItem('di-core-synth-history');
    if (savedSynth) setSynthHistory(JSON.parse(savedSynth));

    const savedCustomAIs = localStorage.getItem('di-core-custom-ais');
    if (savedCustomAIs) setSpecializedAIs([...SYSTEM_AIS, ...JSON.parse(savedCustomAIs)]);
  }, []);

  useEffect(() => {
    localStorage.setItem('di-core-sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('di-core-synth-history', JSON.stringify(synthHistory));
  }, [synthHistory]);

  const updateProfile = (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem('di-core-user', JSON.stringify(profile));
  };

  const addCustomAI = (ai: SpecializedAI) => {
    const updated = [...specializedAIs, ai];
    setSpecializedAIs(updated);
    const customs = updated.filter(a => !a.isSystem);
    localStorage.setItem('di-core-custom-ais', JSON.stringify(customs));
  };

  const deleteAI = (id: string) => {
    const updated = specializedAIs.filter(a => a.id !== id);
    setSpecializedAIs(updated);
    const customs = updated.filter(a => !a.isSystem);
    localStorage.setItem('di-core-custom-ais', JSON.stringify(customs));
  };

  const addSynthHistory = (item: SynthItem) => {
    setSynthHistory(prev => [item, ...prev]);
  };

  if (!user) return <SetupProfile onComplete={updateProfile} />;

  return (
    <div className="flex flex-col h-screen max-w-5xl mx-auto bg-slate-950 shadow-2xl overflow-hidden relative border-x border-slate-800">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#00d2ff1a,transparent_60%)] pointer-events-none"></div>
      
      <main className="flex-1 overflow-hidden z-10">
        {activeTab === 'account' && <AccountTab user={user} onUpdate={updateProfile} />}
        {activeTab === 'neural' && (
          <SpecializedAITab 
            ais={specializedAIs} 
            addCustomAI={addCustomAI}
            deleteAI={deleteAI}
            favoriteAIIds={favoriteAIIds} 
            toggleFavoriteAI={(id) => setFavoriteAIIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])}
            sessions={sessions}
            setSessions={setSessions}
            user={user}
          />
        )}
        {activeTab === 'synth' && <GenerationTab user={user} onGenerated={addSynthHistory} />}
        {activeTab === 'history' && (
          <HistoryTab 
            sessions={sessions} 
            setSessions={setSessions} 
            synthHistory={synthHistory} 
            setSynthHistory={setSynthHistory}
            ais={specializedAIs}
          />
        )}
      </main>

      <nav className="bg-slate-900/90 backdrop-blur-3xl border-t border-cyan-900/20 flex justify-around items-center h-24 px-6 z-[100] pb-6">
        <NavButton label="ACCOUNT" active={activeTab === 'account'} onClick={() => setActiveTab('account')} icon="👤" />
        <NavButton label="NEURAL" active={activeTab === 'neural'} onClick={() => setActiveTab('neural')} icon="🧠" />
        <NavButton label="SYNTH" active={activeTab === 'synth'} onClick={() => setActiveTab('synth')} icon="⚡" />
        <NavButton label="HISTORY" active={activeTab === 'history'} onClick={() => setActiveTab('history')} icon="📜" />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ label: string; active: boolean; onClick: () => void; icon: string }> = ({ label, active, onClick, icon }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center space-y-2 w-20 transition-all duration-500 ${active ? 'scale-110' : 'opacity-30 hover:opacity-100'}`}
  >
    <div className={`text-xl ${active ? 'neon-text drop-shadow-[0_0_15px_#00d2ff]' : ''}`}>{icon}</div>
    <span className={`text-[9px] font-bold futuristic-font tracking-[0.1em] ${active ? 'text-cyan-400' : 'text-slate-500'}`}>{label}</span>
    {active && <div className="w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_10px_#00d2ff]"></div>}
  </button>
);

export default App;
