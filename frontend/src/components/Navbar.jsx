import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { NAV } from "@/constants/testIds";

const links = [
  { label: "Menu", href: "#menu", testId: NAV.menuLink },
  { label: "How to Order", href: "#how", testId: NAV.howLink },
  { label: "About", href: "#about", testId: NAV.aboutLink },
  { label: "Contact", href: "#contact", testId: NAV.contactLink },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#0A130D]/75 border-b border-[#23392A]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <a href="#top" data-testid={NAV.logo} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border border-[#D4AF37]/60 flex items-center justify-center text-[#D4AF37] font-display text-2xl leading-none">
            R
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-xl tracking-wide text-gold-gradient">Roshan</span>
            <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#A3B1A7]">Dum Biryani</span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={l.testId}
              className="text-sm uppercase tracking-[0.2em] text-[#A3B1A7] hover:text-[#D4AF37] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/admin"
            data-testid={NAV.adminLink}
            className="text-sm uppercase tracking-[0.2em] text-[#A3B1A7]/60 hover:text-[#D4AF37] transition-colors duration-300"
          >
            Admin
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:8919673150"
            data-testid={NAV.callBtn}
            className="flex items-center gap-2 text-sm text-[#FDFBF7] hover:text-[#D4AF37] transition-colors"
          >
            <Phone size={16} className="text-[#D4AF37]" />
            <span className="font-body">8919673150</span>
          </a>
          <a
            href="#order"
            data-testid={NAV.orderBtn}
            className="bg-[#D4AF37] text-[#0A130D] font-semibold uppercase tracking-[0.2em] text-xs px-6 py-3 hover:bg-[#EDC64B] transition-colors duration-300"
          >
            Place Order
          </a>
        </div>

        <button
          className="lg:hidden text-[#D4AF37]"
          onClick={() => setOpen((s) => !s)}
          data-testid={NAV.mobileToggle}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#23392A] bg-[#0A130D]">
          <div className="flex flex-col px-6 py-6 gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-[#A3B1A7] hover:text-[#D4AF37]"
              >
                {l.label}
              </a>
            ))}
            <Link to="/admin" onClick={() => setOpen(false)} className="text-sm uppercase tracking-[0.2em] text-[#A3B1A7]/70">
              Admin
            </Link>
            <a href="tel:8919673150" className="text-sm font-body text-[#FDFBF7]">
              <Phone size={14} className="inline mr-2 text-[#D4AF37]" /> 8919673150
            </a>
            <a
              href="#order"
              onClick={() => setOpen(false)}
              className="bg-[#D4AF37] text-[#0A130D] font-semibold uppercase tracking-[0.2em] text-xs px-6 py-3 text-center"
            >
              Place Order
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
