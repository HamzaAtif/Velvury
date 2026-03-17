import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    bg: 'bg-[#2E4A3E]',
    accent: 'text-accent',
    title: 'Eid Festive Collection \'26',
    subtitle: 'Celebrate in style with our handcrafted festive ensembles',
    cta: 'Shop Eid Deals',
    link: '/eid-2026',
  },
  {
    bg: 'bg-[#4A3728]',
    accent: 'text-gold-400',
    title: 'Autumn/Winter Layers',
    subtitle: 'Cozy khaddar and velvet pieces for the season',
    cta: 'Explore Collection',
    link: '/category/mens-khaddar',
  },
  {
    bg: 'bg-[#8B6969]',
    accent: 'text-maroon-100',
    title: 'Everyday Pret',
    subtitle: 'Effortless style for your daily wardrobe',
    cta: 'Shop Pret',
    link: '/category/womens-pret',
  },
];

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 8, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Sec', value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-3">
      {units.map(u => (
        <div key={u.label} className="text-center">
          <div className="bg-card/20 backdrop-blur-sm rounded-lg w-14 h-14 flex items-center justify-center text-xl font-bold tabular-nums">
            {String(u.value).padStart(2, '0')}
          </div>
          <span className="text-[10px] uppercase tracking-wider opacity-70 mt-1 block">{u.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className={`${slide.bg} text-card min-h-[70vh] md:min-h-[80vh] flex items-center`}
        >
          <div className="max-w-7xl mx-auto px-4 py-20 w-full">
            <div className="max-w-xl space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={`text-xs uppercase tracking-[0.2em] font-medium ${slide.accent}`}
              >
                New Collection
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-6xl font-bold tracking-[-0.04em] text-balance leading-[1.1]"
              >
                {slide.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg opacity-80 text-pretty"
              >
                {slide.subtitle}
              </motion.p>
              {current === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                  <p className="text-xs uppercase tracking-widest mb-2 opacity-60">Eid Sale Ends In</p>
                  <CountdownTimer />
                </motion.div>
              )}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <Link
                  to={slide.link}
                  className="inline-flex items-center h-12 px-8 bg-card text-card-foreground rounded-lg font-medium text-sm hover:opacity-90 transition-all active:scale-[0.98]"
                >
                  {slide.cta}
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-card w-6' : 'bg-card/40'}`}
          />
        ))}
      </div>
      <button onClick={() => setCurrent(p => (p - 1 + slides.length) % slides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-card/20 backdrop-blur-sm text-card hover:bg-card/30 transition hidden md:block">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button onClick={() => setCurrent(p => (p + 1) % slides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-card/20 backdrop-blur-sm text-card hover:bg-card/30 transition hidden md:block">
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
