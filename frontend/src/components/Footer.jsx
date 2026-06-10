import React from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin, Mail, Clock } from "lucide-react";
import { FOOTER } from "@/constants/testIds";

export const Footer = () => {
  return (
    <footer
      id="contact"
      data-testid={FOOTER.root}
      className="bg-[#08100B] border-t border-[#23392A] pt-20 pb-10 px-6 lg:px-12 relative"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-full border border-[#D4AF37]/60 flex items-center justify-center text-[#D4AF37] font-display text-3xl">
              R
            </div>
            <div>
              <p className="font-display text-3xl text-gold-gradient italic leading-none">Roshan</p>
              <p className="text-xs uppercase tracking-[0.3em] text-[#A3B1A7] mt-1">Dum Biryani</p>
            </div>
          </div>
          <p className="font-telugu text-base text-[#D4AF37] mb-3">
            లక్కిరెడ్డిపల్లి  •  హైదరాబాదీ చికెన్ దమ్ బిర్యానీ
          </p>
          <p className="font-body text-sm text-[#A3B1A7] leading-relaxed max-w-md">
            A royal cloud kitchen serving authentic, slow-dum-cooked Hyderabadi biryani —
            cooked fresh, served hot, delivered to your door.
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-5">Reach Us</p>
          <ul className="space-y-4 font-body text-sm text-[#FDFBF7]">
            <li className="flex items-start gap-3">
              <Phone size={16} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
              <a href="tel:8919673150" data-testid={FOOTER.callLink} className="hover:text-[#D4AF37]">
                8919673150
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle size={16} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
              <a
                href="https://wa.me/918919673150"
                target="_blank"
                rel="noreferrer"
                data-testid={FOOTER.whatsapp}
                className="hover:text-[#D4AF37]"
              >
                WhatsApp Chat
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
              <span className="text-[#A3B1A7]">Lakkireddipalli, Hyderabad, Telangana</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={16} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
              <span className="text-[#A3B1A7]">orders@roshanbiryani.in</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-5">Kitchen Hours</p>
          <ul className="space-y-3 font-body text-sm">
            <li className="flex items-center justify-between text-[#FDFBF7]">
              <span className="flex items-center gap-2"><Clock size={14} className="text-[#D4AF37]" /> Lunch</span>
              <span className="text-[#A3B1A7]">11:30 AM — 3:30 PM</span>
            </li>
            <li className="flex items-center justify-between text-[#FDFBF7]">
              <span className="flex items-center gap-2"><Clock size={14} className="text-[#D4AF37]" /> Dinner</span>
              <span className="text-[#A3B1A7]">6:30 PM — 10:30 PM</span>
            </li>
            <li className="flex items-center justify-between text-[#A3B1A7] pt-3 mt-3 border-t border-[#23392A]">
              <span>Order Advance Notice</span>
              <span className="text-[#D4AF37]">2 Hours</span>
            </li>
            <li className="flex items-center justify-between text-[#A3B1A7]">
              <span>Minimum Order</span>
              <span className="text-[#D4AF37]">5 Plates</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#23392A] flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#A3B1A7] tracking-wide">
          © {new Date().getFullYear()} Roshan Dum Biryani. All rights reserved.
        </p>
        <Link
          to="/admin"
          data-testid={FOOTER.adminLink}
          className="text-[10px] uppercase tracking-[0.3em] text-[#A3B1A7]/50 hover:text-[#D4AF37]"
        >
          Kitchen Dashboard →
        </Link>
      </div>
    </footer>
  );
};
