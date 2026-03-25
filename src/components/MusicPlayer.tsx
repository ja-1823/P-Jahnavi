import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'Those Eyes',
    artist: 'New West',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '3:41'
  },
  {
    id: 2,
    title: 'Cybernetic Pulse',
    artist: 'AI Darksynth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05'
  },
  {
    id: 3,
    title: 'Digital Horizon',
    artist: 'AI Retrowave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:44'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Audio play error:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="w-full max-w-md bg-black border-4 border-[#f0f] p-6 shadow-[-8px_8px_0_#0ff]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
      
      <div className="flex items-center space-x-4 mb-6 border-b-2 border-[#0ff] pb-4">
        <div className="w-16 h-16 bg-black border-2 border-[#0ff] flex items-center justify-center relative overflow-hidden">
          <Music className="w-8 h-8 text-[#f0f] z-10" />
          {isPlaying && (
            <div className="absolute inset-0 bg-[#0ff]/20 animate-pulse" />
          )}
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-2xl font-bold text-[#0ff] truncate uppercase">
            {currentTrack.title}
          </h3>
          <p className="text-lg text-[#f0f] truncate uppercase">
            {currentTrack.artist}
          </p>
        </div>
        <button 
          onClick={toggleMute}
          className="text-[#0ff] hover:text-[#f0f] transition-none bg-black border-2 border-[#0ff] p-2"
        >
          {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 border-2 border-[#f0f] p-1">
        <div className="h-4 w-full bg-black relative overflow-hidden">
          <div 
            className="h-full bg-[#0ff]"
            style={{ width: `${progress}%` }}
          />
          {/* Glitch artifacts on progress bar */}
          {isPlaying && (
             <div className="absolute top-0 bottom-0 w-2 bg-[#f0f] animate-ping" style={{ left: `${progress}%` }} />
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-6">
        <button 
          onClick={handlePrev}
          className="text-[#f0f] hover:text-[#0ff] transition-none border-2 border-[#f0f] p-2 hover:border-[#0ff]"
        >
          <SkipBack className="w-8 h-8 fill-current" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-16 h-16 bg-black border-4 border-[#0ff] flex items-center justify-center text-[#0ff] hover:bg-[#0ff] hover:text-black transition-none"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 fill-current" />
          ) : (
            <Play className="w-8 h-8 fill-current ml-1" />
          )}
        </button>
        
        <button 
          onClick={handleNext}
          className="text-[#f0f] hover:text-[#0ff] transition-none border-2 border-[#f0f] p-2 hover:border-[#0ff]"
        >
          <SkipForward className="w-8 h-8 fill-current" />
        </button>
      </div>
      
      {/* Track List */}
      <div className="mt-8 space-y-2">
        {TRACKS.map((track, idx) => (
          <div 
            key={track.id}
            onClick={() => {
              setCurrentTrackIndex(idx);
              setIsPlaying(true);
            }}
            className={`flex items-center justify-between p-2 cursor-pointer transition-none border-2 ${
              idx === currentTrackIndex 
                ? 'bg-[#f0f] text-black border-[#f0f]' 
                : 'bg-black text-[#0ff] border-transparent hover:border-[#0ff]'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className={`text-lg ${idx === currentTrackIndex ? 'text-black' : 'text-[#f0f]'}`}>
                [0{idx + 1}]
              </span>
              <span className={`text-xl uppercase ${idx === currentTrackIndex ? 'font-bold' : ''}`}>
                {track.title}
              </span>
            </div>
            <span className="text-lg">{track.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
