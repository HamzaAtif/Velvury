import { Link } from 'react-router-dom';
import { CATEGORIES, WHATSAPP_NUMBER } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background pb-24 lg:pb-8">
      <div className="max-w-7xl mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-lg font-bold tracking-[-0.03em] mb-4">VELVURY</h3>
            <p className="text-sm text-background/60 leading-relaxed">Timeless fashion for every celebration — affordable premium wear for men & women across Pakistan.</p>
            <div className="flex gap-3 mt-4">
              {['Instagram', 'Facebook', 'TikTok'].map(s => (
                <a key={s} href="#" className="text-xs text-background/40 hover:text-background transition-colors">{s}</a>
              ))}
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-xs text-background/40 hover:text-background transition-colors">WhatsApp</a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4 text-background/40">Shop</h4>
            <ul className="space-y-2">
              {CATEGORIES.map(c => (
                <li key={c.slug}>
                  <Link to={c.slug === 'shop' ? '/shop' : `/category/${c.slug}`} className="text-sm text-background/60 hover:text-background transition-colors">{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4 text-background/40">Help</h4>
            <ul className="space-y-2">
              {[
                { to: '/size-guide', label: 'Size Guide' },
                { to: '/shipping', label: 'Shipping Info' },
                { to: '/returns', label: 'Returns & Exchange' },
                { to: '/faq', label: 'FAQ' },
                { to: '/contact', label: 'Contact Us' },
              ].map(l => (
                <li key={l.to}><Link to={l.to} className="text-sm text-background/60 hover:text-background transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest mb-4 text-background/40">Company</h4>
            <ul className="space-y-2">
              {[
                { to: '/about', label: 'About Us' },
                { to: '/privacy', label: 'Privacy Policy' },
              ].map(l => (
                <li key={l.to}><Link to={l.to} className="text-sm text-background/60 hover:text-background transition-colors">{l.label}</Link></li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-widest mb-3 text-background/40">Payment Methods</h4>
              <div className="flex gap-2 flex-wrap">
                {['COD', 'JazzCash', 'EasyPaisa', 'Visa', 'MC'].map(m => (
                  <span key={m} className="text-[10px] px-2 py-1 rounded bg-background/10 text-background/70 font-medium">{m}</span>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs text-background/30">
              <span>🔒 Secure Checkout</span>
            </div>
          </div>
        </div>
        <div className="border-t border-background/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-background/40">© 2026 Velvury. All rights reserved. Made with ❤️ in Pakistan</p>
          <p className="text-xs text-background/40">Helpline: 0800-VELVURY | support@velvury.pk</p>
        </div>
      </div>
    </footer>
  );
}
