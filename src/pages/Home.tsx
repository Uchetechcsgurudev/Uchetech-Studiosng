import React from 'react';
import { Hero } from '../components/Hero';
import { Agitation } from '../components/Agitation';
import { Founder } from '../components/Founder';
import { CurrentBuild } from '../components/CurrentBuild';
import { CaseStudies } from '../components/CaseStudies';
import { Testimonials } from '../components/Testimonials';
import { ProjectConfigurator } from '../components/ProjectConfigurator';
import { TrustLogos } from '../components/TrustLogos';
import { Process } from '../components/Process';
import { FAQ } from '../components/FAQ';
import { SEO } from '../components/SEO';

export const Home = () => {
  return (
    <>
      <SEO 
        title="Uchetech Studiosng | Engineering Digital Success"
        description="Engineering digital success for Event Planners, Wedding Planners, Fashion Brands, and Educational SMEs through branding, development, and event management infrastructure."
        keywords="Uchetech Studiosng, Event Management Infrastructure, Event CRM Project, Event Planners CRM, digital agency Nigeria, web development, branding, business growth, SMEs"
      />
      <Hero />
      <TrustLogos />
      <Agitation />
      <Founder />
      <CurrentBuild />
      <Process />
      <CaseStudies />
      <Testimonials />
      <FAQ />
      <ProjectConfigurator />
    </>
  );
};
