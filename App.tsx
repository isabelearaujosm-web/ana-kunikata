import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Benefits } from './components/Benefits';
import { About } from './components/About';
import { Services } from './components/Services';
import { Courses } from './components/Courses';
import { VideoGallery } from './components/VideoGallery';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <About />
        <Services />
        <Courses />
        <VideoGallery />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
