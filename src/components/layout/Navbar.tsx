import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X, Moon, Sun, Heart } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { CATEGORIES } from '@/lib/data';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems } = useCart();
  const { isDark, toggle } = useTheme();
  const { wishlist } = useWishlist();
  const location = useLocation();

  const navLinks = [
    { to: '/shop', label: 'Shop All' },
    { to: '/eid-2026', label: 'Eid Festive', highlight: true },
    { to: '/category/womens-velvet', label: 'Velvet' },
    { to: '/category/womens-pret', label: "Women" },
    { to: '/category/mens-pret', label: 'Men' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-card/80 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-1">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <Link to="/" className="text-2xl font-bold tracking-[-0.04em] text-primary">VELVURY</Link>
          </div>

          <div className="hidden lg:flex gap-8 text-sm font-medium uppercase tracking-[0.15em]">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors hover:text-primary ${link.highlight ? 'text-primary font-bold' : ''} ${location.pathname === link.to ? 'text-primary' : 'text-foreground/70'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-1 hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={toggle} className="p-1 hover:text-primary transition-colors hidden sm:block">
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <Link to="/account" className="p-1 hover:text-primary transition-colors hidden sm:block relative">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{wishlist.length}</span>
              )}
            </Link>
            <Link to="/cart" className="p-1 hover:text-primary transition-colors relative">
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{totalItems}</span>
              )}
            </Link>
            <Link to="/account" className="hidden sm:block p-1 hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-border overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-4 py-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search for products..."
                    className="w-full h-10 pl-10 pr-4 rounded-lg bg-secondary border-0 outline-none focus:ring-1 focus:ring-primary text-sm"
                    autoFocus
                  />
                </div>
                {searchQuery && (
                  <div className="mt-2 text-sm text-muted-foreground">
                    Try: "Velvet Kurta", "Eid Collection", "Khaddar"
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 bg-card lg:hidden"
          >
            <div className="pt-20 px-6 space-y-1">
              {CATEGORIES.map(cat => (
                <Link
                  key={cat.slug}
                  to={cat.slug === 'shop' ? '/shop' : `/category/${cat.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-lg font-medium border-b border-border hover:text-primary transition-colors"
                >
                  {cat.label}
                </Link>
              ))}
              <Link to="/eid-2026" onClick={() => setMenuOpen(false)} className="block py-3 text-lg font-bold text-primary border-b border-border">
                ✨ Eid Festive '26
              </Link>
              <Link to="/about" onClick={() => setMenuOpen(false)} className="block py-3 text-lg border-b border-border">About Us</Link>
              <Link to="/contact" onClick={() => setMenuOpen(false)} className="block py-3 text-lg border-b border-border">Contact</Link>
              <button onClick={() => { toggle(); setMenuOpen(false); }} className="flex items-center gap-2 py-3 text-lg">
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
