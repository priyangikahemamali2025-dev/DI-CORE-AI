
import React, { useState, useEffect, useRef } from 'react';
import { SpecializedAI, ChatMessage, ChatSession, UserProfile } from '../types';
import { chatWithAI, playTTS } from '../services/geminiService';

interface SpecializedAITabProps {
  ais: SpecializedAI[];
  addCustomAI: (ai: SpecializedAI) => void;
  deleteAI: (id: string) => void;
  favoriteAIIds: string[];
  toggleFavoriteAI: (id: string) => void;
  sessions: ChatSession[];
  setSessions: React.Dispatch<React.SetStateAction<ChatSession[]>>;
  user: UserProfile;
}

const SpecializedAITab: React.FC<SpecializedAITabProps> = ({ ais, addCustomAI, deleteAI, favoriteAIIds, toggleFavoriteAI, sessions, setSessions, user }) => {
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isCreatorOpen, setIsCreatorOpen] = useState(false);
  const [thinkingMode, setThinkingMode] = useState(false);
  const [autoTTS, setAutoTTS] = useState(false);
  
  // Custom AI Form
  const [newAIName, setNewAIName] = useState('');
  const [newAICreator, setNewAICreator] = useState(user.name);
  const [newAIPersonality, setNewAIPersonality] = useState('');
  const [newAISpecialization, setNewAISpecialization] = useState('');
  const [newAIAvatar, setNewAIAvatar] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&h=200&fit=crop');

  const chatEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), [sessions, currentSessionId, isTyping]);

  const currentSession = sessions.find(s => s.id === currentSessionId);

  const startNewSession = (ai: SpecializedAI) => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      aiId: ai.id,
      title: `${ai.name} Sync`,
      tags: [],
      messages: [],
      updatedAt: Date.now()
    };
    setSessions([newSession, ...sessions]);
    setCurrentSessionId(newSession.id);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: inputValue, timestamp: Date.now() };
    const updatedSessions = sessions.map(s => s.id === currentSessionId ? { ...s, messages: [...s.messages, userMsg], updatedAt: Date.now() } : s);
    setSessions(updatedSessions);
    setInputValue('');
    setIsTyping(true);

    try {
      const activeAI = ais.find(a => a.id === currentSession?.aiId)!;
      const history = updatedSessions.find(s => s.id === currentSessionId)!.messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      
      const { text } = await chatWithAI(activeAI, history, user.language, thinkingMode);
      const aiMsg: ChatMessage = { id: Date.now().toString(), role: 'model', text, timestamp: Date.now() };

      setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, messages: [...s.messages, aiMsg] } : s));
      if (autoTTS) await playTTS(text);
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleCreateAI = () => {
    if (!newAIName || !newAIPersonality) return;
    const ai: SpecializedAI = {
      id: `custom-${Date.now()}`,
      name: newAIName,
      creator: newAICreator,
      personality: newAIPersonality,
      specialization: newAISpecialization,
      interactionStyle: 'フレンドリーかつ専門的',
      avatar: newAIAvatar,
      isSystem: false
    };
    addCustomAI(ai);
    setIsCreatorOpen(false);
    // Reset form
    setNewAIName('');
    setNewAIPersonality('');
    setNewAISpecialization('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewAIAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  if (currentSessionId) {
    const activeAI = ais.find(a => a.id === currentSession?.aiId) || ais[0];
    return (
      <div className="flex flex-col h-full bg-slate-950 animate-in fade-in duration-500">
        <header className="glass px-6 py-4 flex items-center justify-between sticky top-0 z-50">
          <div className="flex items-center space-x-4">
            <button onClick={() => setCurrentSessionId(null)} className="text-cyan-400 text-xl">←</button>
            <img src={activeAI.avatar} className="w-8 h-8 rounded-full border border-cyan-500/30" />
            <div>
              <h3 className="font-bold text-white futuristic-font text-[9px] uppercase tracking-widest">{activeAI.name}</h3>
              <span className="text-[6px] text-cyan-500/50 font-bold uppercase">Sync Established</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
             <button onClick={() => setThinkingMode(!thinkingMode)} className={`text-[8px] font-bold px-3 py-1.5 rounded-full border transition-all ${thinkingMode ? 'bg-purple-500 border-purple-400 text-white shadow-glow' : 'border-slate-800 text-slate-500'}`}>THINK_MODE</button>
             <button onClick={() => setAutoTTS(!autoTTS)} className={`text-lg transition-all ${autoTTS ? 'text-cyan-400 drop-shadow-glow' : 'text-slate-700'}`}>🔊</button>
             <button onClick={() => confirm('Clear History?') && setSessions(sessions.map(s => s.id === currentSessionId ? {...s, messages: []} : s))} className="text-lg text-slate-600">🗑️</button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
          {currentSession?.messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-5 py-3 rounded-[24px] shadow-lg ${msg.role === 'user' ? 'bg-cyan-600 text-slate-950 font-bold' : 'glass text-slate-100 border-l-4 border-cyan-500'}`}>
                <p className="text-[11px] leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                <div className="text-[6px] opacity-40 mt-1 text-right italic">{new Date(msg.timestamp).toLocaleTimeString()}</div>
              </div>
            </div>
          ))}
          {isTyping && <div className="text-[8px] text-cyan-400 futuristic-font animate-pulse">SYSTEM_PROCESSING...</div>}
          <div ref={chatEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="p-6">
          <div className="glass p-2 rounded-[30px] border border-cyan-500/30 flex items-center pr-4">
            <input 
              value={inputValue} onChange={e => setInputValue(e.target.value)} 
              placeholder="Send neural signal..." 
              className="flex-1 bg-transparent px-6 py-4 outline-none text-white text-xs futuristic-font" 
            />
            <button type="submit" className="bg-cyan-500 text-slate-950 px-6 py-3 rounded-full font-bold futuristic-font text-[9px] shadow-glow">SEND</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="p-8 h-full overflow-y-auto pb-40 animate-in fade-in duration-700 scrollbar-hide">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-black futuristic-font neon-text italic tracking-tighter">NEURAL NODES</h2>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.5em] mt-2">Persona Interface Matrix</p>
        </div>
        <button onClick={() => setIsCreatorOpen(true)} className="w-14 h-14 bg-cyan-500 text-slate-950 rounded-2xl flex items-center justify-center text-3xl shadow-glow hover:rotate-90 transition-all duration-500">＋</button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {ais.map(ai => (
          <div key={ai.id} className="glass p-6 rounded-[35px] border border-cyan-900/10 flex items-center space-x-6 hover:neon-border transition group">
            <img src={ai.avatar} className="w-16 h-16 rounded-[22px] object-cover border border-white/5" />
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-white futuristic-font text-xs tracking-widest">{ai.name}</h4>
                  <p className="text-[7px] text-cyan-500/60 font-bold uppercase mt-1">Specialization: {ai.specialization}</p>
                </div>
                {!ai.isSystem && (
                  <button onClick={() => deleteAI(ai.id)} className="text-red-500/30 hover:text-red-500 transition-colors">🗑️</button>
                )}
              </div>
              <p className="text-[9px] text-slate-400 mt-2 italic line-clamp-1">{ai.personality}</p>
              <button onClick={() => startNewSession(ai)} className="mt-4 w-full py-2.5 bg-slate-900 border border-white/5 rounded-xl text-[8px] font-bold futuristic-font text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 transition-all">LINK INTERFACE</button>
            </div>
          </div>
        ))}
      </div>

      {isCreatorOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-xl">
          <div className="glass w-full max-w-lg rounded-[50px] p-10 border border-cyan-500/30 animate-in zoom-in">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-bold futuristic-font text-white italic">AI ARCHITECT</h3>
              <button onClick={() => setIsCreatorOpen(false)} className="text-slate-500 text-3xl">×</button>
            </div>
            
            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-4 scrollbar-hide">
              <div className="flex flex-col items-center mb-6">
                <div className="relative group cursor-pointer" onClick={() => document.getElementById('ai-avatar-input')?.click()}>
                  <img src={newAIAvatar} className="w-24 h-24 rounded-[30px] object-cover border-4 border-slate-900 shadow-glow" />
                  <div className="absolute inset-0 bg-black/40 rounded-[30px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition">📷</div>
                  <input id="ai-avatar-input" type="file" className="hidden" onChange={handleFileChange} />
                </div>
                <label className="text-[8px] font-bold text-slate-500 mt-4 uppercase tracking-[0.3em]">AI Appearance Module</label>
              </div>

              <div>
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Designation Name</label>
                <input value={newAIName} onChange={e => setNewAIName(e.target.value)} className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 text-white text-xs outline-none focus:border-cyan-400" />
              </div>
              <div>
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Creator ID</label>
                <input value={newAICreator} onChange={e => setNewAICreator(e.target.value)} className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 text-white text-xs outline-none focus:border-cyan-400" />
              </div>
              <div>
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Personality Parameters</label>
                <textarea value={newAIPersonality} onChange={e => setNewAIPersonality(e.target.value)} className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 text-white text-xs outline-none focus:border-cyan-400 h-24 resize-none" />
              </div>
              <div>
                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-2">Specialization Sector</label>
                <input value={newAISpecialization} onChange={e => setNewAISpecialization(e.target.value)} placeholder="e.g. Quantum Physics, Cooking, etc." className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 text-white text-xs outline-none focus:border-cyan-400" />
              </div>
            </div>

            <button onClick={handleCreateAI} className="w-full py-6 bg-cyan-500 text-slate-950 rounded-[30px] font-bold futuristic-font text-[11px] mt-10 shadow-glow active:scale-95 transition-all">INITIALIZE NEURAL ENTITY</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpecializedAITab;
