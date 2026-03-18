import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import ProductCard from '@/components/shop/ProductCard';
import { PRODUCTS } from '@/lib/data';
import { useState, useEffect } from 'react';
import heroEid from '@/assets/hero/hero-eid.jpg';

function CountdownBanner() {
  const eidDate = new Date('2026-06-17T00:00:00');
  const [t, setT] = useState(getTime());

  function getTime() {
    const diff = eidDate.getTime() - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / (1000 * 60 * 60 * 24)),
      h: Math.floor((diff / (1000 * 60 * 60)) % 24),
      m: Math.floor((diff / (1000 * 60)) % 60),
      s: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const i = setInterval(() => setT(getTime()), 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="flex gap-4 justify-center">
      {[{ l: 'Days', v: t.d }, { l: 'Hours', v: t.h }, { l: 'Min', v: t.m }, { l: 'Sec', v: t.s }].map(u => (
        <div key={u.l} className="text-center">
          <div className="bg-card/20 backdrop-blur rounded-lg w-16 h-16 flex items-center justify-center text-2xl font-bold tabular-nums text-card">{String(u.v).padStart(2, '0')}</div>
          <span className="text-[10px] uppercase tracking-wider text-card/70 mt-1 block">{u.l}</span>
        </div>
      ))}
    </div>
  );
}

export default function EidSpecials() {
  const eidProducts = PRODUCTS.filter(p => p.category === 'eid-specials');
  const festiveProducts = PRODUCTS.filter(p => p.tags.some(t => t.includes('Festive') || t.includes('Premium'))).filter(p => p.category !== 'eid-specials').slice(0, 4);

  return (
    <Layout>
      {/* Hero Banner */}
      <div className="relative py-20 text-center text-card">
        <img src={heroEid} alt="Eid Festive Collection" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-[0.25em] text-accent mb-3">Eid Mubarak</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.04em] mb-4 text-balance">Eid Festive Collection '26</h1>
          <p className="text-card/70 max-w-lg mx-auto mb-8">Celebrate in style with our handcrafted festive ensembles — timeless silhouettes for the modern celebration.</p>
          <CountdownBanner />
          <p className="text-xs uppercase tracking-widest text-card/50 mt-4">Sale ends soon</p>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold tracking-[-0.03em] mb-8">Eid Festive Pieces</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {eidProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>

      {/* More festive */}
      {festiveProducts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 pb-16">
          <h2 className="text-2xl font-bold tracking-[-0.03em] mb-8">More Festive Picks</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {festiveProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      )}

      <div className="text-center pb-16">
        <Link to="/shop" className="inline-flex h-11 px-8 items-center border border-border rounded-lg text-sm font-medium hover:bg-secondary transition">
          View All Products
        </Link>
      </div>
    </Layout>
  );
}
