import { WeddingConfig } from '@workspace/api-client-react';
import { FadeIn } from '@/components/FadeIn';

export default function Profiles({ config }: { config?: WeddingConfig }) {
  if (!config) return null;

  return (
    <section className="py-24 px-6 relative overflow-hidden bg-background">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {config.openingQuote && (
          <FadeIn>
            <div className="mb-24">
              <p className="font-serif italic text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                "{config.openingQuote}"
              </p>
            </div>
          </FadeIn>
        )}

        <FadeIn delay={200}>
          <div className="mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Mempelai</h2>
            <p className="text-muted-foreground tracking-widest text-sm uppercase">Dengan Memohon Rahmat Tuhan</p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-16 md:gap-8 items-center">
          <FadeIn direction="right" delay={400}>
            <div className="flex flex-col items-center">
              <div className="w-48 h-64 rounded-full border-4 border-primary/20 bg-muted mb-6 overflow-hidden flex items-center justify-center p-2 relative shadow-2xl">
                 <div className="absolute inset-0 border border-primary/40 rounded-full m-2"></div>
                 <div className="w-full h-full bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-script text-6xl">
                    {config.groomName?.[0] || 'P'}
                 </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{config.groomFullName || config.groomName}</h3>
              <p className="text-muted-foreground text-sm uppercase tracking-wider mb-2">Mempelai Pria</p>
              <p className="text-muted-foreground text-sm">{config.groomParents}</p>
            </div>
          </FadeIn>

          <FadeIn delay={600}>
            <div className="hidden md:flex flex-col items-center justify-center">
              <span className="font-script text-7xl text-primary">&</span>
            </div>
            <div className="md:hidden flex justify-center my-4">
              <span className="font-script text-6xl text-primary">&</span>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={400}>
            <div className="flex flex-col items-center">
              <div className="w-48 h-64 rounded-full border-4 border-primary/20 bg-muted mb-6 overflow-hidden flex items-center justify-center p-2 relative shadow-2xl">
                 <div className="absolute inset-0 border border-primary/40 rounded-full m-2"></div>
                 <div className="w-full h-full bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-script text-6xl">
                    {config.brideName?.[0] || 'P'}
                 </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{config.brideFullName || config.brideName}</h3>
              <p className="text-muted-foreground text-sm uppercase tracking-wider mb-2">Mempelai Wanita</p>
              <p className="text-muted-foreground text-sm">{config.brideParents}</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
