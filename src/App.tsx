import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Music, Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-cyan-400/30">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-8 py-6 flex justify-between items-center border-bottom border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.3)]">
            <Gamepad2 className="text-black w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter italic uppercase">
            NEON<span className="text-cyan-400">SNAKE</span>
          </h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500">
          <a href="#" className="hover:text-white transition-colors">Arcade</a>
          <a href="#" className="hover:text-white transition-colors">Music</a>
          <a href="#" className="hover:text-white transition-colors">Leaderboard</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 text-zinc-400 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </button>
          <div className="h-8 w-[1px] bg-white/10" />
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">Player One</p>
              <p className="text-xs font-bold text-white">CH SURYA</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 overflow-hidden">
              <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 p-8 max-w-7xl mx-auto w-full">
        
        {/* Left Section - Info/Stats */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden xl:flex flex-col gap-8 w-64"
        >
          <div className="space-y-2">
            <h2 className="text-4xl font-black italic tracking-tighter leading-none">BEAT THE<br /><span className="text-pink-500">HIGHSCORE.</span></h2>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Navigate the neon grid, collect the pulses, and vibe to the AI generated synthwave tracks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-1">Current Session</p>
              <p className="text-xl font-mono text-white">00:12:45</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-1">Total Pulses</p>
              <p className="text-xl font-mono text-white">1,284</p>
            </div>
          </div>
        </motion.div>

        {/* Center Section - Game */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-shrink-0"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Section - Music Player */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-8 w-full max-w-md"
        >
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
              <Music className="text-pink-500 w-4 h-4" />
            </div>
            <h2 className="text-xl font-bold tracking-tight">VIBE STATION</h2>
          </div>
          
          <MusicPlayer />

          <div className="bg-zinc-900/30 rounded-3xl p-6 border border-white/5">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-500 mb-4">Up Next</h4>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-lg bg-zinc-800 overflow-hidden opacity-50 group-hover:opacity-100 transition-opacity">
                    <img src={`https://picsum.photos/seed/track${i}/100/100`} alt="Next" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-zinc-400 group-hover:text-white transition-colors">Future Echoes</p>
                    <p className="text-xs text-zinc-600">Synth Master</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 p-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-600 border-t border-white/5">
        <p>© 2026 NEON SNAKE ARCADE</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-zinc-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Terms</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Support</a>
        </div>
      </footer>
    </div>
  );
}
