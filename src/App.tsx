import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-[#0ff] font-mono overflow-hidden relative crt-flicker uppercase selection:bg-[#f0f] selection:text-black">
      <div className="scanlines" />
      
      <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col relative z-10">
        <header className="mb-8 text-center border-b-4 border-[#f0f] pb-4 relative">
          <div className="glitch-container inline-block">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-[#0ff] mix-blend-screen">
              SYS.TERMINAL // GLITCH_CADE
            </h1>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-[#f0f] mix-blend-screen absolute top-0 left-[2px] glitch-cyan" aria-hidden="true">
              SYS.TERMINAL // GLITCH_CADE
            </h1>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-[#0ff] mix-blend-screen absolute top-0 left-[-2px] glitch-magenta" aria-hidden="true">
              SYS.TERMINAL // GLITCH_CADE
            </h1>
          </div>
          <p className="text-[#f0f] mt-2 tracking-widest text-xl">
            [STATUS: ONLINE] // DATA_FRAGMENTS: {score}
          </p>
        </header>

        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          <div className="w-full lg:w-auto flex justify-center order-2 lg:order-1">
            <MusicPlayer />
          </div>

          <div className="w-full lg:w-auto flex justify-center order-1 lg:order-2">
            <SnakeGame onScoreChange={setScore} />
          </div>
        </main>

        <footer className="mt-8 text-center text-[#0ff] text-lg border-t-4 border-[#f0f] pt-4">
          <p>END OF LINE // KERNEL PANIC IMMINENT</p>
        </footer>
      </div>
    </div>
  );
}
