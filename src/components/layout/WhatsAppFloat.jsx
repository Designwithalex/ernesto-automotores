import { MessageCircle } from 'lucide-react';

export const WhatsAppFloat = () => (
  <a
    href="https://wa.me/5491112345678"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform focus:outline-none focus:ring-4 focus:ring-green-300"
    aria-label="Contactar por WhatsApp"
  >
    <MessageCircle size={28} />
  </a>
);