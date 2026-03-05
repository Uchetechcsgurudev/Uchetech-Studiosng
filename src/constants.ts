import { Project, Service, Testimonial, GalleryItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'genius-child',
    title: 'Genius Child Academy',
    tags: ['EdTech', 'Branding', 'Web Dev'],
    description: 'A comprehensive digital ecosystem empowering parents and educators. We engineered a resource-rich platform for early childhood development, featuring interactive tools and a vibrant community library.',
    imageUrl: 'https://i.ibb.co/YFKZPjJH/IMG-20250716-WA0023-removebg-preview.png',
  },
  {
    id: 'md-care',
    title: 'MD CARE Agency',
    tags: ['Healthcare', 'Service Design'],
    description: 'We developed a professional digital presence for MD CARE, focusing on trust, accessibility, and seamless service coordination for healthcare staffing and care management.',
    imageUrl: 'https://i.ibb.co/C3nH78Np/MD-CARE12143.png',
  },
  {
    id: 'nurture-future',
    title: 'Nurture Future',
    tags: ['Non-Profit', 'Social Impact'],
    description: 'A brand identity and digital platform designed to amplify social impact. We created a visual system that communicates hope, growth, and sustainable community development.',
    imageUrl: 'https://i.ibb.co/60gqCZZC/Whats-App-Image-2025-08-16-at-11-58-10-PM.jpg',
  },
  {
    id: 'kay-tech',
    title: 'Kay Tech',
    tags: ['Tech', 'Software Solutions'],
    description: 'Engineering excellence for a rising tech powerhouse. We delivered a modern, high-performance web experience that showcases their cutting-edge software and hardware solutions.',
    imageUrl: 'https://i.ibb.co/NgRqmr0c/Screenshot-20250817-001950.png',
  },
  {
    id: 'deheritage',
    title: 'Deheritage Event',
    tags: ['Events', 'Luxury Branding'],
    description: 'Visual identity and digital management for premium event planning. We created an elegant brand system that reflects sophistication and flawless execution.',
    imageUrl: 'https://i.ibb.co/bjX7RXg3/DGER-removebg-preview.png',
  }
];

export const SERVICES: Service[] = [
  {
    id: 'visual-identity',
    title: 'Visual Identity',
    description: 'We craft memorable brands that stand out in crowded markets and build instant trust.',
    icon: 'Pen',
    features: [
      'Custom logo design & brand mark variations',
      'Full color palette, typography system & guidelines',
      'Marketing collateral (business cards, social templates)',
      'Brand strategy & positioning workshop'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&q=80&w=800',
    result: 'A cohesive, professional identity that attracts premium clients.'
  },
  {
    id: 'frontend-dev',
    title: 'Front-end Development',
    description: 'We build lightning-fast, beautiful, and fully responsive digital experiences.',
    icon: 'Code',
    features: [
      'Custom-coded websites (React, Next.js)',
      'Mobile-first & pixel-perfect design implementation',
      'Performance optimization & SEO foundations',
      'E-commerce integrations & CMS setup'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800',
    result: 'Websites that load in under 2 seconds and convert visitors into customers.'
  },
  {
    id: 'growth-strategy',
    title: 'Growth Strategy',
    description: 'We help you turn traffic into revenue with data-driven consulting and training.',
    icon: 'ChartLine',
    features: [
      'Digital marketing roadmap & funnel design',
      'AI tools training for your team (ChatGPT, automation)',
      'Analytics setup & monthly performance reporting',
      'Conversion rate optimization audits'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda536ad0a?auto=format&fit=crop&q=80&w=800',
    result: 'Sustainable systems that scale your business without burning cash on ads.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Adaeze Okonkwo',
    role: 'Founder & CEO',
    company: 'Violets Naturals',
    content: 'Working with Uchetech Studiosng was a game-changer. They didn\'t just redesign our brand—they understood our vision for premium organic beauty and translated it perfectly. Our online sales jumped 45% within 3 months of launch!',
    avatarUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200',
    rating: 5
  },
  {
    id: '2',
    name: 'Parent Review',
    role: 'Genius Parent',
    company: 'TheGeniusChild Academy',
    content: 'Since using the Genius Starter Kit, my son now wakes up asking for his morning affirmations. It’s transformed our routine — and our relationship. This is the kind of parenting support I never knew I needed.',
    avatarUrl: 'https://i.ibb.co/DJRQM3S/Whats-App-Image-2025-07-14-at-3-49-43-PM-removebg-preview-110x104.png',
    rating: 5
  }
];

export const IDENTITY_GALLERY: GalleryItem[] = [
  { id: 'i1', imageUrl: 'https://i.ibb.co/QF4GJkNx/sdfeerfefrfefa.png', alt: 'Brand Identity 1' },
  { id: 'i2', imageUrl: 'https://i.ibb.co/v4s83JwV/sdweferg.png', alt: 'Brand Identity 2' },
  { id: 'i3', imageUrl: 'https://i.ibb.co/SDw5tk8p/sdwetf.png', alt: 'Brand Identity 3' },
  { id: 'i4', imageUrl: 'https://i.ibb.co/W4HjsPrQ/sweddde.png', alt: 'Brand Identity 4' },
  { id: 'i5', imageUrl: 'https://i.ibb.co/3Y1kPBRt/sdxsd.png', alt: 'Brand Identity 5' },
  { id: 'i6', imageUrl: 'https://i.ibb.co/N2QQD897/sdfeerer.png', alt: 'Brand Identity 6' },
];

export const WEBAPP_GALLERY: GalleryItem[] = [
  { id: 'w1', imageUrl: 'https://i.ibb.co/nqt2cqPX/fgxnhxfg.png', alt: 'Web Design 1' },
  { id: 'w2', imageUrl: 'https://i.ibb.co/vx4XBfRw/dzrgrgffvz.png', alt: 'Web Design 2' },
  { id: 'w3', imageUrl: 'https://i.ibb.co/rRbw2FyV/fssbffg.png', alt: 'Web Design 3' },
  { id: 'w4', imageUrl: 'https://i.ibb.co/JWgcjR1v/gtestgs.png', alt: 'Web Design 4' },
  { id: 'w5', imageUrl: 'https://i.ibb.co/ynKc5zhJ/eddw4fffffff.png', alt: 'Web Design 5' },
  { id: 'w6', imageUrl: 'https://i.ibb.co/219b7LYm/s4rfewer.png', alt: 'Web Design 6' },
];
