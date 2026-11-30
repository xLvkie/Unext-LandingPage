import React from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { FeaturesSection } from "@/sections/FeaturesSection";
import { FinalCtaSection } from "@/sections/FinalCtaSection";
import { HeroSection } from "@/sections/HeroSection";
import { RolesSection } from "@/sections/RolesSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { VisionSection } from "@/sections/VisionSection";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A] antialiased selection:bg-[#274DEA]/15 selection:text-[#1E3BB8]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <VisionSection />
        <FeaturesSection />
        <RolesSection />
        <TestimonialsSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
