"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { IntroCurtain } from "@/components/layout/IntroCurtain";
import { Navbar } from "@/components/layout/Navbar";
import { PacmanScrollRunner } from "@/components/layout/PacmanScrollRunner";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { BlueprintsSection } from "@/components/sections/BlueprintsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ResumeModal } from "@/components/modals/ResumeModal";
import { CommandPalette } from "@/components/modals/CommandPalette";
import { Toast } from "@/components/ui/Toast";

export default function HomePage() {
  const [introKey, setIntroKey] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2400);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    showToast("Email copied to clipboard");
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setCmdOpen(false);
        setResumeOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const cmdActions = [
    { label: "01 / Architecture Blueprints", action: () => { window.location.hash = "#blueprints"; } },
    { label: "02 / IEEE Research Charts", action: () => { window.location.hash = "#research"; } },
    { label: "03 / Stack Radar & Coursework", action: () => { window.location.hash = "#skills"; } },
    { label: "04 / Leadership, IP & Certs", action: () => { window.location.hash = "#journey"; } },
    { label: "05 / Contact Studio", action: () => { window.location.hash = "#contact"; } },
    { label: "Open Quick Résumé", action: () => setResumeOpen(true) },
    { label: "Replay Intro Animation", action: () => setIntroKey((k) => k + 1) },
    { label: "Copy Email Address", action: copyEmail },
  ];

  return (
    <>
      <IntroCurtain runKey={introKey} />

      <Navbar
        onReplayIntro={() => setIntroKey((k) => k + 1)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <main id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blush-100/80 blur-3xl float-slow" />
        <div className="pointer-events-none absolute top-32 -right-24 w-80 h-80 rounded-full bg-matcha-100/85 blur-3xl float-delay" />

        <HeroSection onOpenResume={() => setResumeOpen(true)} onCopyEmail={copyEmail} />
        <BlueprintsSection />
        <ResearchSection />
        <SkillsSection />
        <JourneySection />
        <ContactSection onCopyEmail={copyEmail} onToast={showToast} />
      </main>

      <Footer />
      <PacmanScrollRunner onBoost={showToast} />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} onCopyEmail={copyEmail} />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} actions={cmdActions} />
      <Toast message={toastMsg} />
    </>
  );
}
