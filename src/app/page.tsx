"use client";

import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import LiveLessons from "@/components/home/LiveLessons";
import CallGames from "@/components/home/CallGames";
import PodcastSection from "@/components/home/PodcastSection";
import FeaturedLanguages from "@/components/home/FeaturedLanguages";
import FeaturedTeachers from "@/components/home/FeaturedTeachers";
import Benefits from "@/components/home/Benefits";
import CreditsSection from "@/components/home/CreditsSection";
import FaqPreview from "@/components/home/FaqPreview";
import TeacherCta from "@/components/home/TeacherCta";
import FinalCta from "@/components/home/FinalCta";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <HowItWorks />
      <LiveLessons />
      <CallGames />
      <PodcastSection />
      <FeaturedLanguages />
      <FeaturedTeachers />
      <Benefits />
      <CreditsSection />
      <FaqPreview />
      <TeacherCta />
      <FinalCta />
      <Footer />
    </main>
  );
}