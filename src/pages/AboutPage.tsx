import Layout from '@/components/layout/Layout';

export default function AboutPage() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] mb-6">About Velvury</h1>
        <div className="prose prose-sm text-muted-foreground space-y-4 leading-relaxed">
          <p className="text-lg text-foreground">Timeless fashion for every celebration — affordable premium wear for men & women across Pakistan.</p>
          <p>Founded with a passion for bringing luxury-quality fabrics and contemporary design to every Pakistani wardrobe, Velvury bridges the gap between traditional craftsmanship and modern aesthetics.</p>
          <p>From the rich velvets of our festive collections to the everyday comfort of our pret lines, each piece is meticulously crafted with attention to detail, premium materials, and the understanding that great style should be accessible.</p>
          <p>Our collections span across women's pret, unstitched suits, velvet ensembles, men's shalwar kameez, khaddar kurtas, and exclusive Eid festive wear — designed for every moment that matters.</p>
          <div className="grid grid-cols-3 gap-6 py-8 text-center">
            <div><p className="text-2xl font-bold text-foreground">25+</p><p className="text-xs text-muted-foreground">Collections</p></div>
            <div><p className="text-2xl font-bold text-foreground">50K+</p><p className="text-xs text-muted-foreground">Happy Customers</p></div>
            <div><p className="text-2xl font-bold text-foreground">100%</p><p className="text-xs text-muted-foreground">Pakistan Made</p></div>
          </div>
          <p>At Velvury, we believe in quality without compromise, style without excess, and celebration without limits.</p>
        </div>
      </div>
    </Layout>
  );
}
