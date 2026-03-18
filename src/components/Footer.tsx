import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 mt-auto">
        <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-xl font-bold text-brand-maroon mb-4 font-serif">VELVURY</h3>
                    <p className="text-sm text-gray-600 mb-4">Timeless Fashion for Every Celebration. Premium Pakistani women&apos;s fashion delivered to your doorstep.</p>
                </div>
                <div>
                    <h4 className="font-semibold mb-4 text-gray-900">Shop</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li><Link href="/shop/women-pret" className="hover:text-brand-maroon">Women Pret</Link></li>
                        <li><Link href="/shop/unstitched" className="hover:text-brand-maroon">Unstitched</Link></li>
                        <li><Link href="/shop/eid-specials" className="hover:text-brand-maroon text-red-600">Eid Specials</Link></li>
                        <li><Link href="/shop/accessories" className="hover:text-brand-maroon">Accessories</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4 text-gray-900">Customer Care</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li><Link href="/contact" className="hover:text-brand-maroon">Contact Us</Link></li>
                        <li><Link href="/faq" className="hover:text-brand-maroon">FAQ</Link></li>
                        <li><Link href="/size-guide" className="hover:text-brand-maroon">Size Guide</Link></li>
                        <li><Link href="/returns" className="hover:text-brand-maroon">Returns Policy</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4 text-gray-900">Contact</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li>WhatsApp: <a href="https://wa.me/9232323384488" className="hover:text-brand-maroon">+92 323 233 844 88</a></li>
                        <li>Email: info@velvury.pk</li>
                        <li>Pakistan-wide Delivery (COD Available)</li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-500">
                &copy; {new Date().getFullYear()} Velvury.Pk. All rights reserved.
            </div>
        </div>
    </footer>
  );
}
