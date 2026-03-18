"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, subtotal } = useCart();

  // The spec requires standard prices in cart without any false discounts
  const shipping = cart.length > 0 ? 300 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-6">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-8">Looks like you haven&apos;t added anything to your cart yet.</p>
        <Button asChild size="lg" className="bg-brand-maroon">
          <Link href="/shop">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:w-2/3 space-y-4">
          <div className="hidden sm:flex border-b pb-2 text-sm font-semibold text-gray-500 uppercase tracking-widest">
            <div className="w-1/2">Product</div>
            <div className="w-1/6 text-center">Price</div>
            <div className="w-1/6 text-center">Quantity</div>
            <div className="w-1/6 text-right">Total</div>
          </div>
          
          {cart.map((item) => (
            <div key={`${item.product.id}-${item.product.sizes[0]}`} className="flex flex-col sm:flex-row items-start sm:items-center py-4 border-b gap-4">
              
              <div className="flex w-full sm:w-1/2 gap-4">
                <div className="relative w-20 aspect-[3/4] bg-gray-100 rounded shrink-0">
                  <Image src={item.product.images[0] || "/placeholder.png"} alt={item.product.name} fill className="object-cover rounded" />
                </div>
                <div className="flex flex-col justify-center">
                  <Link href={`/product/${item.product.slug}`} className="font-medium text-gray-900 hover:text-brand-maroon line-clamp-2">
                    {item.product.name}
                  </Link>
                  <p className="text-sm text-gray-500 mt-1">
                    {item.product.sizes[0] && `Size: ${item.product.sizes[0]}`}
                    {item.product.colors[0] && ` | Color: ${item.product.colors[0]}`}
                  </p>
                  <button 
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-red-500 hover:text-red-700 text-sm flex gap-1 items-center mt-2 w-fit"
                  >
                    <Trash2 className="w-3 h-3" /> Remove
                  </button>
                </div>
              </div>

              <div className="w-full sm:w-1/6 flex justify-between sm:justify-center text-gray-700">
                <span className="sm:hidden font-medium text-gray-500">Price:</span>
                Rs. {item.product.price.toLocaleString()}
              </div>

              <div className="w-full sm:w-1/6 flex justify-between sm:justify-center">
                <span className="sm:hidden font-medium text-gray-500">Qty:</span>
                <div className="flex items-center border rounded">
                  <button className="px-3 py-1 bg-gray-50 hover:bg-gray-100" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>-</button>
                  <div className="px-3 font-medium">{item.quantity}</div>
                  <button className="px-3 py-1 bg-gray-50 hover:bg-gray-100" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
                </div>
              </div>

              <div className="w-full sm:w-1/6 flex justify-between sm:justify-end font-bold text-gray-900">
                <span className="sm:hidden font-medium text-gray-500">Total:</span>
                Rs. {(item.product.price * item.quantity).toLocaleString()}
              </div>

            </div>
          ))}
        </div>

        <div className="w-full lg:w-1/3">
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
            <h2 className="text-lg font-bold uppercase tracking-widest text-gray-900 mb-6 pb-4 border-b">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium">Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Estimate</span>
                <span className="font-medium">Rs. {shipping.toLocaleString()}</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>Rs. {total.toLocaleString()}</span>
              </div>
            </div>

            <Button asChild className="w-full h-12 text-lg bg-brand-maroon hover:bg-brand-maroon/90">
              <Link href="/checkout">Proceed to Checkout</Link>
            </Button>
            
            <p className="text-xs text-center text-gray-500 mt-4">
              Taxes and final shipping calculated at checkout.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
