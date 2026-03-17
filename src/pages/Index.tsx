import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSlider from '@/components/home/HeroSlider';
import ProductCard from '@/components/shop/ProductCard';
import Layout from '@/components/layout/Layout';
import { PRODUCTS } from '@/lib/data';

const categories = [
  { label: "Women's Pret", slug: 'womens-pret', color: 'bg-[#BC8F8F]' },
  { label: "Women's Velvet", slug: 'womens-velvet', color: 'bg-[#4A0E2E]' },
  { label: "Men's Pret", slug: 'mens-pret', color: 'bg-[#36454F]' },
  { label: "Men's Khaddar", slug: 'mens-khaddar', color: 'bg-[#556B2F]' },
  { label: 'Unstitched', slug: 'womens-unstitched', color: 'bg-[#FFDAB9]' },
  { label: 'Eid Festive', slug: 'eid-specials', color: 'bg-[#2E4A3E]' },
];

export default function Index() {
  const featured = PRODUCTS.filter(p => p.tags.includes('Bestseller') || p.tags.includes('New Arrival')).slice(0, 8);
  const eidProducts = PRODUCTS.filter(p => p.category === 'eid-specials').slice(0, 4);

  return (
    <Layout>
      <HeroSlider />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold tracking-[-0.03em] mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div key={cat.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Link to={cat.slug === 'eid-specials' ? '/eid-2026' : `/category/${cat.slug}`} className="group block">
                <div className={`${cat.color} aspect-square rounded-lg transition-transform duration-300 group-hover:scale-[1.02]`} />
                <p className="mt-2 text-sm font-medium text-center">{cat.label}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-[-0.03em]">Featured Pieces</h2>
          <Link to="/shop" className="text-sm font-medium text-primary hover:underline">View All →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      {/* Eid Banner */}
      <section className="bg-[#2E4A3E] text-card py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-2">Limited Time</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] mb-3">Eid Festive Collection</h2>
            <p className="text-card/70 max-w-md mx-auto">Handcrafted ensembles for your most memorable celebrations</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {eidProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
          <div className="text-center mt-8">
            <Link to="/eid-2026" className="inline-flex items-center h-11 px-8 bg-accent text-accent-foreground rounded-lg font-medium text-sm hover:opacity-90 transition active:scale-[0.98]">
              Explore Eid Festive '26
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: '🚚', title: 'Free Delivery', desc: 'On orders above Rs. 3,000' },
            { icon: '↩️', title: '7-Day Returns', desc: 'Easy exchange & return' },
            { icon: '💳', title: 'COD Available', desc: 'Cash on delivery nationwide' },
            { icon: '✨', title: 'Premium Quality', desc: 'Handcrafted with care' },
          ].map(item => (
            <div key={item.title} className="space-y-2">
              <div className="text-2xl">{item.icon}</div>
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
