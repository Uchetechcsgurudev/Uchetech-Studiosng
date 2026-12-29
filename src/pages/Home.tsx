import React from 'react';
import { Hero } from '../components/Hero';
import { Agitation } from '../components/Agitation';
import { Founder } from '../components/Founder';
import { CurrentBuild } from '../components/CurrentBuild';
import { Services } from '../components/Services';import { CaseStudies } from '../components/CaseStudies';
import { Testimonials } from '../components/Testimonials';
import { ProjectConfigurator } from '../components/ProjectConfigurator';
import { TrustLogos } from '../components/TrustLogos';
import { Process } from '../components/Process';
import { FAQ } from '../components/FAQ';
import { SEO } from '../components/SEO';
import { AuditMagnet } from '../components/AuditMagnet';
import { IntroVideo } from '../components/IntroVideo';
import { Ecosystem } from '../components/Ecosystem';

export const Home = () => {
  return (
    <>
      <SEO 
        title="Uchetech Studios | Website Designer in Abuja | Web Design Company Nigeria"
        description="Uchetech Studios is a web design and technology company in Abuja helping businesses, churches, schools and organizations build professional websites, software, brands and AI-powered solutions."
        keywords="Web Design Abuja, Website Designer in Abuja, Web Design Company Nigeria, Software Development Abuja, Branding Abuja, AI Solutions Nigeria, Uchetech Studios"
        url="https://www.uchetechstudiosng.com.ng/"
      />
      <Hero />
      <TrustLogos />
      <Services />
      <CaseStudies />
      <Agitation />
      <Process />
      <IntroVideo />      <Testimonials />      <AuditMagnet />
      <Founder />
      <CurrentBuild />      <Ecosystem />
      <FAQ />
      <ProjectConfigurator />
    </>
  );
};
