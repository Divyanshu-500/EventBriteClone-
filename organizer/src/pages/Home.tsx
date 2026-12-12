import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CreatorSpotlight from '../components/CreatorSpotlight';
import TrendsInsights from '../components/TrendsInsights';
import PublishEvents from '../components/PublishEvents';
import Footer from '../components/Footer';
import GrowEventfully from '../components/GrowEventfully';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <CreatorSpotlight />
        <TrendsInsights />
        <PublishEvents />
        <GrowEventfully />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
