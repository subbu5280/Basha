import React from "react";
import { Phone, MessageCircle, Clock, Utensils } from "lucide-react";
import { HERO } from "@/constants/testIds";

export const Hero = () => {
  return (
    <header id="top" data-testid={HERO.root} className="relative overflow-hidden">
      <div className="hero-glow -top-40 -left-40" />
      <div className="hero-glow -bottom-40 -right-40" style={{ background: "radial-gradient(circle, rgba(139,0,0,0.12), transparent 60%)" }} />

      {/* Charminar silhouette background */}
      <div
        className="absolute inset-0 opacity-[0.07] bg-no-repeat bg-center bg-contain pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1741545979534-02f59c742730?crop=entropy&cs=srgb&fm=jpg&q=85')",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-24 lg:pt-24 lg:pb-32 grid lg:grid-cols-12 gap-12 items-center relative">
        <div className="lg:col-span-7 fade-up">
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-[0.5em] text-[#D4AF37] font-body">
              Lakkireddipalli  •  Hyderabad
            </span>
          </div>

          <p className="font-telugu text-2xl md:text-3xl text-[#A3B1A7] mb-3">
            లక్కిరెడ్డిపల్లి
          </p>
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] mb-4">
            <span className="text-gold-gradient italic">Roshan</span>
            <br />
            <span className="text-[#FDFBF7]">Dum Biryani</span>
          </h1>
          <p className="font-telugu text-xl md:text-2xl text-[#D4AF37] mb-8">
            హైదరాబాద్ చికెన్ దమ్ బిర్యానీ
          </p>

          <p className="font-body text-base md:text-lg text-[#A3B1A7] max-w-xl leading-relaxed mb-10">
            A royal cloud kitchen serving authentic, slow-dum-cooked Hyderabadi biryani —
            crafted with premium chicken, long-grain basmati and 21 hand-pounded spices.
            Freshly cooked for every single order.
          </p>

          <div className="flex flex-wrap gap-4 mb-10 fade-up fade-up-delay-1">
            <a
              href="#order"
              data-testid={HERO.ctaOrder}
              className="bg-[#D4AF37] text-[#0A130D] font-semibold uppercase tracking-[0.2em] text-xs px-8 py-4 hover:bg-[#EDC64B] transition-colors duration-300 shadow-[0_0_30px_rgba(212,175,55,0.25)]"
            >
              Place an Order
            </a>
            <a
              href="tel:8919673150"
              data-testid={HERO.ctaCall}
              className="border border-[#D4AF37]/60 text-[#FDFBF7] font-semibold uppercase tracking-[0.2em] text-xs px-8 py-4 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all duration-300 flex items-center gap-2"
            >
              <Phone size={14} /> 8919673150
            </a>
            <a
              href="https://wa.me/918919673150"
              target="_blank"
              rel="noreferrer"
              data-testid={HERO.ctaWhatsapp}
              className="border border-[#23392A] text-[#A3B1A7] font-semibold uppercase tracking-[0.2em] text-xs px-8 py-4 hover:text-[#D4AF37] hover:border-[#D4AF37]/60 transition-all duration-300 flex items-center gap-2"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 fade-up fade-up-delay-2">
            <Pill icon={<Utensils size={14} />} top="Minimum" bottom="5 Plates" />
            <Pill icon={<Clock size={14} />} top="Advance Notice" bottom="2 Hours" />
            <Pill icon={<span className="text-[#D4AF37]">★</span>} top="Hygiene" bottom="Guaranteed" />
          </div>
        </div>

        <div className="lg:col-span-5 relative fade-up fade-up-delay-2">
          <div className="relative aspect-square gold-border">
            <div className="absolute inset-0 border border-[#D4AF37]/40 z-0" />
            <img
              src="https://images.unsplash.com/photo-1630851840633-f96999247032?crop=entropy&cs=srgb&fm=jpg&q=85"
              alt="Hyderabadi Chicken Dum Biryani"
              className="absolute inset-2 object-cover w-[calc(100%-16px)] h-[calc(100%-16px)] z-10"
            />
            {/* Steam particles */}
            <div className="steam absolute left-1/3 top-6 z-20" style={{ animationDelay: "0s" }} />
            <div className="steam absolute left-1/2 top-2 z-20" style={{ animationDelay: "1.1s" }} />
            <div className="steam absolute left-2/3 top-8 z-20" style={{ animationDelay: "2.2s" }} />
            {/* Maroon hygiene badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#8B0000] text-[#FDFBF7] w-32 h-32 rounded-full flex flex-col items-center justify-center border-4 border-[#D4AF37] z-20 shadow-2xl">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">Hygiene</span>
              <span className="font-display text-lg">Guaranteed</span>
              <span className="text-[8px] uppercase tracking-[0.3em] text-[#FDFBF7]/70">✓ Certified</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const Pill = ({ icon, top, bottom }) => (
  <div className="border border-[#23392A] px-4 py-3 hover-lift bg-[#112116]/60">
    <div className="flex items-center gap-2 text-[#D4AF37] mb-1">{icon}<span className="text-[10px] uppercase tracking-[0.25em]">{top}</span></div>
    <div className="font-display text-xl text-[#FDFBF7]">{bottom}</div>
  </div>
);
