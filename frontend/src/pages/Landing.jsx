import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { HowToOrder } from "@/components/HowToOrder";
import { About } from "@/components/About";
import { OrderForm } from "@/components/OrderForm";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

export default function Landing() {
  return (
    <div className="bg-[#0A130D] min-h-screen text-[#FDFBF7]">
      <Navbar />
      <Hero />
      <MenuSection />
      <HowToOrder />
      <About />
      <OrderForm />
      <Testimonials />
      <Footer />
    </div>
  );
}
