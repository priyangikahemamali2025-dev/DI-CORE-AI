
import React, { useState } from 'react';

const CutTab: React.FC = () => {
  const [activeTool, setActiveTool] = useState('EDIT');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(12.45);
  const totalTime = 60.00;

  const tools = [
    { id: 'EDIT', icon: '✂️', label: 'EDIT' },
    { id: 'AUDIO', icon: '🎵', label: 'AUDIO' },
    { id: 'TEXT', icon: 'T', label: 'TEXT' },
    { id: 'OVERLAY', icon: '📁', label: 'PI-P' },
    { id: 'EFFECTS', icon: '✨', label: 'FX' },
    { id: 'FILTER', icon: '🌈', label: 'LUT' },
    { id: 'AI', icon: '🤖', label: 'AI TOOL' },
  ];

  const editOptions = [
    { label: 'Split', icon: '↔️' },
    { label: 'Speed', icon: '⏩' },
    { label: 'Animation', icon: '🎬' },
    { label: 'Style', icon: '🎨' },
    { label: 'Retouch', icon: '💄' },
    { label: 'Background', icon: '🖼️' },
  ];

  return (
    <div className="h-full flex flex-col bg-slate-950 animate-in fade-in duration-700">
      {/* Top Bar */}
      <div className="px-6 py-4 flex justify-between items-center glass border-b border-white/5">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center text-slate-950 font-bold futuristic-font text-xs shadow-glow">DI</div>
          <h2 className="text-xs font-bold futuristic-font text-white tracking-widest">CUT PRO v1.0</h2>
        </div>
        <div className="flex space-x-4">
          <div className="hidden sm:flex items-center space-x-2 px-3 py-1 bg-slate-900 rounded-lg border border-white/5">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[8px] text-slate-400 font-bold uppercase">Cloud Sync Active</span>
          </div>
          <button className="bg-cyan-500 text-slate-950 px-6 py-2 rounded-xl font-bold futuristic-font text-[9px] shadow-lg hover:scale-105 active:scale-95 transition-all">EXPORT 4K</button>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 flex flex-col sm:flex-row overflow-hidden">
        {/* Left Sidebar: Assets & Tools */}
        <div className="w-full sm:w-20 bg-slate-900/50 border-r border-white/5 flex flex-row sm:flex-col items-center py-2 sm:py-6 space-x-4 sm:space-x-0 sm:space-y-8 overflow-x-auto sm:overflow-y-auto px-4 sm:px-0">
          {tools.map(tool => (
            <button 
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={`flex flex-col items-center space-y-1 group transition-all min-w-[50px] ${activeTool === tool.id ? 'opacity-100 scale-110' : 'opacity-30 hover:opacity-100'}`}
            >
              <div className={`text-xl transition-all ${activeTool === tool.id ? 'drop-shadow-[0_0_8px_rgba(0,210,255,0.8)]' : ''}`}>{tool.icon}</div>
              <span className={`text-[7px] font-bold futuristic-font tracking-tighter ${activeTool === tool.id ? 'text-cyan-400' : 'text-slate-500'}`}>{tool.label}</span>
            </button>
          ))}
        </div>

        {/* Center: Preview Window */}
        <div className="flex-1 flex flex-col bg-slate-950 relative overflow-hidden p-4">
           <div className="flex-1 glass rounded-[30px] border border-cyan-900/20 overflow-hidden relative shadow-2xl flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=800&h=600&fit=crop" 
                className={`w-full h-full object-cover opacity-80 ${isPlaying ? 'scale-105' : 'scale-100'} transition-transform duration-[10000ms] ease-linear`}
                alt="Video Preview"
              />
              <div className="absolute inset-0 bg-slate-950/20"></div>
              
              {/* Overlay HUD */}
              <div className="absolute top-6 left-6 flex space-x-2">
                <span className="bg-red-600 px-2 py-0.5 rounded text-[8px] font-bold text-white uppercase animate-pulse">REC</span>
                <span className="bg-slate-900/80 px-2 py-0.5 rounded text-[8px] font-bold text-slate-300 futuristic-font border border-white/10">00:00:12:45</span>
              </div>
              
              <div className="absolute bottom-6 flex items-center space-x-8 px-8 py-3 glass rounded-full border border-white/10 shadow-2xl">
                 <button className="text-xl hover:scale-120 transition">⏮️</button>
                 <button 
                   onClick={() => setIsPlaying(!isPlaying)}
                   className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-950 text-2xl shadow-glow hover:scale-110 active:scale-90 transition-all"
                 >
                   {isPlaying ? '⏸️' : '▶️'}
                 </button>
                 <button className="text-xl hover:scale-120 transition">⏭️</button>
              </div>

              {/* Watermark */}
              <div className="absolute top-6 right-6 opacity-20 futuristic-font text-[10px] text-white italic">DI-CORE CUT ENGINE</div>
           </div>
        </div>

        {/* Right Sidebar: Context Options */}
        <div className="w-full sm:w-64 bg-slate-900/30 border-l border-white/5 p-6 overflow-y-auto hidden lg:block">
           <h3 className="text-[10px] font-bold text-cyan-400/60 futuristic-font uppercase tracking-widest mb-8">Asset Parameters</h3>
           
           <div className="space-y-10">
             <OptionSlider label="Volume" value={80} />
             <OptionSlider label="Saturation" value={110} />
             <OptionSlider label="Blur Radius" value={0} />
             <OptionSlider label="Motion Blur" value={45} />
             
             <div className="pt-4 space-y-4">
                <label className="text-[8px] font-bold text-slate-600 uppercase">AI Features</label>
                <button className="w-full py-3 glass rounded-xl border border-cyan-400/20 text-[9px] font-bold futuristic-font text-cyan-400 hover:bg-cyan-400/10 transition">AI Auto Caption</button>
                <button className="w-full py-3 glass rounded-xl border border-cyan-400/20 text-[9px] font-bold futuristic-font text-cyan-400 hover:bg-cyan-400/10 transition">Smart BG Removal</button>
                <button className="w-full py-3 glass rounded-xl border border-cyan-400/20 text-[9px] font-bold futuristic-font text-cyan-400 hover:bg-cyan-400/10 transition">Neural Upscale</button>
             </div>
           </div>
        </div>
      </div>

      {/* Bottom: Timeline Area */}
      <div className="h-1/3 bg-slate-900/80 border-t border-white/10 flex flex-col relative">
        <div className="flex items-center justify-between px-6 py-2 border-b border-white/5">
          <div className="flex space-x-6">
            {editOptions.map(opt => (
              <button key={opt.label} className="flex items-center space-x-1.5 opacity-50 hover:opacity-100 transition group">
                <span className="text-xs group-hover:scale-110 transition">{opt.icon}</span>
                <span className="text-[8px] font-bold text-slate-300 futuristic-font uppercase">{opt.label}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-3">
             <button className="text-slate-500 text-lg hover:text-white">↩️</button>
             <button className="text-slate-500 text-lg hover:text-white">↪️</button>
             <div className="w-px h-4 bg-slate-800 mx-2"></div>
             <button className="text-cyan-400 text-lg">🔍</button>
          </div>
        </div>

        <div className="flex-1 overflow-x-auto relative scrollbar-hide">
          {/* Time Marker Bar */}
          <div className="h-6 border-b border-white/5 flex items-end px-20 space-x-20 opacity-20">
            {[0, 10, 20, 30, 40, 50, 60].map(s => (
              <div key={s} className="text-[7px] font-bold text-slate-500 futuristic-font whitespace-nowrap">00:00:{s < 10 ? '0'+s : s}:00</div>
            ))}
          </div>

          <div className="p-4 space-y-2 relative min-w-[1500px]">
            {/* Playhead line */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 shadow-glow z-20 pointer-events-none" 
              style={{ left: `${20 + (currentTime/totalTime)*1460}px` }}
            >
              <div className="w-3 h-3 bg-cyan-400 rounded-full -ml-1.25 -mt-1.5 border-2 border-slate-900 shadow-glow"></div>
            </div>

            {/* Track 1: Video */}
            <div className="h-12 bg-blue-600/20 border border-blue-500/30 rounded-lg relative overflow-hidden group cursor-move">
              <div className="absolute inset-0 flex">
                <div className="w-64 bg-blue-600/40 border-r border-blue-400/50 flex items-center px-4 space-x-2">
                   <img src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=50&h=30&fit=crop" className="rounded" alt="Thumb" />
                   <span className="text-[8px] font-bold text-white futuristic-font truncate">Main_Project_Scene_01</span>
                </div>
                <div className="flex-1 bg-blue-600/20 border-r border-blue-400/50"></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 to-transparent pointer-events-none"></div>
            </div>

            {/* Track 2: Audio */}
            <div className="h-10 bg-green-600/20 border border-green-500/30 rounded-lg relative overflow-hidden">
              <div className="absolute inset-0 flex items-center px-4 space-x-2">
                <span className="text-[8px] font-bold text-green-400 futuristic-font">Waveform_Stereo_Master.wav</span>
                <div className="flex-1 h-1 flex items-center space-x-1 opacity-50">
                   {Array.from({length: 100}).map((_, i) => (
                     <div key={i} className="w-1 bg-green-400" style={{height: `${Math.random()*100}%`}}></div>
                   ))}
                </div>
              </div>
            </div>

            {/* Track 3: Text/Overlay */}
            <div className="h-8 bg-purple-600/20 border border-purple-500/30 rounded-lg w-1/3 ml-[300px] flex items-center px-4">
               <span className="text-[8px] font-bold text-purple-400 futuristic-font uppercase tracking-widest">Subtitle Overlay: [Neural Pulse]</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const OptionSlider: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div className="space-y-3">
    <div className="flex justify-between items-center">
      <label className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{label}</label>
      <span className="text-[8px] text-white font-bold futuristic-font">{value}</span>
    </div>
    <div className="h-1 bg-slate-800 rounded-full relative overflow-hidden">
      <div className="absolute top-0 left-0 h-full bg-cyan-500 shadow-glow" style={{ width: `${value}%` }}></div>
    </div>
  </div>
);

export default CutTab;
