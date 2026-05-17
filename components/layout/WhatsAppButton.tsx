"use client";

import { MessageCircle } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

const WHATSAPP_NUMBER = "34900000000";

export function WhatsAppButton({ dict }: { dict: Dictionary }) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.whatsapp.message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_32px_rgba(37,211,102,0.4)] transition-all duration-500 hover:scale-110 hover:shadow-[0_12px_48px_rgba(37,211,102,0.55)] max-md:bottom-[max(1.5rem,env(safe-area-inset-bottom))]"
      aria-label={dict.whatsapp.label}
    >
      <MessageCircle size={26} fill="currentColor" />
    </a>
  );
}
