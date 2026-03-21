import React from 'react';
import { Services } from '../components/Services';
import { SEO } from '../components/SEO';

export const ServicesPage = () => {
  return (
    <>
      <SEO 
        title="Our Services | Uchetech Studiosng"
        description="Explore our range of digital services including branding, front-end development, and strategic consulting engineered for scale."
        keywords="digital services, branding Nigeria, web development, growth strategy, business automation, content marketing"
      />
      <div className="pt-20">
        <Services />
      </div>
    </>
  );
};
