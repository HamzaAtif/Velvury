"use client";

import { useState, useMemo } from "react";
import { Product } from "@/types";
import ProductCard from "./ProductCard";
import { Search } from "lucide-react";

interface ShopGridProps {
  initialProducts: Product[];
  categoryTitle: string;
}

export default function ShopGrid({ initialProducts, categoryTitle }: ShopGridProps) {
  const [search, setSearch] = useState("");
  const [priceSort, setPriceSort] = useState<"default" | "low" | "high">("default");
  
  // Extract all unique colors and sizes for filters
  const allColors = Array.from(new Set(initialProducts.flatMap(p => p.colors)));
  const allSizes = Array.from(new Set(initialProducts.flatMap(p => p.sizes)));
  
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");

  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Search
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    // Color Filter
    if (selectedColor) {
      result = result.filter(p => p.colors.includes(selectedColor));
    }

    // Size Filter
    if (selectedSize) {
      result = result.filter(p => p.sizes.includes(selectedSize));
    }

    // Sort
    if (priceSort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (priceSort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [initialProducts, search, selectedColor, selectedSize, priceSort]);

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 shrink-0 space-y-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-maroon mb-2">{categoryTitle}</h1>
          <p className="text-sm text-gray-500">{filteredProducts.length} Products</p>
        </div>

        <div className="relative">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-brand-maroon"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </div>

        <div>
          <h3 className="font-semibold mb-3 border-b pb-2">Sort By Price</h3>
          <select 
            className="w-full p-2 border border-gray-300 rounded-md bg-white focus:ring-1 focus:ring-brand-maroon outline-none"
            value={priceSort}
            onChange={(e) => setPriceSort(e.target.value as "default" | "low" | "high")}
          >
            <option value="default">Default / Newest</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {allColors.length > 0 && (
          <div>
            <h3 className="font-semibold mb-3 border-b pb-2">Filter by Color</h3>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setSelectedColor("")}
                className={`px-3 py-1 border text-sm rounded ${selectedColor === "" ? "bg-brand-maroon text-white border-brand-maroon" : "bg-white text-gray-700 border-gray-300 hover:border-brand-maroon"}`}
              >
                All
              </button>
              {allColors.map(color => (
                <button 
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-3 py-1 border text-sm rounded ${selectedColor === color ? "bg-brand-maroon text-white border-brand-maroon" : "bg-white text-gray-700 border-gray-300 hover:border-brand-maroon"}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {allSizes.length > 0 && (
          <div>
            <h3 className="font-semibold mb-3 border-b pb-2">Filter by Size</h3>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setSelectedSize("")}
                className={`px-3 py-1 border text-sm rounded ${selectedSize === "" ? "bg-brand-maroon text-white border-brand-maroon" : "bg-white text-gray-700 border-gray-300 hover:border-brand-maroon"}`}
              >
                All
              </button>
              {allSizes.map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 border text-sm rounded ${selectedSize === size ? "bg-brand-maroon text-white border-brand-maroon" : "bg-white text-gray-700 border-gray-300 hover:border-brand-maroon"}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Grid */}
      <div className="flex-1">
        {categoryTitle.toLowerCase().includes('eid') && (
           <div className="bg-red-50 border border-red-100 p-4 mb-6 rounded-lg text-red-800 text-sm">
             <strong className="font-bold">EID MEGA DEALS:</strong> Enjoy up to 40% OFF on all items in this category. Discount is already applied to the displayed prices!
           </div>
        )}
        
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <h3 className="text-xl text-gray-500 font-medium mb-2">No products found</h3>
            <p className="text-gray-400">Try adjusting your filters or search terms.</p>
            <button 
              onClick={() => { setSearch(""); setSelectedColor(""); setSelectedSize(""); setPriceSort("default"); }}
              className="mt-4 text-brand-maroon underline hover:text-red-800"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 gap-y-10">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
