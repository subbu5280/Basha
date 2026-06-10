import React from "react";
import { Phone, ClipboardList, Clock4, ChefHat, Bike } from "lucide-react";
import { HOW } from "@/constants/testIds";

const steps = [
  {
    icon: <Phone size={22} />,
    title: "Call or Order Online",
    te: "కాల్ చేయండి లేదా ఆన్‌లైన్‌లో ఆర్డర్ చేయండి",
    desc: "Reach us at 8919673150 or fill the order request form below. We confirm every order personally.",
  },
  {
    icon: <ClipboardList size={22} />,
    title: "Minimum 5 Plates",
    te: "కనీసం 5 ప్లేట్ల ఆర్డర్",
    desc: "Each batch is dum-cooked together. We accept orders starting at 5 plates so the flavour stays uncompromised.",
  },
  {
    icon: <Clock4 size={22} />,
    title: "2 Hours Advance Notice",
    te: "కనీసం 2 గంటలు ముందుగా తెలపండి",
    desc: "Authentic dum biryani cannot be rushed. Please place your order at least 2 hours ahead of meal time.",
  },
  {
    icon: <ChefHat size={22} />,
    title: "We Cook Fresh",
    te: "మేము తాజాగా వండుతాము",
    desc: "Every order is freshly prepared — never reheated, never pre-cooked. Premium chicken, real ghee, real saffron.",
  },
  {
    icon: <Bike size={22} />,
    title: "Pickup or Delivery",
    te: "పికప్ లేదా డెలివరీ",
    desc: "Collect hot from our Lakkireddipalli kitchen or get it delivered piping hot to your doorstep.",
  },
];

export const HowToOrder = () => {
  return (
    <section id="how" data-testid={HOW.section} className="py-24 lg:py-32 px-6 lg:px-12 bg-[#0d1a11] border-y border-[#23392A]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-2xl">
          <div className="ornate-divider mb-6 max-w-xs">
            <span className="text-xs uppercase tracking-[0.5em]">The Ritual</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-[#FDFBF7] mb-3">
            How to Order
          </h2>
          <p className="font-telugu text-xl text-[#D4AF37]">ఆర్డర్ చేయడం ఎలా</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((s, i) => (
            <div
              key={i}
              data-testid={HOW.step(i + 1)}
              className={`relative p-7 bg-[#112116] border border-[#23392A] hover-lift fade-up fade-up-delay-${(i % 4) + 1}`}
            >
              <div className="absolute -top-4 left-7 font-display text-5xl text-[#D4AF37]/30 leading-none">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-5 mt-4">
                {s.icon}
              </div>
              <h3 className="font-display text-xl text-[#FDFBF7] mb-1 leading-tight">{s.title}</h3>
              <p className="font-telugu text-sm text-[#D4AF37] mb-3">{s.te}</p>
              <p className="font-body text-sm text-[#A3B1A7] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
