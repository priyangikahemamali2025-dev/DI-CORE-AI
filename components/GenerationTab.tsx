
import React, { useState, useEffect } from 'react';
import { generateImagePro, editImage } from '../services/geminiService';
import { AspectRatio, UserProfile, SynthItem } from '../types';

interface GenerationTabProps {
  user: UserProfile;
  onGenerated: (item: SynthItem) => void;
}

const GenerationTab: React.FC<GenerationTabProps> = ({ user, onGenerated }) => {
  const [activeMode, setActiveMode] = useState<'create' | 'edit'>('create');
  const [aspectRatio, setAspectRatio] = useState<string>('1:1');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [prompt, setPrompt] = useState('');
  const [baseImage, setBaseImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAction = async () => {
    if (!prompt.trim() && activeMode !== 'edit') return;
    setIsGenerating(true);
    setResult(null);

    try {
      let finalUrl = '';
      if (activeMode === 'create') {
        finalUrl = await generateImagePro(prompt, aspectRatio, imageSize);
      } else if (activeMode === 'edit' && baseImage) {
        finalUrl = await editImage(prompt, baseImage);
      }

      if (finalUrl) {
        setResult(finalUrl);
        const newItem: SynthItem = {
          id: Date.now().toString(),
          type: 'image',
          url: finalUrl,
          prompt: prompt || 'Edited Image',
          timestamp: Date.now(),
          isFavorite: false,
          aspectRatio: aspectRatio
        };
        onGenerated(newItem);
      }
    } catch (e) {
      console.error(e);
      alert('SYNTHESIS ERROR');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setBaseImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-8 h-full bg-slate-950 overflow-y-auto pb-40 scrollbar-hide animate-in fade-in duration-700">
      <div className="mb-12">
        <h2 className="text-4xl font-black futuristic-font neon-text italic tracking-tighter">SYNTHESIS CORE</h2>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.5em] mt-2">Visual Fabrication Module</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="glass rounded-[50px] p-10 border border-cyan-900/30 flex flex-col space-y-8">
          <div className="flex bg-slate-900/50 p-2 rounded-2xl border border-slate-800">
            {(['create', 'edit'] as const).map(m => (
              <button 
                key={m} 
                onClick={() => { setActiveMode(m); setResult(null); }}
                className={`flex-1 py-3 rounded-xl text-[9px] font-bold futuristic-font tracking-widest transition-all ${activeMode === m ? 'bg-cyan-500 text-slate-950 shadow-glow' : 'text-slate-500 hover:text-cyan-400'}`}
              >
                {m.toUpperCase()}
              </button>
            ))}
          </div>

          {activeMode === 'edit' && (
            <div className="flex flex-col items-center">
              <label className="text-[9px] font-bold text-slate-500 uppercase mb-4 tracking-widest">Base Image Vector</label>
              <div 
                className="w-full aspect-square glass rounded-[30px] border-2 border-dashed border-cyan-500/20 flex flex-col items-center justify-center cursor-pointer overflow-hidden group"
                onClick={() => document.getElementById('base-img-input')?.click()}
              >
                {baseImage ? (
                  <img src={baseImage} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                ) : (
                  <span className="text-4xl opacity-20">🖼️</span>
                )}
                <input id="base-img-input" type="file" className="hidden" onChange={handleFileChange} />
              </div>
            </div>
          )}

          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-2">
              {['1:1', '16:9', '9:16'].map(r => (
                <button key={r} onClick={() => setAspectRatio(r)} className={`py-3 rounded-xl border text-[9px] font-bold futuristic-font transition ${aspectRatio === r ? 'border-cyan-400 bg-cyan-400/10 text-cyan-400 shadow-glow' : 'border-slate-800 text-slate-500'}`}>{r}</button>
              ))}
            </div>
            
            {activeMode === 'create' && (
              <div className="flex space-x-2">
                {['1K', '2K', '4K'].map(s => (
                  <button key={s} onClick={() => setImageSize(s as any)} className={`flex-1 py-3 rounded-xl border text-[9px] font-bold futuristic-font transition ${imageSize === s ? 'border-cyan-400 bg-cyan-400/10 text-cyan-400 shadow-glow' : 'border-slate-800 text-slate-500'}`}>{s}</button>
                ))}
              </div>
            )}

            <textarea 
              value={prompt} onChange={e => setPrompt(e.target.value)} 
              placeholder={activeMode === 'edit' ? "Instruct the AI (e.g. 'Add a retro filter')" : "Describe your vision..."}
              className="w-full h-32 glass border border-slate-800 rounded-[30px] p-6 text-white text-xs futuristic-font outline-none focus:border-cyan-400 resize-none transition-all"
            />

            <button 
              onClick={handleAction} disabled={isGenerating}
              className="w-full py-8 bg-cyan-500 text-slate-950 rounded-[35px] font-bold futuristic-font text-[11px] shadow-glow hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
            >
              {isGenerating ? 'PROCESSING NEURAL SIGNAL...' : 'START SYNTHESIS'}
            </button>
          </div>
        </div>

        <div className="flex flex-col space-y-6">
          {isGenerating ? (
            <div className="glass rounded-[50px] aspect-square flex flex-col items-center justify-center border-2 border-dashed border-cyan-400/20">
              <div className="w-20 h-20 border-t-4 border-cyan-400 rounded-full animate-spin shadow-glow mb-6"></div>
              <p className="text-cyan-400 font-bold futuristic-font text-[9px] tracking-[0.5em] animate-pulse">QUANTUM_FABRICATING...</p>
            </div>
          ) : result ? (
            <div className="glass rounded-[50px] border border-cyan-500/30 overflow-hidden shadow-2xl animate-in zoom-in">
              <div className="p-6 flex justify-between items-center border-b border-white/5">
                <span className="text-[8px] font-bold futuristic-font text-cyan-400 uppercase tracking-widest">Signal Locked</span>
                <a href={result} download={`di-core-synth-${Date.now()}`} className="px-6 py-2 bg-white text-slate-950 rounded-full text-[9px] font-bold futuristic-font">HQ DOWNLOAD</a>
              </div>
              <div className="bg-slate-950 p-2">
                <img src={result} className="w-full rounded-[40px]" />
              </div>
            </div>
          ) : (
            <div className="glass rounded-[50px] aspect-square flex flex-col items-center justify-center border-2 border-dashed border-slate-900">
              <p className="text-slate-700 font-bold futuristic-font text-[9px] uppercase tracking-[0.4em]">Awaiting Output</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GenerationTab;
