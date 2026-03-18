"use client";

import { useState } from "react";
import { buildWhatsAppMessage, OrderDetails } from "@/lib/whatsapp";
import { CheckCircle2, ChevronRight, CreditCard, Wallet, MapPin } from "lucide-react";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    province: "",
    city: "",
    address: "",
    payment: "COD",
  });
  const [orderId, setOrderId] = useState("");

  // Placeholder cart items
  const dummyItems = [
    { id: "1", name: "Maroon Velvet Suit", qty: 1, price: 8500 },
    { id: "2", name: "Gold Embroidery Chiffon", qty: 2, price: 5000 },
  ];
  
  const subtotal = dummyItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = 250;
  const total = subtotal + shipping;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.phone.match(/^03\d{9}$/)) {
      alert("Please enter a valid Pakistani phone number starting with 03 (e.g., 03001234567)");
      return;
    }
    setStep(2);
  };

  const handleCheckout = () => {
    const order: OrderDetails = {
      name: formData.name,
      phone: formData.phone,
      address: `${formData.address}, ${formData.city}, ${formData.province}`,
      items: dummyItems,
      subtotal,
      shipping,
      total,
      payment: formData.payment,
    };

    const message = buildWhatsAppMessage(order);
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "9232323384488";
    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Generate simple order ID
    const newOrderId = `VEL-${Date.now().toString().slice(-6)}`;
    setOrderId(newOrderId);
    
    // Open WA in new tab
    window.open(waUrl, "_blank");
    
    // Move to success step
    setStep(4);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 pt-8 md:pt-12">
      <h1 className="text-3xl font-bold text-center mb-8 text-[#800000]">Secure Checkout</h1>
      
      {/* Stepper */}
      {step < 4 && (
        <div className="flex items-center justify-center mb-8 text-sm">
          <div className={`flex items-center ${step >= 1 ? "text-[#800000] font-bold" : "text-gray-400"}`}>
            <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center mr-2">1</span>
            Details
          </div>
          <ChevronRight className="w-4 h-4 mx-2 text-gray-300" />
          <div className={`flex items-center ${step >= 2 ? "text-[#800000] font-bold" : "text-gray-400"}`}>
            <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center mr-2">2</span>
            Payment
          </div>
          <ChevronRight className="w-4 h-4 mx-2 text-gray-300" />
          <div className={`flex items-center ${step >= 3 ? "text-[#800000] font-bold" : "text-gray-400"}`}>
            <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center mr-2">3</span>
            Review
          </div>
        </div>
      )}

      <div className="bg-white p-6 rounded-xl shadow-sm border">
        {step === 1 && (
          <form onSubmit={handleNextStep1} className="space-y-4">
            <h2 className="text-xl font-semibold mb-4 flex items-center"><MapPin className="mr-2" /> Shipping Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-1 focus:ring-[#800000] outline-none" placeholder="Ali Raza" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-1 focus:ring-[#800000] outline-none" placeholder="03001234567" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Province</label>
                <select required name="province" value={formData.province} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-1 focus:ring-[#800000] outline-none bg-white">
                  <option value="">Select Province</option>
                  <option value="Punjab">Punjab</option>
                  <option value="Sindh">Sindh</option>
                  <option value="KPK">Khyber Pakhtunkhwa</option>
                  <option value="Balochistan">Balochistan</option>
                  <option value="Islamabad">Islamabad Capital Territory</option>
                  <option value="Azad Kashmir">Azad Kashmir</option>
                  <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input required type="text" name="city" value={formData.city} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-1 focus:ring-[#800000] outline-none" placeholder="Lahore" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Address</label>
              <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full p-2 border rounded-md focus:ring-1 focus:ring-[#800000] outline-none" placeholder="House 123, Street 4, Phase 5..." />
            </div>
            <button type="submit" className="w-full mt-6 bg-gray-900 text-white py-3 rounded-md font-medium hover:bg-gray-800 transition-colors">Continue to Payment</button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center"><Wallet className="mr-2" /> Payment Method</h2>
            
            <div className="space-y-3">
              <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 border-[#800000] bg-red-50/20">
                <input type="radio" name="payment" value="COD" checked={formData.payment === "COD"} onChange={handleChange} className="w-4 h-4 text-[#800000] mr-3" />
                <span className="font-medium flex-1">Cash on Delivery (COD)</span>
                <Wallet className="text-gray-400" />
              </label>
              
              <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 opacity-70">
                <input disabled type="radio" name="payment" value="JazzCash" className="w-4 h-4 mr-3" />
                <span className="font-medium flex-1 text-gray-500">JazzCash (Coming Soon)</span>
              </label>

              <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 opacity-70">
                <input disabled type="radio" name="payment" value="EasyPaisa" className="w-4 h-4 mr-3" />
                <span className="font-medium flex-1 text-gray-500">EasyPaisa (Coming Soon)</span>
              </label>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 transition-colors">Back</button>
              <button onClick={() => setStep(3)} className="flex-1 bg-gray-900 text-white py-3 rounded-md font-medium hover:bg-gray-800 transition-colors">Review Order</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center"><CreditCard className="mr-2" /> Order Summary</h2>
            
            <div className="bg-gray-50 p-4 rounded-lg space-y-3 mb-6">
              {dummyItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.qty}x {item.name}</span>
                  <span className="font-medium">Rs. {item.price.toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Shipping</span>
                  <span>Rs. {shipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-[#800000]">
                  <span>Total</span>
                  <span>Rs. {total.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="text-sm text-gray-600 mb-6 bg-yellow-50 p-3 rounded-md border border-yellow-100">
              <p><strong>Deliver to:</strong> {formData.name} ({formData.phone})</p>
              <p>{formData.address}, {formData.city}, {formData.province}</p>
              <p className="mt-1"><strong>Payment:</strong> {formData.payment}</p>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep(2)} className="w-1/3 py-3 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 transition-colors">Back</button>
              <button onClick={handleCheckout} className="w-2/3 bg-[#800000] text-white py-3 rounded-md font-bold text-lg hover:bg-[#600000] tracking-wide transition-colors shadow-lg">
                Confirm on WhatsApp
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold text-gray-900">Order Placed Successfully!</h2>
            <p className="text-gray-600">Your order ID is <span className="font-bold text-[#800000]">{orderId}</span></p>
            <p className="text-gray-500 text-sm max-w-md mx-auto mt-4 mb-6">
              We have redirected you to WhatsApp to confirm your order details. If the chat didn't open automatically, you can still check your order below.
            </p>
            <div className="pt-4">
              <button onClick={() => window.location.href="/"} className="text-[#800000] font-medium border border-[#800000] rounded-md px-6 py-2 hover:bg-red-50">
                Return to Home
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
