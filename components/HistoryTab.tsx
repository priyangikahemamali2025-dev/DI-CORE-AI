
import React, { useState } from 'react';
import { ChatSession, SynthItem, SpecializedAI } from '../types';

interface HistoryTabProps {
  sessions: ChatSession[];
  setSessions: React.Dispatch<React.SetStateAction<ChatSession[]>>;
  synthHistory: SynthItem[];
  setSynthHistory: React.Dispatch<React.SetStateAction<SynthItem[]>>;
  ais: SpecializedAI[];
}

const HistoryTab: React.FC<HistoryTabProps> = ({ sessions, setSessions, synthHistory, setSynthHistory, ais }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'neural' | 'synth' | 'fav'>('all');

  const deleteSession = (id: string) => {
    if (confirm('この会話履歴をパージしますか？')) {
      setSessions(prev => prev.filter(s => s.id !== id));
    }
  };

  const toggleSessionFav = (id: string) => {
    setSessions(prev => prev.map(s => 
      s.id === id ? { ...s, tags: s.tags.includes('fav') ? s.tags.filter(t => t !== 'fav') : [...s.tags, 'fav'] } : s
    ));
  };

  const deleteSynth = (id: string) => {
    if (confirm('この生成記録をパージしますか？')) {
      setSynthHistory(prev => prev.filter(s => s.id !== id));
    }
  };

  const toggleSynthFav = (id: string) => {
    setSynthHistory(prev => prev.map(s => 
      s.id === id ? { ...s, isFavorite: !s.isFavorite } : s
    ));
  };

  const formatDate = (ts: number) => {
    return new Date(ts).toLocaleString('ja-JP', { 
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
    });
  };

  const renderNeuralLog = (session: ChatSession) => {
    const ai = ais.find(a => a.id === session.aiId);
    return (
      <div key={session.id} className="glass p-6 rounded-[35px] border border-cyan-900/10 flex flex-col space-y-4 animate-in slide-in-from-bottom-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img src={ai?.avatar} className="w-10 h-10 rounded-full border border-cyan-500/20" />
            <div>
              <h4 className="text-[10px] font-bold text-white futuristic-font tracking-widest">{ai?.name} Sync</h4>
              <p className="text-[7px] text-slate-500 font-bold uppercase">{formatDate(session.updatedAt)}</p>
            </div>
          </div>
          <div className="flex space-x-3">
            <button onClick={() => toggleSessionFav(session.id)} className={`text-lg transition-all ${session.tags.includes('fav') ? 'text-yellow-400 drop-shadow-glow scale-110' : 'text-slate-700 hover:text-slate-500'}`}>★</button>
            <button onClick={() => deleteSession(session.id)} className="text-lg text-slate-700 hover:text-red-500 transition-colors">🗑️</button>
          </div>
        </div>
        <div className="bg-slate-900/40 p-4 rounded-2xl border border-white/5">
           <p className="text-[10px] text-slate-300 italic line-clamp-2 leading-relaxed">
             {session.messages[session.messages.length - 1]?.text || "No messages recorded."}
           </p>
        </div>
      </div>
    );
  };

  const renderSynthLog = (item: SynthItem) => (
    <div key={item.id} className="glass rounded-[35px] border border-cyan-900/10 overflow-hidden flex flex-col animate-in slide-in-from-bottom-2">
      <div className="relative group">
        <img src={item.url} className="w-full object-cover aspect-video" />
        <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center space-x-6">
           <button onClick={() => toggleSynthFav(item.id)} className={`text-2xl ${item.isFavorite ? 'text-yellow-400 shadow-glow' : 'text-white'}`}>★</button>
           <button onClick={() => deleteSynth(item.id)} className="text-2xl text-white hover:text-red-500">🗑️</button>
           <a href={item.url} download className="text-2xl text-white">⬇️</a>
        </div>
      </div>
      <div className="p-5 bg-slate-900/50">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[8px] font-bold text-cyan-500/60 futuristic-font uppercase tracking-widest">Synth Result</span>
          <span className="text-[7px] text-slate-500 font-bold">{formatDate(item.timestamp)}</span>
        </div>
        <p className="text-[9px] text-slate-400 truncate italic">Prompt: {item.prompt}</p>
      </div>
    </div>
  );

  // Sorting combined items based on their respective timestamp properties by checking entryType
  const combinedItems = [
    ...sessions.map(s => ({ ...s, entryType: 'neural' as const })),
    ...synthHistory.map(s => ({ ...s, entryType: 'synth' as const }))
  ].sort((a, b) => {
    const timeB = b.entryType === 'neural' ? b.updatedAt : b.timestamp;
    const timeA = a.entryType === 'neural' ? a.updatedAt : a.timestamp;
    return timeB - timeA;
  });

  const filteredItems = combinedItems.filter(item => {
    if (activeFilter === 'fav') {
      return item.entryType === 'neural' ? (item as any).tags.includes('fav') : (item as any).isFavorite;
    }
    if (activeFilter === 'neural') return item.entryType === 'neural';
    if (activeFilter === 'synth') return item.entryType === 'synth';
    return true;
  });

  return (
    <div className="p-8 h-full bg-slate-950 overflow-y-auto pb-40 scrollbar-hide animate-in fade-in duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-6">
        <div>
          <h2 className="text-4xl font-black futuristic-font neon-text italic tracking-tighter">CHRONICLES</h2>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.5em] mt-2">Historical Neural Records</p>
        </div>
        
        <div className="flex bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800 self-stretch sm:self-auto">
          {(['all', 'neural', 'synth', 'fav'] as const).map(f => (
            <button 
              key={f} 
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-xl text-[8px] font-bold futuristic-font tracking-widest transition-all ${activeFilter === f ? 'bg-cyan-500 text-slate-950 shadow-glow' : 'text-slate-500 hover:text-cyan-400'}`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.length === 0 ? (
          <div className="col-span-full py-20 text-center opacity-20">
             <div className="text-4xl mb-4">📜</div>
             <p className="text-[10px] font-bold futuristic-font uppercase tracking-[0.5em]">No data records found in sector</p>
          </div>
        ) : (
          filteredItems.map(item => item.entryType === 'neural' ? renderNeuralLog(item as any) : renderSynthLog(item as any))
        )}
      </div>
    </div>
  );
};

export default HistoryTab;
