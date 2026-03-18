import { Link } from 'react-router-dom';
import { Minus, Plus, X, ShoppingBag, ChevronRight } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { useCart } from '@/contexts/CartContext';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, subtotal, totalItems } = useCart();

  const shipping = subtotal >= 3000 ? 0 : 250;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">Your bag is empty</h1>
          <p className="text-muted-foreground mb-6">Let's find your next favorite piece.</p>
          <Link to="/shop" className="inline-flex h-11 px-8 items-center bg-primary text-primary-foreground rounded-lg font-medium text-sm">Continue Shopping</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold tracking-[-0.03em] mb-8">Shopping Bag ({totalItems})</h1>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {items.map(item => (
              <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4 p-4 bg-card rounded-lg shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.05)]">
                <img src={item.product.image} alt={item.product.name} className="w-20 h-24 rounded-md flex-shrink-0 object-cover bg-secondary" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-medium truncate">{item.product.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Size: {item.selectedSize} · Color: <span className="inline-block w-3 h-3 rounded-full align-middle border border-border" style={{ backgroundColor: item.selectedColor }} />
                      </p>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)} className="p-1 hover:text-destructive transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)} className="w-8 h-8 rounded border border-border flex items-center justify-center hover:bg-secondary text-xs"><Minus className="w-3 h-3" /></button>
                      <span className="w-6 text-center text-sm tabular-nums">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)} className="w-8 h-8 rounded border border-border flex items-center justify-center hover:bg-secondary text-xs"><Plus className="w-3 h-3" /></button>
                    </div>
                    <p className="text-sm font-semibold tabular-nums">Rs. {(item.product.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-card rounded-lg p-6 shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_2px_4px_rgba(0,0,0,0.05)] h-fit sticky top-20">
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="tabular-nums">Rs. {subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="tabular-nums">{shipping === 0 ? 'Free' : `Rs. ${shipping}`}</span></div>
              {shipping > 0 && <p className="text-[11px] text-muted-foreground">Free shipping on orders above Rs. 3,000</p>}
              <div className="border-t border-border pt-2 flex justify-between font-semibold"><span>Total</span><span className="tabular-nums">Rs. {total.toLocaleString()}</span></div>
            </div>
            <Link to="/checkout" className="block w-full h-11 bg-primary text-primary-foreground rounded-lg font-medium text-sm mt-6 flex items-center justify-center gap-2 hover:opacity-90 transition active:scale-[0.98]">
              Checkout <ChevronRight className="w-4 h-4" />
            </Link>
            <Link to="/shop" className="block text-center text-sm text-muted-foreground hover:text-foreground mt-3 transition-colors">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
