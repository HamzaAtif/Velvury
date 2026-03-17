import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import ProductCard from '@/components/shop/ProductCard';
import { PRODUCTS } from '@/lib/data';
import { useState, useEffect } from 'react';

function CountdownBanner() {
  const [t, setT] = useState({ d: 12, h: 8, m: 45, s: 30 });
  useEffect(() => {
    const i = setInterval(() => setT(p => {
      let { d, h, m, s } = p;
      s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) { h = 23; d--; }
      if (d < 0) return { d: 0, h: 0, m: 0, s: 0 };
      return { d, h, m, s };
    }), 1000);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="flex gap-4 justify-center">
      {[{ l: 'Days', v: t.d }, { l: 'Hours', v: t.h }, { l: 'Min', v: t.m }, { l: 'Sec', v: t.s }].map(u => (
        <div key={u.l} className="text-center">
          <div className="bg-card/20 backdrop-blur rounded-lg w-16 h-16 flex items-center justify-center text-2xl font-bold tabular-nums">{String(u.v).padStart(2, '0')}</div>
          <span className="text-[10px] uppercase tracking-wider opacity-70 mt-1 block">{u.l}</span>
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
      <div className="bg-[#2E4A3E] text-card py-20 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-accent mb-3">Eid Mubarak</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.04em] mb-4 text-balance">Eid Festive Collection '26</h1>
        <p className="text-card/70 max-w-lg mx-auto mb-8">Celebrate in style with our handcrafted festive ensembles — timeless silhouettes for the modern celebration.</p>
        <CountdownBanner />
        <p className="text-xs uppercase tracking-widest text-card/50 mt-4">Sale ends soon</p>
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
