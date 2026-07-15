import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { resolveStorageUrl } from '@/lib/utils';

export function AudioPlayer({ src }: { src?: string | null }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (src) {
      audioRef.current = new Audio(resolveStorageUrl(src));
      audioRef.current.loop = true;
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [src]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(console.error);
    }
    setIsPlaying(!isPlaying);
  };

  // Allow external control via custom event or exposing a method?
  // Let's listen to a custom event to start playing automatically when "Buka Undangan" is clicked.
  useEffect(() => {
    const handleStartAudio = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current.play().catch(console.error);
        setIsPlaying(true);
      }
    };
    window.addEventListener('start-audio', handleStartAudio);
    return () => window.removeEventListener('start-audio', handleStartAudio);
  }, [isPlaying]);

  if (!src) return null;

  return (
    <button
      onClick={togglePlay}
      className="fixed bottom-6 right-6 z-50 p-3 bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-full shadow-lg border border-primary/20 text-primary hover:scale-110 transition-transform"
      aria-label={isPlaying ? "Mute music" : "Play music"}
    >
      {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
    </button>
  );
}
