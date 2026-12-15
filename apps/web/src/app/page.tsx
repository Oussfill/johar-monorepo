"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { UpcomingEditions } from "@/components/UpcomingEditions";
import { AudienceSplit } from "@/components/AudienceSplit";
import { StatsBar } from "@/components/StatsBar";
import { WhyAttendPillars } from "@/components/WhyAttendPillars";
import { CategoriesAndTech } from "@/components/CategoriesAndTech";
import { SideEvents } from "@/components/SideEvents";
import { NewsletterBanner } from "@/components/NewsletterBanner";
import { SustainabilitySection } from "@/components/SustainabilitySection";
import { SupportersStrip } from "@/components/SupportersStrip";
import { Footer } from "@/components/Footer";
import { ActionModal, ModalIntent } from "@/components/ActionModal";

export default function HomePage() {
  const [modalIntent, setModalIntent] = useState<ModalIntent>(null);
  const [modalContext, setModalContext] = useState<string | undefined>(
    undefined
  );

  const handleOpenModal = (intent: ModalIntent, contextTitle?: string) => {
    setModalIntent(intent);
    setModalContext(contextTitle);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#232323]">
      <Navbar onOpenModal={handleOpenModal} />

      <main className="flex-1">
        <HeroSection onOpenModal={handleOpenModal} />
        <UpcomingEditions onOpenModal={handleOpenModal} />
        <AudienceSplit onOpenModal={handleOpenModal} />
        <StatsBar />
        <WhyAttendPillars />
        <CategoriesAndTech />
        <SideEvents onOpenModal={handleOpenModal} />
        <NewsletterBanner />
        <SustainabilitySection />
        <SupportersStrip />
      </main>

      <Footer />

      <ActionModal
        intent={modalIntent}
        contextTitle={modalContext}
        onClose={() => {
          setModalIntent(null);
          setModalContext(undefined);
        }}
      />
    </div>
  );
}
