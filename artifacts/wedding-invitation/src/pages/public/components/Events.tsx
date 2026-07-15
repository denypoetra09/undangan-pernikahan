import { WeddingConfig } from '@workspace/api-client-react';
import { FadeIn } from '@/components/FadeIn';
import { Countdown } from '@/components/Countdown';
import { MapPin, Calendar, Clock } from 'lucide-react';

export default function Events({ config }: { config?: WeddingConfig }) {
  if (!config) return null;

  // Use akadDate for countdown, fallback to resepsi
  const countdownDate = config.akadDate || config.resepsiDate;

  return (
    <section className="py-24 px-6 bg-card text-card-foreground">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Rangkaian Acara</h2>
            <p className="text-muted-foreground tracking-widest text-sm uppercase">Pernikahan Suci</p>
          </div>
        </FadeIn>

        {countdownDate && (
          <FadeIn delay={200}>
            <div className="mb-20">
              <Countdown dateStr={countdownDate} timeStr={config.akadTime || config.resepsiTime} />
            </div>
          </FadeIn>
        )}

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {config.akadDate && (
            <FadeIn direction="right" delay={300}>
              <div className="bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 relative overflow-hidden group hover:border-primary/50 transition-colors shadow-lg">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
                
                <h3 className="font-serif text-3xl text-foreground mb-8">Akad Nikah</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 text-primary rounded-full shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Tanggal</p>
                      <p className="text-muted-foreground">
                        {new Date(config.akadDate).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  
                  {config.akadTime && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 text-primary rounded-full shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">Waktu</p>
                        <p className="text-muted-foreground">{config.akadTime}</p>
                      </div>
                    </div>
                  )}

                  {(config.akadLocationName || config.akadLocationAddress) && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 text-primary rounded-full shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{config.akadLocationName || 'Lokasi'}</p>
                        <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{config.akadLocationAddress}</p>
                      </div>
                    </div>
                  )}
                </div>

                {config.akadMapsUrl && (
                  <div className="mt-8 pt-6 border-t border-border">
                    <a 
                      href={config.akadMapsUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary py-3 px-6 rounded-full transition-colors font-medium"
                    >
                      <MapPin className="w-4 h-4" />
                      Lihat Peta (Google Maps)
                    </a>
                  </div>
                )}
              </div>
            </FadeIn>
          )}

          {config.resepsiDate && (
            <FadeIn direction="left" delay={500}>
              <div className="bg-background border border-primary/20 rounded-[2rem] p-8 md:p-10 relative overflow-hidden group hover:border-primary/50 transition-colors shadow-lg">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
                
                <h3 className="font-serif text-3xl text-foreground mb-8">Resepsi</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 text-primary rounded-full shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Tanggal</p>
                      <p className="text-muted-foreground">
                        {new Date(config.resepsiDate).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  
                  {config.resepsiTime && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 text-primary rounded-full shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">Waktu</p>
                        <p className="text-muted-foreground">{config.resepsiTime}</p>
                      </div>
                    </div>
                  )}

                  {(config.resepsiLocationName || config.resepsiLocationAddress) && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 text-primary rounded-full shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{config.resepsiLocationName || 'Lokasi'}</p>
                        <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{config.resepsiLocationAddress}</p>
                      </div>
                    </div>
                  )}
                </div>

                {config.resepsiMapsUrl && (
                  <div className="mt-8 pt-6 border-t border-border">
                    <a 
                      href={config.resepsiMapsUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground py-3 px-6 rounded-full transition-colors font-medium shadow-md hover:shadow-lg"
                    >
                      <MapPin className="w-4 h-4" />
                      Lihat Peta (Google Maps)
                    </a>
                  </div>
                )}
              </div>
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}
