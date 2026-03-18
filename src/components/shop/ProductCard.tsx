import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Product } from '@/lib/data';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [added, setAdded] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="relative overflow-hidden rounded-lg bg-secondary">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            loading="lazy"
          />
          {product.tags.length > 0 && (
            <div className="absolute top-2 left-2 flex gap-1 flex-wrap">
              {product.tags.slice(0, 2).map(tag => (
                <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${tag === 'Eid Collection' ? 'bg-accent text-accent-foreground' : tag === 'New Arrival' ? 'bg-primary text-primary-foreground' : 'bg-card/90 text-card-foreground'}`}>
                  {tag}
                </span>
              ))}
            </div>
          )}
          <button onClick={handleWishlist} className="absolute top-2 right-2 p-1.5 rounded-full bg-card/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110">
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-primary text-primary' : ''}`} />
          </button>
          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all bg-card/90 backdrop-blur-sm p-2.5 rounded-full shadow-lg hover:scale-110 active:scale-95"
          >
            {added ? <Check className="w-4 h-4 text-green-600" /> : <ShoppingBag className="w-4 h-4" />}
          </button>
        </div>
        <div className="mt-3 space-y-1">
          <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{product.category.replace(/-/g, ' ')}</p>
          <h3 className="text-sm font-medium leading-tight">{product.name}</h3>
          <div className="flex items-center gap-2">
            <p className="text-sm tabular-nums font-semibold text-primary">Rs. {product.price.toLocaleString()}</p>
            {product.originalPrice && (
              <p className="text-xs tabular-nums text-muted-foreground line-through">Rs. {product.originalPrice.toLocaleString()}</p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
