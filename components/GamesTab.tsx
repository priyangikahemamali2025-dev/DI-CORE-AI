
import React, { useState, useEffect, useRef } from 'react';

type GameId = 'neon-runner' | 'cyber-racer' | 'glitch-survival' | 'void-explorer';

const GamesTab: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const games = [
    { id: 'neon-runner', name: 'NEON RUNNER', category: 'Arcade', players: '24k', icon: '🏃‍♂️', image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&h=300&fit=crop' },
    { id: 'cyber-racer', name: 'CYBER RACER', category: 'Racing', players: '12k', icon: '🏎️', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop' },
    { id: 'glitch-survival', name: 'GLITCH SURVIVAL', category: 'Survival', players: '8k', icon: '🧟', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop' },
    { id: 'void-explorer', name: 'CITY EXPLORER (GTA Style)', category: 'Open World', players: '5k', icon: '🏙️', image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=400&h=300&fit=crop' },
  ];

  if (activeGame) {
    return <GameEngine gameId={activeGame} onBack={() => setActiveGame(null)} />;
  }

  return (
    <div className="p-6 h-full animate-in fade-in duration-500 overflow-y-auto pb-32">
      <div className="flex flex-col mb-8">
        <h2 className="text-3xl font-bold futuristic-font neon-text mb-2 italic">GAME MATRIX</h2>
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.5em]">Global Simulation Hub Active</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {games.map(game => (
          <div 
            key={game.id} 
            onClick={() => setActiveGame(game.id as GameId)}
            className="glass group rounded-[40px] border border-cyan-900/20 overflow-hidden cursor-pointer hover:neon-border transition-all relative"
          >
            <div className="h-48 relative">
              <img src={game.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <div className="absolute top-4 right-4 bg-slate-950/80 px-3 py-1 rounded-full text-[10px] futuristic-font text-cyan-400 border border-cyan-400/30">
                {game.players} ACTIVE
              </div>
            </div>
            <div className="p-6 flex justify-between items-end">
              <div>
                <span className="text-[8px] font-bold text-cyan-400 uppercase tracking-widest">{game.category}</span>
                <h4 className="text-xl font-bold futuristic-font text-white group-hover:neon-text transition-all mt-1">{game.name}</h4>
              </div>
              <button className="bg-cyan-500 text-slate-950 px-6 py-2 rounded-2xl font-bold futuristic-font text-[10px] shadow-lg shadow-cyan-900/50">INITIALIZE</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const GameEngine: React.FC<{ gameId: GameId, onBack: () => void }> = ({ gameId, onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let frame = 0;
    
    // Logic based on gameId
    const isRunner = gameId === 'neon-runner';
    const isRacer = gameId === 'cyber-racer';
    const isSurvival = gameId === 'glitch-survival';
    const isExplorer = gameId === 'void-explorer';

    const player = { x: 100, y: 100, w: 20, h: 20, dy: 0, dx: 0, angle: 0 };
    const items: any[] = [];
    const bullets: any[] = [];

    const handleInput = (e: MouseEvent | TouchEvent) => {
      if (gameOver) { setGameOver(false); setScore(0); return; }
      if (isRunner) player.dy = -8;
      if (isRacer) player.dx = (player.dx === 0) ? 5 : 0; // Toggle lane
    };

    const handleKey = (e: KeyboardEvent) => {
        if (isSurvival || isExplorer) {
            if (e.key === 'ArrowUp') player.y -= 5;
            if (e.key === 'ArrowDown') player.y += 5;
            if (e.key === 'ArrowLeft') player.x -= 5;
            if (e.key === 'ArrowRight') player.x += 5;
        }
    };

    window.addEventListener('keydown', handleKey);
    canvas.addEventListener('mousedown', handleInput);

    const loop = () => {
      frame++;
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Simple unified background grid
      ctx.strokeStyle = '#00d2ff11';
      for(let i=0; i<canvas.width; i+=40) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke(); }
      for(let i=0; i<canvas.height; i+=40) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke(); }

      if (!gameOver) {
        if (isRunner) {
            player.dy += 0.4; player.y += player.dy;
            if (player.y > canvas.height - 40) { player.y = canvas.height - 40; player.dy = 0; }
            if (frame % 100 === 0) items.push({ x: canvas.width, y: canvas.height - 40, w: 20, h: 20 });
            items.forEach((it, i) => { 
                it.x -= 5; 
                if (it.x < player.x + 20 && it.x + 20 > player.x && it.y < player.y + 20 && it.y + 20 > player.y) setGameOver(true);
                if (it.x < -20) { items.splice(i, 1); setScore(s => s + 1); }
            });
        } else if (isRacer) {
            // Road effect
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(100, 0, 200, canvas.height);
            player.x = 140 + (Math.sin(frame/20) > 0 ? 80 : 0);
            if (frame % 60 === 0) items.push({ x: 140 + (Math.random() > 0.5 ? 80 : 0), y: -40, w: 40, h: 40 });
            items.forEach((it, i) => {
                it.y += 6;
                if (it.y > player.y && it.y < player.y + 20 && it.x === player.x) setGameOver(true);
                if (it.y > canvas.height) { items.splice(i, 1); setScore(s => s + 1); }
            });
        } else if (isSurvival) {
            // Wave shooter
            if (frame % 40 === 0) items.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, hp: 1 });
            items.forEach((it, i) => {
                const angle = Math.atan2(player.y - it.y, player.x - it.x);
                it.x += Math.cos(angle) * 1.5; it.y += Math.sin(angle) * 1.5;
                if (Math.hypot(player.x - it.x, player.y - it.y) < 20) setGameOver(true);
                ctx.fillStyle = '#ff0055'; ctx.fillRect(it.x, it.y, 15, 15);
            });
        } else if (isExplorer) {
            // Open world simulator
            ctx.fillStyle = '#334155'; ctx.fillRect(50, 50, 300, 300); // Building
            ctx.fillStyle = '#00d2ff'; ctx.font = '10px Orbitron'; ctx.fillText("NEO CITY v1", 60, 70);
            setScore(frame);
        }

        // Draw Player
        ctx.fillStyle = '#00d2ff';
        ctx.shadowBlur = 15; ctx.shadowColor = '#00d2ff';
        ctx.fillRect(player.x, player.y, player.w, player.h);
        ctx.shadowBlur = 0;
      } else {
        ctx.fillStyle = '#ffffff'; ctx.font = '20px Orbitron'; ctx.fillText("SYSTEM CRASHED", canvas.width/2-100, canvas.height/2);
        ctx.font = '10px Orbitron'; ctx.fillText("CLICK TO REBOOT", canvas.width/2-50, canvas.height/2 + 30);
      }

      animationId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('keydown', handleKey);
        canvas.removeEventListener('mousedown', handleInput);
    };
  }, [gameId, gameOver]);

  return (
    <div className="fixed inset-0 bg-slate-950 z-[300] flex flex-col p-6 animate-in zoom-in duration-300">
      <div className="flex justify-between items-center mb-6">
        <button onClick={onBack} className="text-cyan-400 futuristic-font text-[10px] tracking-widest font-bold">← TERMINATE SESSION</button>
        <div className="text-2xl futuristic-font text-white shadow-glow">{score}</div>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-2xl aspect-video glass rounded-[40px] border-2 border-cyan-400/50 overflow-hidden relative">
          <canvas ref={canvasRef} width={800} height={450} className="w-full h-full cursor-crosshair" />
        </div>
      </div>
      <div className="mt-8 text-center">
        <p className="text-slate-500 futuristic-font text-[8px] tracking-[0.4em] uppercase">DI-CORE Engine v5.1.0 • Running {gameId.replace('-', ' ')}</p>
      </div>
    </div>
  );
};

export default GamesTab;
