import { Link } from 'react-router-dom';
import { Home, Grid3X3, Heart, User, ShoppingBag } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';

const items = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/shop', icon: Grid3X3, label: 'Shop' },
  { to: '/account', icon: Heart, label: 'Wishlist' },
  { to: '/cart', icon: ShoppingBag, label: 'Cart' },
  { to: '/account', icon: User, label: 'Account' },
];

export default function MobileNav() {
  const location = useLocation();
  const { totalItems } = useCart();

  return (
    <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-card border-t border-border h-16 flex items-center justify-around px-2 z-[60]">
      {items.map((item) => {
        const active = location.pathname === item.to;
        return (
          <Link key={item.label} to={item.to} className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className="relative">
              <item.icon className="w-5 h-5" />
              {item.label === 'Cart' && totalItems > 0 && (
                <span className="absolute -top-1 -right-2 bg-primary text-primary-foreground text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">{totalItems}</span>
              )}
            </div>
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
