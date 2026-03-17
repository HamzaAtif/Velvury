import Layout from '@/components/layout/Layout';

export default function ReturnsPolicy() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold tracking-[-0.03em] mb-8">Returns & Exchange</h1>
        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section><h2 className="text-lg font-semibold text-foreground mb-2">7-Day Easy Return</h2><p>We offer a hassle-free 7-day return policy from the date of delivery. Items must be in original condition with tags attached.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Exchange Policy</h2><p>Exchanges for different sizes or colors are free of charge. Simply contact our support team within 7 days.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Non-Returnable Items</h2><p>Unstitched fabric that has been cut, items without original packaging, and sale items marked as "Final Sale" cannot be returned.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Refund Process</h2><p>Refunds are processed within 5–7 business days after receiving the returned item. The amount is credited to your original payment method.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">How to Initiate a Return</h2><p>Contact us via WhatsApp at +92 300 1234567 or email returns@velvury.pk with your order number.</p></section>
        </div>
      </div>
    </Layout>
  );
}
