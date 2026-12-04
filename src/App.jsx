import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SingleQuestionsSection } from './components/SingleQuestionsSection';
import { MethodsSection } from './components/MethodsSection';
import { PersonalMethodsSection } from './components/PersonalMethodsSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SingleQuestionsSection />
        <MethodsSection />
        <PersonalMethodsSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
