import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Minus, Plus, ShoppingBag, Check, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import ProductCard from '@/components/shop/ProductCard';
import { PRODUCTS, SIZE_CHART } from '@/lib/data';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!product) return <Layout><div className="max-w-7xl mx-auto px-4 py-20 text-center"><h1 className="text-2xl font-bold">Product not found</h1><Link to="/shop" className="text-primary mt-4 inline-block hover:underline">Back to Shop</Link></div></Layout>;

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wishlisted = isWishlisted(product.id);

  const handleAdd = () => {
    const size = selectedSize || product.sizes[0];
    addToCart(product, size, product.colors[selectedColor], quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  // Simulate multiple images with color variations
  const imageVariants = product.colors.map((c) => `bg-[${c}]`);

  const tabs = [
    { id: 'description', label: 'Details' },
    { id: 'fabric', label: 'Fabric & Care' },
    { id: 'size', label: 'Size Chart' },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/shop" className="hover:text-foreground">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Images */}
          <div className="space-y-3">
            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 1 }}
              className={`aspect-[3/4] ${product.imageColor} rounded-lg cursor-crosshair relative overflow-hidden group`}
              style={{ opacity: 1 - selectedImageIndex * 0.15 }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5" />
            </motion.div>
            <div className="flex gap-2">
              {product.colors.map((color, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImageIndex(i)}
                  className={`w-16 h-20 rounded-md border-2 transition-colors ${selectedImageIndex === i ? 'border-primary' : 'border-transparent'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-1">{product.category.replace(/-/g, ' ')}</p>
              <h1 className="text-2xl md:text-3xl font-bold tracking-[-0.03em]">{product.name}</h1>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xl font-bold tabular-nums text-primary">Rs. {product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through tabular-nums">Rs. {product.originalPrice.toLocaleString()}</span>
                )}
                {product.originalPrice && (
                  <span className="text-xs px-2 py-0.5 bg-primary text-primary-foreground rounded-full font-medium">
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>

            {/* Colors */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Color</p>
              <div className="flex gap-2">
                {product.colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => { setSelectedColor(i); setSelectedImageIndex(i); }}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === i ? 'border-primary scale-110' : 'border-border'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[44px] h-11 px-4 rounded-lg text-sm font-medium border transition-colors ${selectedSize === size ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-foreground/30'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Quantity</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-secondary">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-medium tabular-nums">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:bg-secondary">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                className={`flex-1 h-12 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${added ? 'bg-green-600 text-card' : 'bg-primary text-primary-foreground'}`}
              >
                {added ? <><Check className="w-4 h-4" /> Added to Bag</> : <><ShoppingBag className="w-4 h-4" /> Add to Bag — Rs. {(product.price * quantity).toLocaleString()}</>}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`w-12 h-12 rounded-lg border flex items-center justify-center transition-colors ${wishlisted ? 'border-primary bg-maroon-50' : 'border-border hover:bg-secondary'}`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-primary text-primary' : ''}`} />
              </button>
            </div>

            {/* Tabs */}
            <div className="border-t border-border pt-6">
              <div className="flex gap-6 border-b border-border">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="pt-4 text-sm text-muted-foreground leading-relaxed">
                {activeTab === 'description' && <p>{product.description}</p>}
                {activeTab === 'fabric' && (
                  <div className="space-y-2">
                    <p><strong className="text-foreground">Fabric:</strong> {product.fabric}</p>
                    <p><strong className="text-foreground">Care:</strong> {product.care}</p>
                  </div>
                )}
                {activeTab === 'size' && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 font-semibold text-foreground">Size</th>
                          <th className="text-left py-2 font-semibold text-foreground">Chest</th>
                          <th className="text-left py-2 font-semibold text-foreground">Waist</th>
                          <th className="text-left py-2 font-semibold text-foreground">Hip</th>
                          <th className="text-left py-2 font-semibold text-foreground">Length</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(SIZE_CHART).map(([size, measurements]) => (
                          <tr key={size} className="border-b border-border/50">
                            <td className="py-2 font-medium text-foreground">{size}</td>
                            <td className="py-2">{measurements.chest}</td>
                            <td className="py-2">{measurements.waist}</td>
                            <td className="py-2">{measurements.hip}</td>
                            <td className="py-2">{measurements.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16 mb-8">
            <h2 className="text-xl font-bold tracking-[-0.03em] mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
