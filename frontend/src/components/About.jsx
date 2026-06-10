import React from "react";
import { ABOUT } from "@/constants/testIds";
import { Flame, Leaf, ShieldCheck, Sparkles } from "lucide-react";

const traits = [
  { icon: <Flame size={20} />, title: "Slow Dum on Coal", te: "దమ్ లో వండినది", desc: "Sealed pot, gentle coal heat — every grain absorbs the aroma." },
  { icon: <Leaf size={20} />, title: "Hand-Pounded Spices", te: "నాణ్యమైన పదార్థాలు", desc: "21 whole spices, hand-pounded fresh every morning." },
  { icon: <ShieldCheck size={20} />, title: "Hygiene Certified", te: "శుభ్రత మా ప్రాధాన్యత", desc: "Strict FSSAI-grade kitchen, gloved staff, sanitised surfaces." },
  { icon: <Sparkles size={20} />, title: "Premium Chicken", te: "ప్రీమియం చికెన్", desc: "Tender, hand-cut, farm-fresh — never frozen." },
];

export const About = () => {
  return (
    <section id="about" data-testid={ABOUT.section} className="py-24 lg:py-32 px-6 lg:px-12 relative">
      <div
        className="absolute right-0 top-0 w-1/2 h-full opacity-10 bg-no-repeat bg-right bg-cover pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1633881614907-8587c9b93c2f?crop=entropy&cs=srgb&fm=jpg&q=85')",
        }}
      />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start relative">
        <div className="lg:col-span-5">
          <div className="ornate-divider mb-6 max-w-xs">
            <span className="text-xs uppercase tracking-[0.5em]">Our Craft</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-[#FDFBF7] leading-[1.05] mb-4">
            Biryani is not cooked.
            <br />
            <span className="italic text-gold-gradient">It is performed.</span>
          </h2>
          <p className="font-telugu text-lg text-[#D4AF37] mb-6">
            మా బిర్యానీ — తాజాగా, రుచికరంగా, ఆరోగ్యంగా
          </p>
          <p className="font-body text-base text-[#A3B1A7] leading-relaxed mb-6">
            From soaking the basmati to sealing the handi with dough — every gesture
            follows the original Hyderabadi method that has been perfected over generations.
            We refuse to compromise on time, on ingredients, or on hygiene.
          </p>
          <p className="font-body text-base text-[#A3B1A7] leading-relaxed">
            Roshan Dum Biryani is a small, family-run cloud kitchen in Lakkireddipalli.
            We don&apos;t run a restaurant — we run a craft, one handi at a time.
          </p>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
          {traits.map((t, i) => (
            <div key={t.title} className={`p-7 bg-[#112116] border border-[#23392A] hover-lift fade-up fade-up-delay-${(i % 4) + 1}`}>
              <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-4">
                {t.icon}
              </div>
              <h3 className="font-display text-2xl text-[#FDFBF7] mb-1">{t.title}</h3>
              <p className="font-telugu text-sm text-[#D4AF37] mb-3">{t.te}</p>
              <p className="font-body text-sm text-[#A3B1A7] leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
