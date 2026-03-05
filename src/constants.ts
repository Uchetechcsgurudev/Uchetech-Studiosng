import { Project, Service, Testimonial, GalleryItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'violets',
    title: 'Violets Naturals',
    tags: ['E-Commerce', 'Web Dev'],
    description: 'We engineered a custom e-commerce experience for this organic beauty brand. Features include seamless payment integration, inventory management, and a clean, trust-building aesthetic.',
    imageUrl: 'https://i.ibb.co/jvVD8MnZ/Screenshot-23.png',
  },
  {
    id: 'genius',
    title: 'TheGeniusChild Academy',
    tags: ['Corporate', 'Education'],
    description: 'A powerful educational platform built to bridge the gap between parents and learning. We focused on accessibility, speed, and a structure that communicates authority and care.',
    imageUrl: 'https://i.ibb.co/zV2VXsj9/Screenshot-24.png',
  },
  {
    id: 'belle',
    title: 'Belle Cravings',
    tags: ['Branding', 'Luxury'],
    description: 'Visual identity for a private chef service. We moved away from generic food icons to create a brand system that whispers luxury, taste, and exclusivity.',
    imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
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
    imageUrl: 'https://assets.justinmind.com/wp-content/uploads/2020/04/mood-board-example-digital.png',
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
    imageUrl: 'https://designshack.net/wp-content/uploads/Psd-Web-Showcase-Mockup.jpg',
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
    imageUrl: 'https://ppcexpo.com/blog/wp-content/uploads/2024/10/business-growth-chart-main.jpg',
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
    name: 'Dr. Chidi Eze',
    role: 'Director',
    company: 'TheGeniusChild Academy',
    content: 'The platform Uchetech Studiosng built for our academy is fast, intuitive, and professional. Parents love it, enrollment inquiries have doubled, and we finally have a digital presence that matches our reputation for excellence.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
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
