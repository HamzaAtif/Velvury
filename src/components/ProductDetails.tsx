"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "@/types";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Check, Info, Ruler, ShieldCheck } from "lucide-react";

export default function ProductDetails({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded] = useState(false);

  const isEidSpecial = product.is_eid_special;
  const fakeOriginalPrice = Math.round(product.price / 0.6);

  const handleAddToCart = () => {
    // Add to cart uses ORIGINAL price
    addToCart({ ...product, sizes: [selectedSize], colors: [selectedColor] }, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
        
        {/* Gallery */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <div className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
             <Image 
               src={product.images[selectedImage] || "/placeholder.png"} 
               alt={product.name} 
               fill 
               className="object-cover" 
               priority
             />
             {isEidSpecial && (
               <div className="absolute top-4 left-4 bg-red-600 text-white font-bold px-3 py-1 rounded shadow-md z-10 text-sm">
                 40% OFF EID SPECIAL
               </div>
             )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-20 aspect-[3/4] rounded border-2 shrink-0 ${selectedImage === idx ? 'border-brand-maroon' : 'border-transparent'}`}
                >
                  <Image src={img} alt={`Thumb ${idx}`} fill className="object-cover rounded-sm" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="w-full md:w-1/2 flex flex-col pt-4">
          <div className="text-sm text-brand-gold font-semibold uppercase tracking-wider mb-2">
            {product.category}
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">{product.name}</h1>
          
          <div className="flex flex-col gap-1 mb-6 pb-6 border-b border-gray-100">
            {isEidSpecial ? (
               <div className="flex items-end gap-3">
                 <span className="text-3xl font-bold text-red-600">Rs. {product.price.toLocaleString()}</span>
                 <span className="text-lg text-gray-400 line-through mb-1">Rs. {fakeOriginalPrice.toLocaleString()}</span>
               </div>
            ) : (
               <span className="text-3xl font-bold text-gray-900">Rs. {product.price.toLocaleString()}</span>
            )}
            <p className="text-sm text-green-600 font-medium">
              {product.in_stock > 0 ? `${product.in_stock} in stock` : 'Out of stock'}
            </p>
          </div>

          <div className="space-y-6">
            {product.colors.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Color</h3>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => (
                    <button 
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border rounded-md text-sm transition-colors ${selectedColor === color ? 'border-brand-maroon bg-brand-maroon/5 text-brand-maroon font-medium' : 'border-gray-200 text-gray-700 hover:border-gray-400'}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes.length > 0 && (
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-gray-900">Size</h3>
                  <button className="text-brand-maroon text-sm hover:underline flex items-center gap-1"><Ruler className="w-4 h-4"/> Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded-md text-sm transition-colors ${selectedSize === size ? 'border-brand-maroon bg-brand-maroon/5 text-brand-maroon font-medium' : 'border-gray-200 text-gray-700 hover:border-gray-400'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center border border-gray-300 w-32 rounded-md overflow-hidden">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                >-</button>
                <div className="flex-1 text-center font-medium bg-white py-2">{quantity}</div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                >+</button>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleAddToCart}
                disabled={product.in_stock === 0}
                className="w-full h-14 text-lg bg-brand-maroon hover:bg-brand-maroon/90"
              >
                {added ? <span className="flex items-center gap-2"><Check className="w-5 h-5" /> Added to Cart</span> : 'Add to Cart'}
              </Button>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-gray-500 pt-4 border-t border-gray-100">
               <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" /> 100% Original Product</span>
               <span className="flex items-center gap-1.5"><Info className="w-4 h-4" /> Cash on Delivery Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16 bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="flex overflow-x-auto border-b border-gray-200 bg-gray-50">
          {[
            { id: 'description', label: 'Description' },
            { id: 'details', label: 'Fabric & Details' },
            { id: 'care', label: 'Care Instructions' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 font-semibold text-sm whitespace-nowrap transition-colors ${activeTab === tab.id ? 'border-b-2 border-brand-maroon text-brand-maroon bg-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="p-6 md:p-8">
          {activeTab === 'description' && (
            <div className="prose max-w-none text-gray-700">
              <p>{product.description}</p>
            </div>
          )}
          {activeTab === 'details' && (
            <div className="text-gray-700">
              <ul className="list-disc pl-5 space-y-2">
                <li>Premium Quality Craftsmanship</li>
                <li>Designed for {product.sizes.includes('Unstitched') ? 'customization' : 'perfect fit'}</li>
                <li>Original product images shown</li>
              </ul>
            </div>
          )}
          {activeTab === 'care' && (
            <div className="text-gray-700">
              <ul className="list-disc pl-5 space-y-2">
                <li>Dry clean recommended</li>
                <li>Do not bleach</li>
                <li>Iron at moderate temperature</li>
                <li>Do not dry in direct sunlight</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
