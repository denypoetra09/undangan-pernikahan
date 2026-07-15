import { GalleryPhoto } from '@workspace/api-client-react';
import { FadeIn } from '@/components/FadeIn';
import { resolveStorageUrl } from '@/lib/utils';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery({ photos }: { photos?: GalleryPhoto[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  if (!photos || photos.length === 0) return null;

  return (
    <section className="py-24 px-6 bg-card text-card-foreground">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Galeri</h2>
            <p className="text-muted-foreground tracking-widest text-sm uppercase">Momen Bahagia</p>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-2xl" ref={emblaRef}>
              <div className="flex touch-pan-y">
                {photos.map((photo) => (
                  <div key={photo.id} className="min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-muted border border-border group">
                      <img 
                        src={resolveStorageUrl(photo.objectPath)} 
                        alt={photo.caption || "Gallery photo"} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      {photo.caption && (
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                          <p className="text-white text-sm font-medium">{photo.caption}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={scrollPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-background/80 backdrop-blur border border-primary/20 text-primary rounded-full shadow-lg hover:bg-background transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button 
              onClick={scrollNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-background/80 backdrop-blur border border-primary/20 text-primary rounded-full shadow-lg hover:bg-background transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
