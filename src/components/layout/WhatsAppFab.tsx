import { MessageCircle } from "lucide-react";
import { companyInfo } from "@/lib/data";

export function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/91${companyInfo.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 group flex items-center justify-center"
      aria-label="Chat on WhatsApp"
      data-testid="whatsapp-fab"
    >
      <MessageCircle size={28} className="group-hover:animate-bounce" />
      <span className="absolute right-full mr-4 bg-white text-gray-900 text-sm font-medium px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with us
      </span>
    </a>
  );
}
