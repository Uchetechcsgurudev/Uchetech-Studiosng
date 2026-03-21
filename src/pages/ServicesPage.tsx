import React from 'react';
import { Services } from '../components/Services';
import { SEO } from '../components/SEO';

export const ServicesPage = () => {
  return (
    <>
      <SEO 
        title="Our Services | Uchetech Studiosng"
        description="Explore our range of digital services including branding, front-end development, and strategic consulting engineered for scale."
      />
      <div className="pt-20">
        <Services />
      </div>
    </>
  );
};
