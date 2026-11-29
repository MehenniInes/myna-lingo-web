"use client";

import { useEffect } from "react";
import "@/components/home/landing.css";
import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import LearningModes from "@/components/home/LearningModes";
import HowItWorks from "@/components/home/HowItWorks";
import LiveSessions from "@/components/home/LiveSessions";
import FeaturedLanguages from "@/components/home/FeaturedLanguages";
import FeaturedTeachers from "@/components/home/FeaturedTeachers";
import ForTeachers from "@/components/home/ForTeachers";
import PodcastSection from "@/components/home/PodcastSection";
import Benefits from "@/components/home/Benefits";
import CreditsSection from "@/components/home/CreditsSection";
import Testimonials from "@/components/home/Testimonials";
import FaqPreview from "@/components/home/FaqPreview";
import FinalCta from "@/components/home/FinalCta";
import Footer from "@/components/home/Footer";

export default function Home() {
  // Scroll reveal: adds "in-view" to every [data-reveal] element when it appears
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".lp [data-reveal]");

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const timer = window.setTimeout(() => {
      nodes.forEach((n) => observer.observe(n));
    }, 40);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="lp">
      <Navbar />
      <main>
        <Hero />
        <LearningModes />
        <HowItWorks />
        <LiveSessions />
        <FeaturedLanguages />
        <FeaturedTeachers />
        <ForTeachers />
        <PodcastSection />
        <Benefits />
        <CreditsSection />
        <Testimonials />
        <FaqPreview />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}