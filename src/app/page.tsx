import { Logo } from "@/components/Logo";
import { EidCountdown } from "@/components/EidCountdown";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <EidCountdown />
      
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Logo />
          
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link href="/" className="text-[#800000]">Home</Link>
            <Link href="/shop" className="text-gray-600 hover:text-[#800000]">Shop</Link>
            <Link href="/categories" className="text-gray-600 hover:text-[#800000]">Categories</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative text-gray-700 hover:text-[#800000] transition-colors md:block hidden">
              <ShoppingBag className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-32 flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 space-y-6 z-10 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Timeless Fashion for Every <span className="text-[#800000]">Celebration</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-lg mx-auto md:mx-0">
              Discover our exclusive Eid collection featuring premium fabrics, exquisite embroidery, and timeless designs tailored for you.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/shop" className="bg-[#800000] text-white px-8 py-3 rounded-md font-semibold hover:bg-[#600000] transition-colors shadow-md text-center">
                Shop the Collection
              </Link>
              <Link href="/checkout" className="bg-white text-[#800000] border-2 border-[#800000] px-8 py-3 rounded-md font-semibold hover:bg-red-50 transition-colors text-center">
                Test Checkout Flow
              </Link>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 mt-12 md:mt-0 flex justify-center relative">
            {/* Visual element placeholder for hero */}
            <div className="w-full max-w-sm aspect-[4/5] bg-gradient-to-tr from-[#800000]/10 to-[#D4AF37]/20 rounded-t-full relative overflow-hidden flex items-center justify-center p-8">
               <div className="absolute inset-0 border-4 border-[#800000]/20 rounded-t-full m-4"></div>
               <Logo />
            </div>
          </div>
        </div>
      </section>

      {/* Featured placeholder */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
             <h2 className="text-3xl font-bold mb-4 text-gray-900">Ready to Launch</h2>
             <p className="text-gray-600 max-w-xl mx-auto mb-8">Click <strong>Test Checkout Flow</strong> above to verify our seamless WhatsApp ordering system.</p>
        </div>
      </section>
    </div>
  );
}
