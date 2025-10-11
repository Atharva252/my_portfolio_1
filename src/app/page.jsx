"use client";

import React from "react";
import Hero from "@/components/home/Hero";
import Skills3D from "@/components/home/Skills3D";
import ProjectsSections from "@/components/home/ProjectsSections";
import AboutHero from "@/components/about/AboutHero";
import ProfileSection from "@/components/about/ProfileSection";
import Education from "@/components/about/Education";
import Journey from "@/components/about/Journey";
import ContactForm from "@/components/contact/ContactForm";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <section id="hero">
        <Hero />
      </section>

      <section id="skills" className="py-20">
        <Skills3D />
      </section>

      <section id="projects" className="py-20">
        <ProjectsSections />
      </section>

      <section id="about" className="py-20">
        <AboutHero />
        <ProfileSection />
        <Education />
        <Journey />
      </section>

      <section id="contact" className="py-20">
        <ContactForm />
      </section>
    </main>
  );
}
