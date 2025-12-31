
import React, { useState } from 'react';

const CodingTab: React.FC = () => {
  const [background, setBackground] = useState('https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop');
  const [character, setCharacter] = useState('🤖');
  const [characterImg, setCharacterImg] = useState<string | null>(null);
  const [blocks, setBlocks] = useState<{id: number, text: string, color: string}[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const modules = [
    { text: 'MOVE 10 UNITS', color: 'bg-blue-600' },
    { text: 'ROTATE 15 DEG', color: 'bg-blue-600' },
    { text: 'REPEAT 10 TIMES', color: 'bg-orange-600' },
    { text: 'IF (SENSOR_X) THEN', color: 'bg-orange-600' },
    { text: 'PLAY_SOUND("GLITCH")', color: 'bg-pink-600' },
    { text: 'DISPLAY "CORE_SYNC"', color: 'bg-pink-600' },
  ];

  const handleFileUpload = (type: 'bg' | 'char', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (type === 'bg') setBackground(reader.result as string);
        else setCharacterImg(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 animate-in fade-in duration-700">
      <div className="p-6 border-b border-white/5 flex justify-between items-center glass">
        <div>
          <h2 className="text-xl font-bold futuristic-font neon-text italic">DI-CORE IDE</h2>
          <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Scratch Visual Matrix</p>
        </div>
        <div className="flex space-x-4">
          <label className="px-4 py-2 border border-slate-700 rounded-xl text-[8px] font-bold text-slate-400 cursor-pointer hover:border-cyan-400 transition">
            BG UP
            <input type="file" className="hidden" onChange={e => handleFileUpload('bg', e)} />
          </label>
          <label className="px-4 py-2 border border-slate-700 rounded-xl text-[8px] font-bold text-slate-400 cursor-pointer hover:border-cyan-400 transition">
            CHAR UP
            <input type="file" className="hidden" onChange={e => handleFileUpload('char', e)} />
          </label>
          <button onClick={() => setIsRunning(!isRunning)} className={`px-8 py-2 rounded-xl text-[9px] font-bold futuristic-font shadow-glow ${isRunning ? 'bg-red-500 text-white' : 'bg-cyan-500 text-slate-950'}`}>
            {isRunning ? 'STOP' : 'RUN'}
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-56 bg-slate-950 border-r border-white/5 p-4 space-y-3 overflow-y-auto scrollbar-hide">
          <h3 className="text-[9px] font-bold text-slate-600 uppercase mb-4 tracking-widest">Neural Blocks</h3>
          {modules.map((m, i) => (
            <button key={i} onClick={() => setBlocks([...blocks, {...m, id: Date.now()}])} className={`${m.color} w-full text-left px-4 py-3 rounded-xl text-white text-[9px] font-bold shadow-lg hover:scale-105 transition-all`}>
              {m.text}
            </button>
          ))}
        </div>

        <div className="flex-1 flex flex-col">
          <div className="h-1/2 relative bg-slate-900 overflow-hidden border-b border-white/5">
            <img src={background} className={`w-full h-full object-cover transition-all duration-1000 ${isRunning ? 'scale-105' : 'scale-100'}`} />
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${isRunning ? 'animate-bounce scale-110' : ''}`}>
              {characterImg ? (
                <img src={characterImg} className="w-20 h-20 object-contain shadow-glow" />
              ) : (
                <div className="text-6xl drop-shadow-glow">{character}</div>
              )}
            </div>
          </div>

          <div className="h-1/2 bg-slate-950/50 p-6 flex flex-col">
            <div className="flex justify-between mb-4">
              <span className="text-[9px] font-bold text-cyan-400/50 futuristic-font tracking-widest uppercase">Assembly Workspace</span>
              <button onClick={() => setBlocks([])} className="text-[8px] text-red-500/50 font-bold hover:text-red-500">CLEAR</button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 scrollbar-hide">
              {blocks.map(b => (
                <div key={b.id} className={`${b.color} px-5 py-3 rounded-xl text-white text-[9px] font-bold flex justify-between items-center group animate-in slide-in-from-bottom-2`}>
                   <span>{b.text}</span>
                   <button onClick={() => setBlocks(blocks.filter(bl => bl.id !== b.id))} className="opacity-0 group-hover:opacity-100 transition">×</button>
                </div>
              ))}
              {blocks.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center opacity-10">
                  <div className="text-4xl mb-4">📂</div>
                  <p className="text-[10px] font-bold uppercase tracking-widest">Workspace Empty</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingTab;
