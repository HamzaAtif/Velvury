import { Home, ShoppingBag, LayoutGrid, User, ShoppingCart } from "lucide-react";
import Link from "next/link";

export function BottomNav() {
  const cartCount = 0; // Placeholder for cart count

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex h-16 items-center justify-around border-t bg-white px-4 pb-safe pt-2 text-xs text-gray-500 shadow-md md:hidden">
      <Link href="/" className="flex flex-col items-center justify-center hover:text-[#800000]">
        <Home className="mb-1 h-6 w-6" />
        <span>Home</span>
      </Link>
      <Link href="/shop" className="flex flex-col items-center justify-center hover:text-[#800000]">
        <ShoppingBag className="mb-1 h-6 w-6" />
        <span>Shop</span>
      </Link>
      <Link href="/categories" className="flex flex-col items-center justify-center hover:text-[#800000]">
        <LayoutGrid className="mb-1 h-6 w-6" />
        <span>Categories</span>
      </Link>
      <Link href="/account" className="flex flex-col items-center justify-center hover:text-[#800000]">
        <User className="mb-1 h-6 w-6" />
        <span>Account</span>
      </Link>
      <Link href="/cart" className="relative flex flex-col items-center justify-center hover:text-[#800000]">
        <div className="relative">
          <ShoppingCart className="mb-1 h-6 w-6" />
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#800000] text-[10px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </div>
        <span>Cart</span>
      </Link>
    </div>
  );
}
