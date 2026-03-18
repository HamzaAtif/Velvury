import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, MessageCircle } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { useCart } from '@/contexts/CartContext';
import { PAKISTAN_PROVINCES, PAKISTAN_CITIES, WHATSAPP_NUMBER } from '@/lib/data';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [province, setProvince] = useState('');
  const [city, setCity] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(`VLV-${Date.now().toString().slice(-6)}`);

  const shipping = subtotal >= 3000 ? 0 : 250;
  const total = subtotal + shipping;

  if (items.length === 0 && !orderPlaced) {
    return <Layout><div className="max-w-7xl mx-auto px-4 py-20 text-center"><p className="text-muted-foreground">Your cart is empty.</p><Link to="/shop" className="text-primary hover:underline mt-4 inline-block">Continue Shopping</Link></div></Layout>;
  }

  if (orderPlaced) {
    return (
      <Layout>
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Checkout Complete!</h1>
          <p className="text-muted-foreground mb-1">Order #{orderId}</p>
          <p className="text-sm text-muted-foreground mb-6">Details sent to our WhatsApp — our team will confirm your order within 30 minutes via COD. Thank you for shopping with Velvury! 🎉</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/account" className="inline-flex h-11 px-8 items-center justify-center border border-border rounded-lg font-medium text-sm hover:bg-secondary transition">Track Order</Link>
            <Link to="/shop" className="inline-flex h-11 px-8 items-center justify-center bg-primary text-primary-foreground rounded-lg font-medium text-sm">Continue Shopping</Link>
          </div>
        </div>
      </Layout>
    );
  }

  const steps = [
    { num: 1, label: 'Shipping' },
    { num: 2, label: 'Payment' },
    { num: 3, label: 'Review' },
  ];

  const buildWhatsAppMessage = () => {
    const itemsList = items.map(item =>
      `• ${item.product.name} (Size: ${item.selectedSize}) x${item.quantity} — Rs. ${(item.product.price * item.quantity).toLocaleString()}`
    ).join('\n');

    const payLabel = paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod;

    const message = `🛍️ *New Order from Velvury*\n` +
      `Order ID: ${orderId}\n\n` +
      `👤 *Customer:*\n${name}\n📞 ${phone}\n📍 ${address}, ${city}, ${province}\n\n` +
      `📦 *Items:*\n${itemsList}\n\n` +
      `🚚 Shipping: ${shipping === 0 ? 'Free' : `Rs. ${shipping}`}\n` +
      `💰 *Total: Rs. ${total.toLocaleString()}*\n` +
      `💳 Payment: ${payLabel}\n\n` +
      `---\n` +
      `🛒 آرڈر کی تفصیلات:\nنام: ${name}\nفون: ${phone}\nکل رقم: Rs. ${total.toLocaleString()}\nادائیگی: ${payLabel}`;

    return encodeURIComponent(message);
  };

  const handleWhatsAppCheckout = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage()}`;
    window.open(url, '_blank');
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Stepper */}
        <div className="flex items-center justify-between mb-10 relative">
          <div className="absolute top-4 left-0 right-0 h-[1px] bg-border" />
          {steps.map(s => (
            <div key={s.num} className="relative z-10 flex flex-col items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= s.num ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                {step > s.num ? <Check className="w-4 h-4" /> : s.num}
              </div>
              <span className="text-[11px] font-medium text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-xl font-bold">Shipping Address</h2>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" className="w-full h-12 px-4 rounded-lg border border-border bg-card focus:ring-1 focus:ring-primary outline-none text-sm" />
            <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone (e.g., 0324-2524303)" className="w-full h-12 px-4 rounded-lg border border-border bg-card focus:ring-1 focus:ring-primary outline-none text-sm" />
            <select value={province} onChange={e => { setProvince(e.target.value); setCity(''); }} className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm outline-none">
              <option value="">Select Province</option>
              {PAKISTAN_PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            {province && (
              <select value={city} onChange={e => setCity(e.target.value)} className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm outline-none">
                <option value="">Select City</option>
                {(PAKISTAN_CITIES[province] || []).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            )}
            <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Full Address" rows={3} className="w-full px-4 py-3 rounded-lg border border-border bg-card focus:ring-1 focus:ring-primary outline-none text-sm resize-none" />
            <button onClick={() => setStep(2)} disabled={!name || !phone || !province || !city || !address} className="w-full h-12 bg-primary text-primary-foreground rounded-lg font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.98]">
              Continue to Payment
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-xl font-bold">Payment Method</h2>
            {[
              { id: 'cod', label: 'Cash on Delivery (COD)', desc: 'Pay when you receive', active: true },
              { id: 'jazzcash', label: 'JazzCash', desc: 'Mobile wallet', active: false },
              { id: 'easypaisa', label: 'EasyPaisa', desc: 'Mobile wallet', active: false },
              { id: 'card', label: 'Credit/Debit Card', desc: 'Visa, Mastercard', active: false },
            ].map(method => (
              <button
                key={method.id}
                onClick={() => method.active && setPaymentMethod(method.id)}
                className={`w-full p-4 rounded-lg border text-left flex justify-between items-center transition-colors ${paymentMethod === method.id ? 'border-primary bg-primary/5' : 'border-border'} ${!method.active ? 'opacity-40 cursor-not-allowed' : ''}`}
              >
                <div>
                  <p className="text-sm font-medium">{method.label}</p>
                  <p className="text-xs text-muted-foreground">{method.desc}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 ${paymentMethod === method.id ? 'border-primary bg-primary' : 'border-border'}`}>
                  {paymentMethod === method.id && <Check className="w-full h-full text-primary-foreground p-0.5" />}
                </div>
              </button>
            ))}
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 h-12 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition">Back</button>
              <button onClick={() => setStep(3)} className="flex-1 h-12 bg-primary text-primary-foreground rounded-lg font-medium text-sm transition-all active:scale-[0.98]">Review Order</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-xl font-bold">Order Review</h2>
            <div className="bg-card rounded-lg p-4 shadow-[0_0_0_1px_rgba(0,0,0,0.05)] space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Shipping To</h3>
              <p className="text-sm">{name} · {phone}</p>
              <p className="text-sm text-muted-foreground">{address}, {city}, {province}</p>
            </div>
            <div className="bg-card rounded-lg p-4 shadow-[0_0_0_1px_rgba(0,0,0,0.05)] space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Items ({items.length})</h3>
              {items.map(item => (
                <div key={`${item.product.id}-${item.selectedSize}`} className="flex items-center gap-3">
                  <img src={item.product.image} alt={item.product.name} className="w-12 h-14 rounded object-cover bg-secondary" />
                  <div className="flex-1 flex justify-between text-sm">
                    <span>{item.product.name} × {item.quantity} ({item.selectedSize})</span>
                    <span className="tabular-nums font-medium">Rs. {(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                </div>
              ))}
              <div className="border-t border-border pt-2 flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span>{shipping === 0 ? 'Free' : `Rs. ${shipping}`}</span>
              </div>
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span className="tabular-nums">Rs. {total.toLocaleString()}</span>
              </div>
            </div>
            <div className="bg-card rounded-lg p-4 shadow-[0_0_0_1px_rgba(0,0,0,0.05)]">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Payment</h3>
              <p className="text-sm font-medium capitalize">{paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="flex-1 h-12 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition">Back</button>
              <button
                onClick={handleWhatsAppCheckout}
                className="flex-1 h-14 bg-[#25D366] text-white rounded-lg font-bold text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                <MessageCircle className="w-5 h-5" />
                Proceed to WhatsApp Confirmation
              </button>
            </div>
            <p className="text-xs text-center text-muted-foreground">Your order details will be sent to our WhatsApp. Our team will confirm within 30 minutes.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
