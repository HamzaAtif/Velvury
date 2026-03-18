"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Package } from "lucide-react";

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl min-h-[60vh]">
      <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8 border-b pb-4">My Account</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-2">
           <div className="bg-gray-50 p-4 rounded-lg font-medium text-brand-maroon border-l-4 border-brand-maroon">
             My Orders
           </div>
           <div className="p-4 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
             Account Details
           </div>
           <div className="p-4 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
             Addresses
           </div>
           <div className="p-4 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer mt-4 border-t">
             Logout
           </div>
        </div>

        <div className="md:col-span-2">
           <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
             <Package className="w-5 h-5 text-brand-maroon" /> Order History
           </h2>
           
           <div className="bg-white border rounded-lg p-8 text-center flex flex-col items-center justify-center">
             <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
               <Package className="w-8 h-8 text-gray-400" />
             </div>
             <p className="text-gray-500 mb-6">You haven&apos;t placed any orders yet.</p>
             <Button asChild className="bg-brand-maroon">
               <Link href="/shop">Start Shopping</Link>
             </Button>
           </div>
        </div>
      </div>
    </div>
  );
}
