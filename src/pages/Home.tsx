import React from 'react';
import { Hero } from '../components/Hero';
import { Agitation } from '../components/Agitation';
import { CaseStudies } from '../components/CaseStudies';
import { Testimonials } from '../components/Testimonials';
import { ProjectConfigurator } from '../components/ProjectConfigurator';
import { SEO } from '../components/SEO';

export const Home = () => {
  return (
    <>
      <SEO 
        title="Uchetech Studiosng | Engineering Digital Success"
        description="Engineering digital success for Wedding Planners, Fashion Brands, and Educational SMEs through branding, development, and strategic growth."
      />
      <Hero />
      <Agitation />
      <CaseStudies />
      <Testimonials />
      <ProjectConfigurator />
    </>
  );
};
