import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/lib/data';

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi Velvury! I have a question about your collection.')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 lg:bottom-6 right-4 bg-[#25D366] text-white p-3.5 rounded-full shadow-xl hover:scale-110 transition-transform z-50"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
