import React from 'react';
import HeroCarousel from '../components/HeroCarousel';
import ServicesPreview from '../components/ServicesPreview';
import ContactPreview from '../components/ContactPreview';

const HomePage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Services Preview */}
      <ServicesPreview />

      {/* Contact Preview */}
      <ContactPreview />
    </div>
  );
};

export default HomePage; 