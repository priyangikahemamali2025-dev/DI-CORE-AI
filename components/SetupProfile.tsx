
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface SetupProfileProps {
  onComplete: (profile: UserProfile) => void;
}

const SetupProfile: React.FC<SetupProfileProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('未設定');
  const [language, setLanguage] = useState<'ja' | 'en' | 'ko' | 'si'>('ja');
  const [avatar, setAvatar] = useState('https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=200&h=200&fit=crop');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onComplete({ name, gender, avatar, language });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white p-6 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#00d2ff1a,transparent_70%)]"></div>
      
      <div className="glass p-10 rounded-[50px] border border-cyan-500/30 w-full max-w-md text-center relative z-10 animate-in zoom-in duration-1000">
        <h1 className="text-4xl font-bold futuristic-font neon-text mb-2 tracking-tighter italic">DI-CORE</h1>
        <p className="text-slate-500 mb-8 font-bold text-[10px] tracking-[0.5em] uppercase">Initialize User Neural Interface</p>
        
        <div className="relative mb-8 group cursor-pointer" onClick={() => document.getElementById('avatar-input')?.click()}>
          <div className="absolute inset-0 bg-cyan-400 rounded-full blur-3xl opacity-10 group-hover:opacity-30 transition"></div>
          <img src={avatar} className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-slate-900 shadow-[0_0_30px_#00d2ff44] group-hover:scale-105 transition duration-500" />
          <div className="absolute bottom-1 right-1/3 translate-x-1/2 bg-cyan-500 text-slate-950 p-2 rounded-full shadow-lg border-2 border-slate-950">📷</div>
          <input id="avatar-input" type="file" className="hidden" onChange={handleFileChange} />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-left">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 block">CODENAME</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="NAME"
              className="w-full bg-slate-900/50 border border-slate-800 focus:border-cyan-400 rounded-2xl px-6 py-4 outline-none futuristic-font text-xs transition-all"
            />
          </div>

          <div className="text-left">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 block">SYSTEM LANGUAGE</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'ja', label: '日本語' },
                { id: 'en', label: 'ENGLISH' },
                { id: 'ko', label: '한국어' },
                { id: 'si', label: 'සිංහල' }
              ].map(lang => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setLanguage(lang.id as any)}
                  className={`py-3 rounded-xl text-[9px] font-bold futuristic-font border transition-all ${language === lang.id ? 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-lg' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <div className="text-left">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 block">BIOLOGICAL MARKER</label>
            <div className="grid grid-cols-3 gap-2">
              {['MALE', 'FEMALE', 'OTHER'].map(g => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`py-3 rounded-xl text-[9px] font-bold futuristic-font border transition-all ${gender === g ? 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-lg' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-cyan-500 text-slate-950 rounded-[25px] font-bold futuristic-font text-sm tracking-widest shadow-[0_15px_30px_-10px_#00d2ffaa] hover:scale-[1.02] active:scale-95 transition-all mt-4"
          >
            BOOT SYSTEM
          </button>
        </form>
      </div>
    </div>
  );
};

export default SetupProfile;
