import productsData from "@/data/products.json";
import { Product } from "@/types";
import ProductDetails from "@/components/ProductDetails";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return productsData.products.map(p => ({
    slug: p.slug
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const product = productsData.products.find(p => p.slug === slug);
  if (!product) return { title: "Not Found" };
  return {
    title: `${product.name} | Velvury`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const product = productsData.products.find(p => p.slug === slug) as Product | undefined;

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <ProductDetails product={product} />
    </main>
  );
}
