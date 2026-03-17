import { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Package, Heart, MapPin, LogOut } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import ProductCard from '@/components/shop/ProductCard';
import { useAuth } from '@/contexts/AuthContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { PRODUCTS } from '@/lib/data';

export default function AccountPage() {
  const { user, isLoggedIn, login, register, logout, orders } = useAuth();
  const { wishlist } = useWishlist();
  const [tab, setTab] = useState('orders');
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const wishlistedProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  if (!isLoggedIn) {
    return (
      <Layout>
        <div className="max-w-sm mx-auto px-4 py-16">
          <h1 className="text-2xl font-bold text-center mb-8">{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
          <div className="space-y-4">
            {!isLogin && (
              <>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm outline-none focus:ring-1 focus:ring-primary" />
                <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone (+92...)" className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm outline-none focus:ring-1 focus:ring-primary" />
              </>
            )}
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm outline-none focus:ring-1 focus:ring-primary" />
            <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm outline-none focus:ring-1 focus:ring-primary" />
            <button
              onClick={() => isLogin ? login(email, password) : register(name, email, phone, password)}
              className="w-full h-12 bg-primary text-primary-foreground rounded-lg font-medium text-sm transition-all active:scale-[0.98]"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
            <p className="text-center text-sm text-muted-foreground">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
              <button onClick={() => setIsLogin(!isLogin)} className="text-primary hover:underline font-medium">{isLogin ? 'Register' : 'Sign In'}</button>
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  const tabs = [
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Welcome, {user?.name?.split(' ')[0]}</h1>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>
          <button onClick={logout} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto mb-8 border-b border-border">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 pb-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${tab === t.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'orders' && (
          <div className="space-y-3">
            {orders.length === 0 ? (
              <p className="text-center py-10 text-muted-foreground">No orders yet. <Link to="/shop" className="text-primary hover:underline">Start shopping</Link></p>
            ) : (
              orders.map(order => (
                <div key={order.id} className="p-4 bg-card rounded-lg shadow-[0_0_0_1px_rgba(0,0,0,0.05)] flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{order.id}</p>
                    <p className="text-xs text-muted-foreground">{order.date} · {order.items} item(s)</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold tabular-nums">Rs. {order.total.toLocaleString()}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-accent/20 text-accent-foreground'}`}>{order.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'wishlist' && (
          wishlistedProducts.length === 0 ? (
            <p className="text-center py-10 text-muted-foreground">Your wishlist is empty. <Link to="/shop" className="text-primary hover:underline">Browse products</Link></p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {wishlistedProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          )
        )}

        {tab === 'profile' && (
          <div className="max-w-sm space-y-4">
            <div><label className="text-xs font-medium text-muted-foreground">Name</label><input defaultValue={user?.name} className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm mt-1" /></div>
            <div><label className="text-xs font-medium text-muted-foreground">Email</label><input defaultValue={user?.email} className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm mt-1" /></div>
            <div><label className="text-xs font-medium text-muted-foreground">Phone</label><input defaultValue={user?.phone} className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm mt-1" /></div>
            <button className="h-11 px-6 bg-primary text-primary-foreground rounded-lg text-sm font-medium">Save Changes</button>
          </div>
        )}

        {tab === 'addresses' && (
          <div className="text-center py-10">
            <MapPin className="w-8 h-8 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground mb-4">No saved addresses yet.</p>
            <button className="h-11 px-6 border border-border rounded-lg text-sm font-medium hover:bg-secondary transition">Add New Address</button>
          </div>
        )}
      </div>
    </Layout>
  );
}
