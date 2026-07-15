import { useState } from 'react';
import { resolveStorageUrl } from '@/lib/utils';
import { WeddingConfig } from '@workspace/api-client-react';

export default function Cover({ config, onOpen }: { config?: WeddingConfig; onOpen: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  
  // Extract guest name from URL search params
  const searchParams = new URLSearchParams(window.location.search);
  const guestName = searchParams.get('to');

  const handleOpen = () => {
    setIsOpen(true);
    // Dispatch event to start audio
    window.dispatchEvent(new Event('start-audio'));
    setTimeout(() => {
      onOpen();
    }, 1000); // Wait for transition
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-transform duration-1000 ease-in-out origin-top ${isOpen ? '-translate-y-full' : 'translate-y-0'}`}
      style={{
        backgroundImage: config?.coverPhotoUrl ? `linear-gradient(to bottom, rgba(30,30,30,0.4), rgba(30,30,30,0.8)), url(${resolveStorageUrl(config.coverPhotoUrl)})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px]" />
      
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-md w-full animate-fade-in">
        <p className="text-primary tracking-[0.2em] text-sm uppercase mb-6 drop-shadow-md">
          The Wedding Of
        </p>
        
        <h1 className="font-script text-6xl md:text-8xl text-foreground dark:text-white drop-shadow-lg mb-4">
          {config?.groomName || 'Putra'} & {config?.brideName || 'Putri'}
        </h1>
        
        <div className="w-px h-16 bg-primary/50 my-6" />
        
        <div className="bg-background/80 backdrop-blur-sm border border-primary/20 px-8 py-6 rounded-2xl w-full">
          <p className="text-muted-foreground text-sm mb-2">Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p className="font-serif text-xl text-foreground font-bold mb-6">
            {guestName || 'Tamu Undangan'}
          </p>
          <button 
            onClick={handleOpen}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 px-6 rounded-full transition-all hover:scale-105 active:scale-95 tracking-wide shadow-xl flex items-center justify-center gap-2"
          >
            Buka Undangan
          </button>
        </div>
      </div>
    </div>
  );
}
