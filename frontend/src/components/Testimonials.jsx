import React from "react";
import { Quote } from "lucide-react";
import { TESTI } from "@/constants/testIds";

const testimonials = [
  {
    name: "Sandeep K.",
    role: "Loyal Customer",
    text: "Hands down the most authentic dum biryani I've had in years. The aroma when you open the box — pure Hyderabad.",
    stars: 5,
  },
  {
    name: "Priya R.",
    role: "Birthday Order",
    text: "Ordered 25 plates for my dad's birthday. Everyone asked which restaurant. Said it was a small cloud kitchen. Nobody believed me.",
    stars: 5,
  },
  {
    name: "Imran S.",
    role: "Weekly Regular",
    text: "Genuine Hyderabadi taste, fresh ghee, fresh chicken. They don't cut corners. Worth every rupee.",
    stars: 5,
  },
];

export const Testimonials = () => {
  return (
    <section data-testid={TESTI.section} className="py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <div className="ornate-divider mb-6 max-w-xs mx-auto">
            <span className="text-xs uppercase tracking-[0.5em]">Voices</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-[#FDFBF7] mb-3">
            Stories From the Table
          </h2>
          <p className="font-telugu text-xl text-[#D4AF37]">మా కస్టమర్ల అభిప్రాయాలు</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              data-testid={TESTI.card(i)}
              className={`relative p-8 bg-[#112116] border border-[#23392A] hover-lift fade-up fade-up-delay-${(i % 4) + 1}`}
            >
              <Quote size={32} className="text-[#D4AF37]/30 mb-5" />
              <p className="font-body text-base text-[#FDFBF7] leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between pt-5 border-t border-[#23392A]">
                <div>
                  <p className="font-display text-lg text-[#FDFBF7]">{t.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#A3B1A7]">{t.role}</p>
                </div>
                <div className="flex gap-0.5 text-[#D4AF37]">
                  {Array.from({ length: t.stars }).map((_, idx) => (
                    <span key={idx}>★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
