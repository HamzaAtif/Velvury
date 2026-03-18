"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Search, Menu, User } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="md:hidden p-2 text-gray-600">
            <Menu className="w-6 h-6" />
          </button>
          <Link href="/" className="flex items-center">
            <Image src="/logo.svg" alt="Velvury Logo" width={140} height={42} className="h-10 w-auto" />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-brand-maroon transition-colors">Home</Link>
          <Link href="/shop" className="text-sm font-medium hover:text-brand-maroon transition-colors">Shop</Link>
          <Link href="/shop/women-pret" className="text-sm font-medium hover:text-brand-maroon transition-colors">Women Pret</Link>
          <Link href="/shop/unstitched" className="text-sm font-medium hover:text-brand-maroon transition-colors">Unstitched</Link>
          <Link href="/shop/eid-specials" className="text-sm font-medium text-red-600 relative hover:text-red-700 transition-colors">
            Eid Specials
            <span className="absolute -top-3 -right-6 text-[10px] font-bold bg-red-100 text-red-600 px-1 py-0.5 rounded">40% OFF</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-600 hover:text-brand-maroon transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <Link href="/account" className="p-2 text-gray-600 hover:text-brand-maroon transition-colors hidden sm:block">
            <User className="w-5 h-5" />
          </Link>
          <Link href="/cart" className="relative p-2 text-gray-600 hover:text-brand-maroon transition-colors">
            <ShoppingBag className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-brand-gold text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
