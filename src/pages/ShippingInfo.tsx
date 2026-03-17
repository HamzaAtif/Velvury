import Layout from '@/components/layout/Layout';

export default function ShippingInfo() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold tracking-[-0.03em] mb-8">Shipping Information</h1>
        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Delivery Areas</h2><p>We deliver nationwide across all provinces of Pakistan including Punjab, Sindh, KPK, Balochistan, AJK, Gilgit-Baltistan, and Islamabad.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Delivery Time</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Major cities (Lahore, Karachi, Islamabad): 2–3 business days</li>
              <li>Other cities: 3–5 business days</li>
              <li>Remote areas: 5–7 business days</li>
            </ul>
          </section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Shipping Charges</h2><p>Free shipping on orders above Rs. 3,000. A flat rate of Rs. 250 applies to orders below Rs. 3,000.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Order Tracking</h2><p>You will receive an SMS and email with tracking details once your order is dispatched.</p></section>
        </div>
      </div>
    </Layout>
  );
}
