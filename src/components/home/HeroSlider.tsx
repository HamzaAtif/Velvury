import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import heroEid from '@/assets/hero/hero-eid.jpg';
import heroWinter from '@/assets/hero/hero-winter.jpg';
import heroPret from '@/assets/hero/hero-pret.jpg';

const slides = [
  {
    image: heroEid,
    title: 'Eid Festive Collection \'26',
    subtitle: 'Celebrate in style with our handcrafted festive ensembles',
    cta: 'Shop Eid Deals',
    link: '/eid-2026',
    showCountdown: true,
  },
  {
    image: heroWinter,
    title: 'Autumn/Winter Layers',
    subtitle: 'Cozy khaddar and velvet pieces for the season',
    cta: 'Explore Collection',
    link: '/category/mens-khaddar',
    showCountdown: false,
  },
  {
    image: heroPret,
    title: 'Everyday Pret',
    subtitle: 'Effortless style for your daily wardrobe',
    cta: 'Shop Pret',
    link: '/category/womens-pret',
    showCountdown: false,
  },
];

function CountdownTimer() {
  const eidDate = new Date('2026-06-17T00:00:00');
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const diff = eidDate.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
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
          <div className="bg-card/20 backdrop-blur-sm rounded-lg w-14 h-14 flex items-center justify-center text-xl font-bold tabular-nums text-card">
            {String(u.value).padStart(2, '0')}
          </div>
          <span className="text-[10px] uppercase tracking-wider text-card/70 mt-1 block">{u.label}</span>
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
          className="relative min-h-[70vh] md:min-h-[80vh] flex items-center"
        >
          <img src={slide.image} alt={slide.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 py-20 w-full">
            <div className="max-w-xl space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xs uppercase tracking-[0.2em] font-medium text-accent"
              >
                New Collection
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-6xl font-bold tracking-[-0.04em] text-balance leading-[1.1] text-card"
              >
                {slide.title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-card/80 text-pretty"
              >
                {slide.subtitle}
              </motion.p>
              {slide.showCountdown && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                  <p className="text-xs uppercase tracking-widest mb-2 text-card/60">Eid Sale Ends In</p>
                  <CountdownTimer />
                </motion.div>
              )}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                <Link
                  to={slide.link}
                  className="inline-flex items-center h-12 px-8 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:opacity-90 transition-all active:scale-[0.98]"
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
