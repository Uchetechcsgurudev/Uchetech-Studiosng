import { Project, Service, Testimonial, GalleryItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'lentimorgan-1',
    title: 'Brand Identity Design for Lentimorgan Travels',
    tags: ['Branding', 'Travel', 'Identity'],
    description: 'Complete brand identity design for Lentimorgan Travels, showcasing the core visual elements and brand story.',
    imageUrl: 'https://i.ibb.co/3ywSpfR7/LENTIMORGAN-page-0001.jpg',
    category: 'brand-identity'
  },
  {
    id: 'lentimorgan-2',
    title: 'Brand Identity Design for Lentimorgan Travels',
    tags: ['Branding', 'Travel', 'Identity'],
    description: 'Brand identity elements and visual language for Lentimorgan Travels.',
    imageUrl: 'https://i.ibb.co/RkyJqChm/LENTIMORGAN-page-0002.jpg',
    category: 'brand-identity'
  },
  {
    id: 'lentimorgan-3',
    title: 'Brand Identity Design for Lentimorgan Travels',
    tags: ['Branding', 'Travel', 'Identity'],
    description: 'Logo applications and brand collateral for Lentimorgan Travels.',
    imageUrl: 'https://i.ibb.co/wFWF19sZ/LENTIMORGAN-page-0003.jpg',
    category: 'brand-identity'
  },
  {
    id: 'lentimorgan-7',
    title: 'Brand Identity Design for Lentimorgan Travels',
    tags: ['Branding', 'Travel', 'Identity'],
    description: 'Brand guidelines and stationery design for Lentimorgan Travels.',
    imageUrl: 'https://i.ibb.co/pvggMBHm/LENTIMORGAN-page-0007.jpg',
    category: 'brand-identity'
  },
  {
    id: 'lentimorgan-8',
    title: 'Brand Identity Design for Lentimorgan Travels',
    tags: ['Branding', 'Travel', 'Identity'],
    description: 'Marketing materials and brand touchpoints for Lentimorgan Travels.',
    imageUrl: 'https://i.ibb.co/ns71cpjs/LENTIMORGAN-page-0008.jpg',
    category: 'brand-identity'
  },
  {
    id: 'lentimorgan-9',
    title: 'Brand Identity Design for Lentimorgan Travels',
    tags: ['Branding', 'Travel', 'Identity'],
    description: 'Digital brand presence and social media assets for Lentimorgan Travels.',
    imageUrl: 'https://i.ibb.co/VYZQ08w0/LENTIMORGAN-page-0009.jpg',
    category: 'brand-identity'
  },
  {
    id: 'lentimorgan-11',
    title: 'Brand Identity Design for Lentimorgan Travels',
    tags: ['Branding', 'Travel', 'Identity'],
    description: 'Brand identity system and visual consistency for Lentimorgan Travels.',
    imageUrl: 'https://i.ibb.co/WpFk2v4n/LENTIMORGAN-page-0011.jpg',
    category: 'brand-identity'
  },
  {
    id: 'lentimorgan-12',
    title: 'Brand Identity Design for Lentimorgan Travels',
    tags: ['Branding', 'Travel', 'Identity'],
    description: 'Final brand identity presentation and implementation for Lentimorgan Travels.',
    imageUrl: 'https://i.ibb.co/1YmwqS0g/LENTIMORGAN-page-0012.jpg',
    category: 'brand-identity'
  },
  {
    id: 'genius-child',
    title: 'Genius Child Academy',
    tags: ['EdTech', 'Branding', 'Web Dev'],
    description: 'A comprehensive digital ecosystem empowering parents and educators. We engineered a resource-rich platform for early childhood development, featuring interactive tools and a vibrant community library.',
    imageUrl: 'https://i.ibb.co/YFKZPjJH/IMG-20250716-WA0023-removebg-preview.png',
    category: 'brand-identity'
  },
  {
    id: 'md-care',
    title: 'MD CARE Agency',
    tags: ['Healthcare', 'Service Design'],
    description: 'We developed a professional digital presence for MD CARE, focusing on trust, accessibility, and seamless service coordination for healthcare staffing and care management.',
    imageUrl: 'https://i.ibb.co/C3nH78Np/MD-CARE12143.png',
    category: 'brand-identity'
  },
  {
    id: 'nurture-future',
    title: 'Nurture Future',
    tags: ['Non-Profit', 'Social Impact'],
    description: 'A brand identity and digital platform designed to amplify social impact. We created a visual system that communicates hope, growth, and sustainable community development.',
    imageUrl: 'https://i.ibb.co/60gqCZZC/Whats-App-Image-2025-08-16-at-11-58-10-PM.jpg',
    category: 'brand-identity'
  },
  {
    id: 'kay-tech',
    title: 'Kay Tech',
    tags: ['Tech', 'Software Solutions'],
    description: 'Engineering excellence for a rising tech powerhouse. We delivered a modern, high-performance web experience that showcases their cutting-edge software and hardware solutions.',
    imageUrl: 'https://i.ibb.co/NgRqmr0c/Screenshot-20250817-001950.png',
    category: 'brand-identity'
  },
  {
    id: 'deheritage',
    title: 'Deheritage Event',
    tags: ['Events', 'Luxury Branding'],
    description: 'Visual identity and digital management for premium event planning. We created an elegant brand system that reflects sophistication and flawless execution.',
    imageUrl: 'https://i.ibb.co/bjX7RXg3/DGER-removebg-preview.png',
    category: 'brand-identity'
  },
  {
    id: 'logo-1',
    title: 'Modern Tech Logo',
    tags: ['Logo', 'Minimalist'],
    description: 'A sleek, modern logo for a tech startup.',
    imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    category: 'logo-design'
  },
  {
    id: 'flyer-1',
    title: 'Event Flyer',
    tags: ['Flyer', 'Event'],
    description: 'Vibrant flyer for a music festival.',
    imageUrl: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&q=80&w=800',
    category: 'flyer-design'
  },
  {
    id: 'ppt-1',
    title: 'Business Presentation',
    tags: ['PowerPoint', 'Corporate'],
    description: 'Professional PowerPoint design for a corporate pitch.',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
    category: 'powerpoint-design'
  },
  {
    id: 'profile-1',
    title: 'Company Profile',
    tags: ['Print', 'Branding'],
    description: 'Elegant company profile design for a real estate firm.',
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&q=80&w=800',
    category: 'company-profile'
  },
  {
    id: 'proposal-1',
    title: 'Project Proposal',
    tags: ['Document', 'Professional'],
    description: 'Winning project proposal design for a construction company.',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800',
    category: 'proposal-work'
  },
  {
    id: 'flyer-2',
    title: 'Product Launch Flyer',
    tags: ['Flyer', 'Marketing'],
    description: 'Sleek flyer design for a new smartphone launch.',
    imageUrl: 'https://images.unsplash.com/photo-1626785774625-ddc7c82a1e5e?auto=format&fit=crop&q=80&w=800',
    category: 'flyer-design'
  },
  {
    id: 'logo-2',
    title: 'Eco-Friendly Logo',
    tags: ['Logo', 'Green'],
    description: 'Organic logo design for a sustainable fashion brand.',
    imageUrl: 'https://images.unsplash.com/photo-1572044162444-ad60f128bde7?auto=format&fit=crop&q=80&w=800',
    category: 'logo-design'
  },
  {
    id: 'ppt-2',
    title: 'Investor Pitch Deck',
    tags: ['PowerPoint', 'Startup'],
    description: 'High-impact presentation for a Series A funding round.',
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800',
    category: 'powerpoint-design'
  },
  {
    id: 'profile-2',
    title: 'Annual Report',
    tags: ['Print', 'Corporate'],
    description: 'Comprehensive annual report design for a multinational corporation.',
    imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
    category: 'company-profile'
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

export const PORTFOLIO_CATEGORIES = [
  { id: 'brand-identity', title: 'Brand Identity Design' },
  { id: 'logo-design', title: 'Logo Design' },
  { id: 'flyer-design', title: 'Flyer Design' },
  { id: 'powerpoint-design', title: 'Power Point Design' },
  { id: 'company-profile', title: 'Company Profile Design' },
  { id: 'proposal-work', title: 'Proposal Work' },
];

export const SKILLS = [
  'Logo design', 'Branding', 'Video editing', 'Social media designs',
  'Flyer designs', 'Music or movie posters', 'Event souvenir designs',
  'Web Design', 'Web Applications', 'Software Development'
];

export const BIO = `I am a passionate and dedicated graphic and web designer with 7+ years of professional experience, specializing in creating visually compelling and strategically effective designs and tools for businesses, organizations, and companies.

Over the years, I've had the privilege of helping multiple brands and startups elevate their presence with designs that not only stand out but also boost engagement and increase sales.

Every project I take on is approached with a commitment to delivering high-quality, impactful results, with meticulous attention to detail and refined aesthetics.

I thrive on transforming complex ideas into clear, engaging visual solutions, whether through branding, logo design, social media content or web applications and softwares.`;

export const USER_INFO = {
  name: 'Ikechukwu Uche Jemimah',
  title: 'Graphic & Web Designer',
  imageUrl: 'https://i.ibb.co/pBNXymTD/643924675-2121597138655956-2305447218069450719-n.jpg',
  yearsOfExperience: '7+'
};

export const TOOLS = [
  { name: 'Corel Draw', proficiency: 95 },
  { name: 'Photoshop', proficiency: 85 },
  { name: 'Adobe Illustrator', proficiency: 70 },
  { name: 'Figma', proficiency: 90 },
  { name: 'VS Code', proficiency: 85 },
  { name: 'AI Tools', proficiency: 90 },
];

export const CONTACT_INFO = {
  email: 'ikechukwu.jemimah@gmail.com',
  phone: '07040996704',
  instagram: '@uchetech_studiosng'
};
