export interface OrderItem {
  id: string;
  name: string;
  qty: number;
  price: number;
}

export interface OrderDetails {
  name: string;
  phone: string;
  address: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  payment: string;
}

export function buildWhatsAppMessage(order: OrderDetails): string {
  let message = `*Velvury Order Confirmation 🛍️* (نیا آرڈر)\n\n`;
  
  message += `*Customer Details (تفصیلات):*\n`;
  message += `Name (نام): ${order.name}\n`;
  message += `Phone (فون نمبر): ${order.phone}\n`;
  message += `Address (پتہ): ${order.address}\n\n`;
  
  message += `*Order Items (آرڈر کی تفصیل):*\n`;
  order.items.forEach(item => {
    message += `- ${item.name} (x${item.qty}) - Rs. ${item.price.toLocaleString()}\n`;
  });
  
  message += `\n*Summary (خلاصہ):*\n`;
  message += `Subtotal (رقم): Rs. ${order.subtotal.toLocaleString()}\n`;
  message += `Shipping (ڈیلیوری): Rs. ${order.shipping.toLocaleString()}\n`;
  message += `*Total (مکمل بل): Rs. ${order.total.toLocaleString()}*\n\n`;
  
  message += `Payment Method (ادائیگی کا طریقہ): ${order.payment}\n\n`;
  message += `Thank you for choosing Velvury! ✨ (ویلوری کو منتخب کرنے کا شکریہ)`;
  
  return message;
}
