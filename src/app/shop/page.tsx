import ShopGrid from "@/components/ShopGrid";
import productsData from "@/data/products.json";
import { Product } from "@/types";

export const metadata = {
  title: "Shop All Collections | Velvury",
  description: "Browse all premium Pakistani fashion for women.",
};

export default function Shop() {
  const products = productsData.products as Product[];

  return (
    <main className="min-h-screen bg-white">
      <div className="bg-gray-100 py-8 border-b">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">Our Collection</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Discover timeless pieces from unstitched lawn to festive pret.</p>
        </div>
      </div>
      <ShopGrid initialProducts={products} categoryTitle="All Products" />
    </main>
  );
}
