import React from 'react';
import { Hero } from '../components/Hero';
import { Agitation } from '../components/Agitation';
import { Services } from '../components/Services';
import { Ecosystem } from '../components/Ecosystem';
import { MegaOffer } from '../components/MegaOffer';
import { CaseStudies } from '../components/CaseStudies';
import { Testimonials } from '../components/Testimonials';
import { Founder } from '../components/Founder';
import { Contact } from '../components/Contact';

export const Home = () => {
  return (
    <>
      <Hero />
      <Agitation />
      <Services />
      <Ecosystem />
      <MegaOffer />
      <CaseStudies />
      <Testimonials />
      <Founder />
      <Contact />
    </>
  );
};
