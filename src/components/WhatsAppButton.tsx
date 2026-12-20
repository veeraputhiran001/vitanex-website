import { MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/config/business';

export function WhatsAppButton() {
  return (
    <a
      href={BUSINESS_CONFIG.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BUSINESS_CONFIG.brandName} on WhatsApp`}
      className="vx-pressable group fixed right-4 bottom-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(14,165,233,0.55)] backdrop-blur-md hover:brightness-105 hover:shadow-[0_18px_36px_-8px_rgba(14,165,233,0.68)] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
