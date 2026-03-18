import ShopGrid from "@/components/ShopGrid";
import productsData from "@/data/products.json";
import { Product } from "@/types";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return [
    { category: 'women-pret' },
    { category: 'unstitched' },
    { category: 'eid-specials' },
    { category: 'accessories' },
  ];
}

export async function generateMetadata({ params }: { params: { category: string } }) {
  const { category } = await params;
  const title = category.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  return {
    title: `${title} | Velvury`,
  };
}

const unslugify = (slug: string) => slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

export default async function CategoryPage({ params }: { params: { category: string } }) {
  const { category } = await params;
  const categoryName = unslugify(category);
  
  // Strict matching since our JSON categories are exactly "Women Pret", "Unstitched", "Eid Specials", "Accessories"
  const products = (productsData.products as Product[]).filter(
    p => p.category.toLowerCase() === categoryName.toLowerCase()
  );

  if (products.length === 0 && !["women-pret", "unstitched", "eid-specials", "accessories"].includes(category)) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <div className={`py-12 border-b ${category === 'eid-specials' ? 'bg-red-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-serif font-bold mb-2">
            {categoryName}
            {category === 'eid-specials' && <span className="ml-3 inline-block bg-brand-gold text-brand-maroon text-sm font-bold px-3 py-1 rounded align-middle shadow-sm">40% OFF</span>}
          </h1>
          <p className={`max-w-2xl mx-auto ${category === 'eid-specials' ? 'text-red-100' : 'text-gray-600'}`}>
            {category === 'eid-specials' 
              ? 'Celebrate the festive season with our exclusive mega deals. Limited stock available!' 
              : `Explore our latest ${categoryName} collection designed just for you.`}
          </p>
        </div>
      </div>
      <ShopGrid initialProducts={products} categoryTitle={categoryName} />
    </main>
  );
}
