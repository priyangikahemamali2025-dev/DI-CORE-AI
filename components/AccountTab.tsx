
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface AccountTabProps {
  user: UserProfile;
  onUpdate: (profile: UserProfile) => void;
}

const AccountTab: React.FC<AccountTabProps> = ({ user, onUpdate }) => {
  const [profile, setProfile] = useState<UserProfile>(user);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    onUpdate(profile);
    setIsEditing(false);
  };

  const clearAllHistory = () => {
    if (confirm('すべてのチャット履歴を消去しますか？この操作は取り消せません。')) {
      localStorage.removeItem('di-core-sessions');
      alert('すべてのデータをパージしました。');
      window.location.reload();
    }
  };

  const exportAllData = () => {
    const data = {
      profile: user,
      sessions: JSON.parse(localStorage.getItem('di-core-sessions') || '[]'),
      synthHistory: JSON.parse(localStorage.getItem('di-core-synth-history') || '[]'),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `di-core-export-${Date.now()}.json`;
    a.click();
  };

  const getLangDisplay = (code: string) => {
    switch(code) {
      case 'en': return 'English';
      case 'ko': return 'Korean';
      case 'si': return 'Sinhala';
      case 'ja': default: return 'Japanese';
    }
  };

  return (
    <div className="p-8 animate-in slide-in-from-bottom-4 duration-500 bg-slate-950 min-h-full pb-32 overflow-y-auto scrollbar-hide">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold futuristic-font neon-text italic">CORE INTERFACE</h2>
        <div className="flex space-x-3">
           {isEditing ? (
             <button onClick={handleSave} className="px-6 py-2 bg-cyan-500 text-slate-950 rounded-xl text-[10px] font-bold futuristic-font shadow-glow">COMMIT</button>
           ) : (
             <button onClick={() => setIsEditing(true)} className="px-6 py-2 glass text-cyan-400 rounded-xl text-[10px] font-bold futuristic-font">REPROGRAM</button>
           )}
        </div>
      </div>

      <div className="space-y-10">
        <div className="glass rounded-[50px] p-12 border border-cyan-900/20 relative overflow-hidden flex flex-col items-center">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-4xl futuristic-font italic">DI-CORE v4.2</div>
          <img src={profile.avatar} className="w-32 h-32 rounded-full border-4 border-slate-900 mb-8 shadow-[0_0_40px_rgba(0,210,255,0.3)] object-cover" />
          
          {isEditing ? (
            <div className="w-full max-w-xs space-y-4">
              <input 
                value={profile.name} 
                onChange={e => setProfile({...profile, name: e.target.value})}
                placeholder="NAME"
                className="w-full bg-slate-900/80 border border-cyan-500/30 rounded-xl px-6 py-2 text-xl font-bold text-white text-center futuristic-font outline-none focus:border-cyan-400"
              />
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'ja', label: '日本語' },
                  { id: 'en', label: 'EN' },
                  { id: 'ko', label: '한국어' },
                  { id: 'si', label: 'සිංහල' }
                ].map(lang => (
                  <button
                    key={lang.id}
                    onClick={() => setProfile({...profile, language: lang.id as any})}
                    className={`py-2 rounded-lg text-[9px] font-bold futuristic-font border transition-all ${profile.language === lang.id ? 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-glow' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-900/50 rounded-2xl border border-white/5">
                <span className="text-[9px] font-bold futuristic-font text-slate-400">GENDER</span>
                <select 
                  value={profile.gender} 
                  onChange={e => setProfile({...profile, gender: e.target.value})}
                  className="bg-transparent text-white text-[9px] font-bold futuristic-font outline-none"
                >
                  <option value="MALE">MALE</option>
                  <option value="FEMALE">FEMALE</option>
                  <option value="OTHER">OTHER</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white futuristic-font">{profile.name}</h3>
              <div className="flex flex-col items-center mt-2 space-y-2">
                <div className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[8px] font-bold text-cyan-400 futuristic-font uppercase tracking-widest">
                  Language: {getLangDisplay(profile.language)}
                </div>
                <div className="text-[8px] font-bold text-slate-500 futuristic-font uppercase">{profile.gender}</div>
              </div>
            </div>
          )}
          <p className="text-cyan-400 text-[10px] font-bold futuristic-font tracking-[0.5em] mt-4 uppercase opacity-60">Authorized User</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="glass p-8 rounded-[40px] border border-cyan-900/10">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">Neural Storage Management</h4>
            <div className="space-y-4">
              <button onClick={exportAllData} className="w-full flex items-center justify-between p-5 bg-slate-900/50 rounded-3xl border border-white/5 hover:border-cyan-400 transition-all group">
                <span className="text-xs font-bold futuristic-font text-slate-300 group-hover:text-cyan-400">EXPORT_CHRONICLES.dat</span>
                <span className="text-slate-600 group-hover:text-cyan-400">⬇️</span>
              </button>
              <button onClick={clearAllHistory} className="w-full flex items-center justify-between p-5 bg-slate-900/50 rounded-3xl border border-red-900/20 hover:border-red-500 transition-all group">
                <span className="text-xs font-bold futuristic-font text-slate-300 group-hover:text-red-500">PURGE_MEMORY_CACHES</span>
                <span className="text-slate-600 group-hover:text-red-500">🧨</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountTab;
