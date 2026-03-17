import { useState } from 'react';
import { Send, Phone, Mail, MapPin } from 'lucide-react';
import Layout from '@/components/layout/Layout';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold tracking-[-0.03em] mb-2">Contact Us</h1>
        <p className="text-muted-foreground mb-10">We'd love to hear from you. Reach out with any questions or feedback.</p>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            {sent ? (
              <div className="text-center py-12">
                <Send className="w-8 h-8 mx-auto text-primary mb-4" />
                <h2 className="text-xl font-bold mb-2">Message Sent!</h2>
                <p className="text-sm text-muted-foreground">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSent(true); }} className="space-y-4">
                <input placeholder="Your Name" required className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm outline-none focus:ring-1 focus:ring-primary" />
                <input placeholder="Email" type="email" required className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm outline-none focus:ring-1 focus:ring-primary" />
                <input placeholder="Phone (optional)" className="w-full h-12 px-4 rounded-lg border border-border bg-card text-sm outline-none focus:ring-1 focus:ring-primary" />
                <textarea placeholder="Your message..." rows={4} required className="w-full px-4 py-3 rounded-lg border border-border bg-card text-sm outline-none focus:ring-1 focus:ring-primary resize-none" />
                <button type="submit" className="w-full h-12 bg-primary text-primary-foreground rounded-lg font-medium text-sm transition-all active:scale-[0.98]">Send Message</button>
              </form>
            )}
          </div>

          <div className="space-y-6">
            {[
              { icon: Phone, label: 'Helpline', value: '0800-VELVURY (835-8879)' },
              { icon: Mail, label: 'Email', value: 'support@velvury.pk' },
              { icon: MapPin, label: 'Head Office', value: 'Lahore, Punjab, Pakistan' },
            ].map(item => (
              <div key={item.label} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{item.label}</p>
                  <p className="text-sm mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}
            <div className="mt-8 p-4 bg-secondary rounded-lg">
              <p className="text-sm font-medium mb-1">💬 WhatsApp Support</p>
              <p className="text-xs text-muted-foreground mb-3">Chat with us for quick assistance</p>
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="inline-flex h-9 px-4 items-center bg-[#25D366] text-card rounded-lg text-xs font-medium">
                Open WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
