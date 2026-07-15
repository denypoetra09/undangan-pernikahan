import { useState, useEffect } from 'react';
import { parse, isAfter } from 'date-fns';

export function Countdown({ dateStr, timeStr }: { dateStr: string | null, timeStr: string | null }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isOver, setIsOver] = useState(false);

  useEffect(() => {
    if (!dateStr) return;
    
    // Attempt to parse the date. If timeStr is available, maybe extract start time, but for simplicity let's just use dateStr.
    // Date format is YYYY-MM-DD.
    const targetDate = new Date(`${dateStr}T00:00:00`);
    if (isNaN(targetDate.getTime())) return;

    const interval = setInterval(() => {
      const now = new Date();
      if (isAfter(now, targetDate)) {
        setIsOver(true);
        clearInterval(interval);
        return;
      }
      
      const diff = targetDate.getTime() - now.getTime();
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [dateStr]);

  if (!dateStr || isOver) return null;

  return (
    <div className="flex gap-4 justify-center mt-6">
      {[
        { label: 'Hari', value: timeLeft.days },
        { label: 'Jam', value: timeLeft.hours },
        { label: 'Menit', value: timeLeft.minutes },
        { label: 'Detik', value: timeLeft.seconds },
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-primary/10 rounded-full border border-primary/20 text-primary text-xl sm:text-2xl font-serif">
            {item.value.toString().padStart(2, '0')}
          </div>
          <span className="text-xs tracking-widest uppercase mt-2 text-muted-foreground">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
