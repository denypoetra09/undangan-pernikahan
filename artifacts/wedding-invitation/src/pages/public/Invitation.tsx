import { useState, useEffect } from 'react';
import { 
  useGetWeddingConfig, 
  useListGalleryPhotos, 
  useListLoveStoryItems, 
  useListBankAccounts 
} from '@workspace/api-client-react';

import Cover from './components/Cover';
import Profiles from './components/Profiles';
import Events from './components/Events';
import Story from './components/Story';
import Gallery from './components/Gallery';
import Gift from './components/Gift';
import Guestbook from './components/Guestbook';
import { AudioPlayer } from '@/components/AudioPlayer';

export default function Invitation() {
  const { data: config, isLoading: configLoading } = useGetWeddingConfig();
  const { data: photos } = useListGalleryPhotos();
  const { data: storyItems } = useListLoveStoryItems();
  const { data: bankAccounts } = useListBankAccounts();

  const [isOpened, setIsOpened] = useState(false);

  // Prevent scrolling when cover is active
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpened]);

  if (configLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-background text-foreground font-sans">
      {!isOpened && (
        <Cover config={config} onOpen={() => setIsOpened(true)} />
      )}
      
      {/* Main Content - opacity transition after opening */}
      <main className={`transition-opacity duration-1000 ${isOpened ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
        <Profiles config={config} />
        <Events config={config} />
        <Gallery photos={photos} />
        <Story items={storyItems} />
        <Gift banks={bankAccounts} />
        <Guestbook />
        
        <footer className="py-12 text-center bg-background border-t border-primary/10">
          <p className="font-script text-4xl text-primary mb-4">
            {config?.groomName} & {config?.brideName}
          </p>
          <p className="text-muted-foreground text-sm tracking-widest uppercase">Terima Kasih</p>
        </footer>
      </main>

      <AudioPlayer src={config?.songUrl} />
    </div>
  );
}
