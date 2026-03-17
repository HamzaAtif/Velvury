import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Layout from '@/components/layout/Layout';

const faqs = [
  { q: 'What payment methods do you accept?', a: 'We accept Cash on Delivery (COD) nationwide. JazzCash, EasyPaisa, and credit/debit cards will be available soon.' },
  { q: 'How long does delivery take?', a: 'Major cities: 2–3 business days. Other cities: 3–5 days. Remote areas: 5–7 days.' },
  { q: 'Can I return or exchange an item?', a: 'Yes, we offer a 7-day easy return policy. Items must be in original condition with tags. Contact us via WhatsApp or email.' },
  { q: 'Do you offer international shipping?', a: 'Currently, we only deliver within Pakistan. International shipping will be available soon.' },
  { q: 'How do I track my order?', a: 'Once dispatched, you will receive an SMS and email with your tracking number and courier details.' },
  { q: 'Are prices inclusive of tax?', a: 'Yes, all listed prices include applicable taxes.' },
  { q: 'Do you offer stitching services?', a: 'Unstitched fabric is sold as-is. We recommend visiting your trusted tailor with our included size guide.' },
  { q: 'How can I contact customer support?', a: 'Reach us via WhatsApp at +92 300 1234567, email support@velvury.pk, or call 0800-VELVURY.' },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold tracking-[-0.03em] mb-2">Frequently Asked Questions</h1>
        <p className="text-sm text-muted-foreground mb-8">Can't find your answer? <a href="/contact" className="text-primary hover:underline">Contact us</a></p>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left text-sm font-medium hover:bg-secondary/50 transition-colors"
              >
                {faq.q}
                <ChevronDown className={`w-4 h-4 flex-shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && (
                <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
