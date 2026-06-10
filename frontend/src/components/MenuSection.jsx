import React, { useEffect, useState } from "react";
import axios from "axios";
import { MENU } from "@/constants/testIds";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const MenuSection = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API}/menu`)
      .then((r) => setItems(r.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="menu" data-testid={MENU.section} className="py-24 lg:py-32 px-6 lg:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 max-w-2xl">
          <div className="ornate-divider mb-6 max-w-xs">
            <span className="text-xs uppercase tracking-[0.5em]">Royal Menu</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl text-gold-gradient italic mb-3">
            Our Signatures
          </h2>
          <p className="font-telugu text-xl text-[#A3B1A7] mb-4">మా ప్రత్యేకతలు</p>
          <p className="font-body text-[#A3B1A7] max-w-xl leading-relaxed">
            Each plate is dum-cooked slowly over coal, sealed with dough — the way real
            Hyderabadi biryani has been made for generations.
          </p>
        </div>

        {loading ? (
          <p className="text-[#A3B1A7]">Loading menu…</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item, idx) => (
              <article
                key={item.id}
                data-testid={MENU.card(item.id)}
                className={`group bg-[#112116] border border-[#23392A] hover-lift fade-up fade-up-delay-${(idx % 4) + 1} flex flex-col`}
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name_en}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A130D] via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {item.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] uppercase tracking-[0.25em] bg-[#0A130D]/80 text-[#D4AF37] border border-[#D4AF37]/40 px-2 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <h3 className="font-display text-2xl text-[#FDFBF7] leading-tight mb-1">{item.name_en}</h3>
                  <p className="font-telugu text-base text-[#D4AF37] mb-4">{item.name_te}</p>
                  <p className="font-body text-sm text-[#A3B1A7] leading-relaxed mb-6 flex-1">
                    {item.description}
                  </p>

                  <div className="flex items-end justify-between pt-4 border-t border-[#23392A]">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[#A3B1A7]">Per Plate</p>
                      <p className="font-display text-3xl text-gold-gradient">₹{item.price_per_plate}</p>
                    </div>
                    <a
                      href="#order"
                      data-testid={MENU.orderBtn(item.id)}
                      className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] border-b border-[#D4AF37] pb-1 hover:text-[#EDC64B] hover:border-[#EDC64B] transition-colors"
                    >
                      Order →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
