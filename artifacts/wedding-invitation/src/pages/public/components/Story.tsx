import { LoveStoryItem } from '@workspace/api-client-react';
import { FadeIn } from '@/components/FadeIn';

export default function Story({ items }: { items?: LoveStoryItem[] }) {
  if (!items || items.length === 0) return null;

  return (
    <section className="py-24 px-6 bg-background relative">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Kisah Cinta</h2>
            <p className="text-muted-foreground tracking-widest text-sm uppercase">Perjalanan Kami</p>
          </div>
        </FadeIn>

        <div className="relative border-l border-primary/30 ml-4 md:ml-1/2 md:-translate-x-px space-y-12">
          {items.map((item, index) => (
            <FadeIn key={item.id} direction={index % 2 === 0 ? 'right' : 'left'} delay={index * 150}>
              <div className={`relative pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right md:w-1/2 md:mr-auto' : 'md:pl-12 md:w-1/2 md:ml-auto'}`}>
                {/* Timeline Dot */}
                <div className="absolute left-[-5px] md:left-auto top-1.5 w-3 h-3 rounded-full bg-primary ring-4 ring-background shadow-sm"
                     style={index % 2 === 0 ? { right: '-6px' } : { left: '-6px' }} 
                />
                
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full mb-3 tracking-wider">
                    {item.storyDate}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
