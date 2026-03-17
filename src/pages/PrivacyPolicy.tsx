import Layout from '@/components/layout/Layout';

export default function PrivacyPolicy() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold tracking-[-0.03em] mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Information We Collect</h2><p>We collect personal information such as your name, email, phone number, and shipping address when you place an order or create an account.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">How We Use Your Information</h2><p>Your information is used to process orders, communicate updates, and improve our services. We never sell your personal data to third parties.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Data Security</h2><p>We implement industry-standard security measures to protect your data. All transactions are encrypted and secure.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Cookies</h2><p>We use cookies to enhance your browsing experience and analyze site traffic. You can manage cookie preferences in your browser settings.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground mb-2">Contact</h2><p>For privacy-related inquiries, contact us at privacy@velvury.pk.</p></section>
        </div>
      </div>
    </Layout>
  );
}
