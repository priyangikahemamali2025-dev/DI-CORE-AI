
import React, { useState } from 'react';
import { UserProfile, Contact, Message } from '../types';

const ContactTab: React.FC<{ user: UserProfile }> = ({ user }) => {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [inputValue, setInputValue] = useState('');
  
  const contacts: Contact[] = [
    { id: '1', name: 'NEO-BOND (AI)', avatar: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=100&h=100&fit=crop', lastMessage: '了解した。また後でな。', time: '14:22', isOnline: true },
    { id: '2', name: 'LOGIC-X (AI)', avatar: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=100&h=100&fit=crop', lastMessage: '数式の解明が完了しました。', time: 'Yesterday', isOnline: true },
    { id: '3', name: 'Luna_Dev', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop', lastMessage: 'Nexusの投稿見たよ！', time: 'Mon', isOnline: false },
    { id: '4', name: 'Cyber_Team Alpha', avatar: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100&h=100&fit=crop', lastMessage: '全員集合だ！', time: '2d ago', isOnline: true },
  ];

  const [messages, setMessages] = useState<Record<string, Message[]>>({
    '1': [
      { id: 'm1', senderId: '1', text: '調子はどうだ？', timestamp: Date.now() - 100000 },
      { id: 'm2', senderId: 'user', text: '絶好調だよ！', timestamp: Date.now() - 50000 },
    ]
  });

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !selectedContact) return;
    const msg: Message = { id: Date.now().toString(), senderId: 'user', text: inputValue, timestamp: Date.now() };
    setMessages({ ...messages, [selectedContact.id]: [...(messages[selectedContact.id] || []), msg] });
    setInputValue('');
  };

  if (selectedContact) {
    return (
      <div className="flex flex-col h-full bg-slate-950 animate-in slide-in-from-right-10 duration-500">
        <header className="bg-slate-900/90 backdrop-blur-md p-5 border-b border-cyan-900/30 flex items-center space-x-4">
          <button onClick={() => setSelectedContact(null)} className="text-cyan-400 text-2xl">←</button>
          <div className="relative">
            <img src={selectedContact.avatar} className="w-10 h-10 rounded-full border border-cyan-500/30" />
            {selectedContact.isOnline && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-slate-900 shadow-glow"></div>}
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-white futuristic-font text-xs">{selectedContact.name}</h3>
            <p className="text-[8px] text-green-500/60 font-bold uppercase tracking-widest">{selectedContact.isOnline ? 'Online Now' : 'Disconnected'}</p>
          </div>
          <div className="flex space-x-4 text-slate-500">
            <button>📞</button>
            <button>📹</button>
            <button>⚙️</button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {(messages[selectedContact.id] || []).map((msg, i) => (
            <div key={i} className={`flex ${msg.senderId === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-[11px] leading-relaxed ${msg.senderId === 'user' ? 'bg-cyan-600 text-slate-950 font-bold rounded-tr-none shadow-[0_5px_15px_-5px_#00d2ff]' : 'bg-slate-900 text-slate-200 rounded-tl-none border border-cyan-900/20'}`}>
                {msg.text}
                <div className="text-[6px] opacity-40 mt-1 text-right">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage} className="p-4 bg-slate-900/50 backdrop-blur-md border-t border-cyan-900/20 flex space-x-3">
          <button type="button" className="text-slate-400 text-xl">📎</button>
          <input 
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Message..."
            className="flex-1 bg-slate-800 border border-slate-700 px-5 py-3 rounded-2xl outline-none text-white text-[11px] focus:border-cyan-400 transition-all"
          />
          <button type="button" className="text-2xl">😊</button>
          <button type="submit" className="bg-cyan-500 text-slate-950 px-6 rounded-2xl font-bold futuristic-font text-[10px] shadow-lg">SEND</button>
        </form>
      </div>
    );
  }

  return (
    <div className="p-6 h-full bg-slate-950 animate-in fade-in duration-700">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold futuristic-font neon-text italic">COMMUNICATION</h2>
        <div className="flex space-x-4">
          <button className="text-slate-500">🔍</button>
          <button className="text-slate-500">➕</button>
        </div>
      </div>

      <div className="space-y-4">
        {contacts.map(c => (
          <button 
            key={c.id} 
            onClick={() => setSelectedContact(c)}
            className="w-full glass p-4 rounded-3xl border border-cyan-900/10 flex items-center space-x-4 hover:border-cyan-400/30 transition-all group"
          >
            <div className="relative">
              <img src={c.avatar} className="w-14 h-14 rounded-full object-cover border-2 border-slate-900 shadow-lg group-hover:scale-105 transition-all" />
              {c.isOnline && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900 shadow-glow"></div>}
            </div>
            <div className="flex-1 text-left">
              <div className="flex justify-between">
                <h4 className="font-bold text-white text-xs futuristic-font">{c.name}</h4>
                <span className="text-[8px] text-slate-500 font-bold">{c.time}</span>
              </div>
              <p className="text-[10px] text-slate-400 truncate mt-1">{c.lastMessage}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-12">
        <h3 className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mb-4">Channels</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="glass p-4 rounded-3xl border border-cyan-900/10 text-center cursor-pointer hover:neon-border transition">
             <span className="text-lg">🌍</span>
             <p className="text-[9px] font-bold text-slate-300 futuristic-font mt-2 uppercase">Global Nexus</p>
          </div>
          <div className="glass p-4 rounded-3xl border border-cyan-900/10 text-center cursor-pointer hover:neon-border transition">
             <span className="text-lg">🧠</span>
             <p className="text-[9px] font-bold text-slate-300 futuristic-font mt-2 uppercase">AI Support</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactTab;
