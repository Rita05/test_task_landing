import React from 'react';
import './App.css';

//components
import { Header } from './features/Header/Header';
import { BannerSection } from './features/BannerSection/ui/BannerSection';
import { AboutSection } from './features/AboutSection/ui/AboutSection';
import { ValuesSection } from './features/ValuesSection/ui/ValuesSection';
import { InfrastructureSection } from './features/InfrastructureSection/ui/InfrastructureSection';
import { ApplicationsSection } from './features/ApplicationsSection/ui/ApplicationsSection';
import { LivePostsSection } from './features/LivePostsSection/ui/LivePostsSection';
import { AnswersSection } from './features/AnswersSection/ui/AnswersSection';
import { InterviewSection } from './features/InterviewSection/ui/InterviewSection';

export const App = () => {
  return (
    <>
      <Header />
      <BannerSection />
      <AboutSection />
      <ValuesSection />
      <InfrastructureSection />
      <LivePostsSection />
      <ApplicationsSection />
      <AnswersSection />
      <InterviewSection />
    </>
  );
}

