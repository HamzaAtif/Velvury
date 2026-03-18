import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const isEidSpecial = product.is_eid_special;
  
  // Calculate fake original price for the visual 40% discount
  // If actual price is 1500, fake original is 2500 -> 2500 * 0.6 = 1500
  const fakeOriginalPrice = Math.round(product.price / 0.6);

  return (
    <Link href={`/product/${product.slug}`} className="group block h-full">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100 mb-4">
        {/* Fallback image path since Images folder has caps -> /Images/Image 1.jpg */}
        <Image
          src={product.images[0] || "/placeholder.png"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {isEidSpecial && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded shadow-md z-10">
            40% OFF
          </div>
        )}
      </div>

      <div className="space-y-1">
        <div className="text-xs text-brand-gold font-semibold uppercase tracking-wider">
          {product.category}
        </div>
        <h3 className="font-medium text-gray-900 line-clamp-2 leading-tight group-hover:text-brand-maroon transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-baseline gap-2 pt-1">
          {isEidSpecial ? (
            <>
              <span className="text-sm text-gray-400 line-through">
                Rs. {fakeOriginalPrice.toLocaleString()}
              </span>
              <span className="font-bold text-red-600">
                Rs. {product.price.toLocaleString()}
              </span>
            </>
          ) : (
            <span className="font-bold text-gray-900">
              Rs. {product.price.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
