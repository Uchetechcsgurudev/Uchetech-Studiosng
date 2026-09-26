import { Project, Service, Testimonial, GalleryItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'educore',
    title: 'EduCore — Offline Education & LMS Platform',
    tags: ['EdTech', 'LMS', 'CBT Engine', 'AI Learning', 'On-Premise'],
    description: 'A self-hosted on-premise education platform designed for schools, learning centres and organizations needing reliable learning resources, computerized mock examinations, LMS tools and intelligent learning assistance on their local network without internet dependency.',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1200',
    category: 'web-development',
    challenge: 'Enabling uninterrupted digital education and zero-latency CBT examinations in schools with intermittent internet and costly bandwidth.',
    solution: 'Engineered an on-premise local server platform featuring full LMS curricula, interactive CBT mock tests with instant grading, an offline resource library, and EduCore AI tutor.',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Local Server', 'Recharts'],
    website: '/portfolio/educore'
  },
  {
    id: 'stockflow-pro',
    title: 'StockFlow Pro — Inventory & Point-of-Sale System',
    tags: ['POS System', 'Inventory Management', 'SME ERP', 'Invoicing', 'Analytics'],
    description: 'A modern, enterprise-grade business management and point-of-sale platform engineered for Nigerian SMEs to track inventory in real time, process multi-tender sales (Cash, Card, Transfer), generate instant thermal receipts and manage customer credit.',
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&q=80&w=1200',
    category: 'web-development',
    challenge: 'Eliminating stock shrinkage, manual billing errors, and slow cashier checkouts across fast-paced SME retail operations.',
    solution: 'Built a touch-friendly POS terminal, real-time inventory tracking with low-stock alerts, professional printable receipts & invoices in NGN (₦), and P&L financial analytics.',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'POS Architecture', 'Analytics'],
    website: '/portfolio/stockflow'
  },
  {
    id: 'genius-child',
    title: 'Genius Child Academy',
    tags: ['EdTech', 'Branding', 'Web Dev'],
    description: 'A comprehensive digital ecosystem empowering parents and educators. We engineered a resource-rich platform for early childhood development, featuring interactive tools and a vibrant community library.',
    imageUrl: 'https://i.ibb.co/YFKZPjJH/IMG-20250716-WA0023-removebg-preview.png',
    category: 'brand-identity',
    challenge: 'Creating a visual language that speaks to both children\'s wonder and parents\' trust.',
    solution: 'Developed a vibrant, friendly identity with a robust digital library for educational resources.',
    tools: ['Adobe Illustrator', 'Figma', 'Next.js']
  },
  {
    id: 'md-care',
    title: 'MD CARE Agency',
    tags: ['Healthcare', 'Service Design'],
    description: 'We developed a professional digital presence for MD CARE, focusing on trust, accessibility, and seamless service coordination for healthcare staffing and care management.',
    imageUrl: 'https://i.ibb.co/C3nH78Np/MD-CARE12143.png',
    category: 'brand-identity',
    challenge: 'Communicating reliability and empathy in a high-stakes healthcare environment.',
    solution: 'A clean, professional brand system with a focus on user-centric service coordination.',
    tools: ['Figma', 'Adobe Photoshop']
  },
  {
    id: 'nurture-future',
    title: 'Nurture Future',
    tags: ['Non-Profit', 'Social Impact'],
    description: 'A brand identity and digital platform designed to amplify social impact. We created a visual system that communicates hope, growth, and sustainable community development.',
    imageUrl: 'https://i.ibb.co/60gqCZZC/Whats-App-Image-2025-08-16-at-11-58-10-PM.jpg',
    category: 'brand-identity',
    challenge: 'Designing a brand that resonates with global donors while remaining local in impact.',
    solution: 'A visual system centered on growth, using organic shapes and a hopeful color palette.',
    tools: ['Adobe Illustrator', 'Corel Draw']
  },
  {
    id: 'kay-tech',
    title: 'Kay Tech',
    tags: ['Tech', 'Software Solutions'],
    description: 'Engineering excellence for a rising tech powerhouse. We delivered a modern, high-performance web experience that showcases their cutting-edge software and hardware solutions.',
    imageUrl: 'https://i.ibb.co/NgRqmr0c/Screenshot-20250817-001950.png',
    category: 'brand-identity',
    challenge: 'Positioning a local tech firm as a global competitor through high-end design.',
    solution: 'A sleek, tech-forward identity with a high-performance digital showcase.',
    tools: ['Figma', 'VS Code', 'React']
  },
  {
    id: 'deheritage',
    title: 'Deheritage Brand Identity',
    tags: ['Events', 'Luxury Branding'],
    description: 'A premium visual identity system for Deheritage, focusing on cultural legacy and modern elegance.',
    imageUrl: 'https://i.ibb.co/bjX7RXg3/DGER-removebg-preview.png',
    category: 'brand-identity',
    challenge: 'Creating a timeless mark that resonates with heritage while appearing contemporary.',
    solution: 'Developed a sophisticated logo and color palette that balances tradition with modern design principles.',
    tools: ['Adobe Illustrator', 'Figma']
  },
  {
    id: 'privacy-masters',
    title: 'Privacy Masters Limited',
    tags: ['Branding', 'Data Privacy'],
    description: 'Corporate identity design for a leading data privacy and security firm.',
    imageUrl: 'https://i.ibb.co/vx4XBfRw/dzrgrgffvz.png',
    category: 'brand-identity',
    challenge: 'Communicating trust, security, and professional authority through visual design.',
    solution: 'Utilized bold typography and a secure color scheme to establish a strong market presence.',
    tools: ['Illustrator', 'CorelDraw']
  },
  {
    id: 'logo-1',
    title: 'Modern Tech Logo',
    tags: ['Logo', 'Minimalist'],
    description: 'A sleek, modern logo for a tech startup.',
    imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    category: 'logo-design',
    challenge: 'Simplifying complex tech concepts into a single, memorable mark.',
    solution: 'A minimalist geometric icon that represents connectivity and speed.',
    tools: ['Adobe Illustrator', 'Figma']
  },
  {
    id: 'flyer-1',
    title: 'Event Flyer',
    tags: ['Flyer', 'Event'],
    description: 'Vibrant flyer for a music festival.',
    imageUrl: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&q=80&w=800',
    category: 'flyer-design',
    challenge: 'Capturing the energy of a live music event in a static medium.',
    solution: 'Used high-contrast colors and dynamic typography to create a sense of rhythm.',
    tools: ['Photoshop', 'InDesign']
  },
  {
    id: 'ppt-1',
    title: 'Business Presentation',
    tags: ['PowerPoint', 'Corporate'],
    description: 'Professional PowerPoint design for a corporate pitch.',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
    category: 'powerpoint-design',
    challenge: 'Presenting dense data in a way that is engaging and easy to digest.',
    solution: 'A clean, modular slide system with custom data visualizations.',
    tools: ['PowerPoint', 'Illustrator']
  },
  {
    id: 'profile-1',
    title: 'Company Profile',
    tags: ['Print', 'Branding'],
    description: 'Elegant company profile design for a real estate firm.',
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&q=80&w=800',
    category: 'company-profile',
    challenge: 'Establishing a sense of luxury and permanence for a property developer.',
    solution: 'A high-end editorial layout with premium photography and refined typography.',
    tools: ['InDesign', 'Photoshop']
  },
  {
    id: 'proposal-1',
    title: 'Project Proposal',
    tags: ['Document', 'Professional'],
    description: 'Winning project proposal design for a construction company.',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800',
    category: 'proposal-work',
    challenge: 'Creating a document that is both technically detailed and visually persuasive.',
    solution: 'A structured, professional layout that highlights key milestones and expertise.',
    tools: ['InDesign', 'Word']
  },
  {
    id: 'flyer-2',
    title: 'Product Launch Flyer',
    tags: ['Flyer', 'Marketing'],
    description: 'Sleek flyer design for a new smartphone launch.',
    imageUrl: 'https://images.unsplash.com/photo-1626785774625-ddc7c82a1e5e?auto=format&fit=crop&q=80&w=800',
    category: 'flyer-design',
    challenge: 'Highlighting key product features without cluttering the design.',
    solution: 'A minimalist approach focusing on the product\'s sleek form and core benefits.',
    tools: ['Photoshop', 'Illustrator']
  },
  {
    id: 'logo-2',
    title: 'Eco-Friendly Logo',
    tags: ['Logo', 'Green'],
    description: 'Organic logo design for a sustainable fashion brand.',
    imageUrl: 'https://images.unsplash.com/photo-1572044162444-ad60f128bde7?auto=format&fit=crop&q=80&w=800',
    category: 'logo-design',
    challenge: 'Avoiding eco-clichés while still communicating sustainability.',
    solution: 'An abstract mark inspired by natural growth patterns and circularity.',
    tools: ['Adobe Illustrator']
  },
  {
    id: 'ppt-2',
    title: 'Investor Pitch Deck',
    tags: ['PowerPoint', 'Startup'],
    description: 'High-impact presentation for a Series A funding round.',
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800',
    category: 'powerpoint-design',
    challenge: 'Telling a compelling growth story that justifies a high valuation.',
    solution: 'A narrative-driven deck with clear, high-impact data visualizations.',
    tools: ['PowerPoint', 'Figma']
  },
  {
    id: 'profile-2',
    title: 'Annual Report',
    tags: ['Print', 'Corporate'],
    description: 'Comprehensive annual report design for a multinational corporation.',
    imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
    category: 'company-profile',
    challenge: 'Organizing complex financial data into a readable and brand-aligned document.',
    solution: 'A clean, grid-based layout with clear hierarchy and consistent branding.',
    tools: ['InDesign', 'Excel']
  },
  {
    id: 'genius-child-web-project',
    title: 'The Genius Child Academy Website',
    tags: ['Web Development', 'Education', 'Next.js'],
    description: 'A comprehensive digital ecosystem for early childhood development.',
    imageUrl: 'https://i.ibb.co/YFKZPjJH/IMG-20250716-WA0023-removebg-preview.png',
    category: 'web-development',
    challenge: 'Building a complex educational portal that remains intuitive for busy parents.',
    solution: 'A high-performance Next.js application with a custom CMS for resource management.',
    tools: ['Next.js', 'Tailwind CSS', 'Figma']
  },
  {
    id: 'fezgee-fashion-web-project',
    title: 'Fezgee Fashion Academy Website',
    tags: ['Web Development', 'Fashion', 'React'],
    description: 'A modern platform for fashion education and showcase.',
    imageUrl: 'https://i.ibb.co/rGCGk8tp/480281551-1245641393739590-8295610538218086732-n.jpg',
    category: 'web-development',
    challenge: 'Showcasing high-fashion aesthetics while maintaining fast load times.',
    solution: 'A visually rich but optimized React platform with seamless navigation.',
    tools: ['React', 'Framer Motion', 'Tailwind CSS']
  },
  {
    id: 'fosea-web-project',
    title: 'FOSEA Website',
    tags: ['Web Development', 'Sustainability', 'Environment'],
    description: 'Pioneers of Sustainable Planet - A digital platform for environmental advocacy.',
    imageUrl: 'https://i.ibb.co/RktmWX7X/logof-1.png',
    category: 'web-development',
    challenge: 'Creating an impactful digital presence for environmental advocacy.',
    solution: 'A clean, nature-inspired design with robust content management for advocacy news.',
    tools: ['WordPress', 'PHP', 'Custom CSS']
  },
  {
    id: 'jamanda-web-project',
    title: 'JAMANDA LUXURY HUB',
    tags: ['Web Development', 'Beauty', 'Luxury'],
    description: 'We created a space where beauty meets relaxation, and every client is treated like royalty.',
    imageUrl: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=800',
    category: 'web-development',
    challenge: 'Translating an in-person luxury experience into a digital interface.',
    solution: 'A high-end, minimalist web experience with integrated booking systems.',
    tools: ['React', 'Tailwind CSS', 'Figma']
  },
  {
    id: 'greenhouse-travels',
    title: 'Greenhouse Travels & Logistics Website',
    tags: ['Web Development', 'Travels & Logistics', 'React'],
    description: 'A premium, high-performance web platform for Greenhouse Travels and Logistics Ltd, showcasing their global travel bookings, visa assistance, corporate tours, and seamless logistic solutions.',
    imageUrl: 'https://i.ibb.co/Vcpj0N1n/thenwoin.webp',
    category: 'web-development',
    challenge: 'Creating an intuitive logistics tracking structure and travel ticket reservation experience.',
    solution: 'Designed and engineered a hyper-interactive, premium, mobile-responsive Web App integrated with real-time consultation pathways.',
    tools: ['React', 'Vite', 'Tailwind CSS', 'Figma'],
    website: 'https://green-house-t-l.vercel.app'
  },
  {
    id: 'lentimorgan-travels',
    title: 'Lentimorgan Travels',
    tags: ['Branding', 'Travel', 'Identity'],
    description: 'A premium brand identity for a global travel logistics firm. We engineered a visual system that communicates reliability, global reach, and seamless travel experiences.',
    imageUrl: 'https://i.ibb.co/3ywSpfR7/LENTIMORGAN-page-0001.jpg',
    category: 'brand-identity',
    challenge: 'Developing a trustworthy visual language for a high-stakes international travel brand.',
    solution: 'A sophisticated brand system with a focus on clarity, trust, and professional authority.',
    tools: ['Adobe Illustrator', 'Corel Draw', 'Figma']
  },
  {
    id: 'melisstorez',
    title: 'Melisstorez',
    tags: ['Branding', 'Retail', 'Fashion'],
    description: 'Modern retail identity for a growing fashion brand. We created a vibrant and memorable visual system that resonates with a style-conscious audience.',
    imageUrl: 'https://i.ibb.co/21WjSk00/melisstorez-page-0001.jpg',
    category: 'brand-identity',
    challenge: 'Creating a stand-out retail brand in a highly competitive fashion market.',
    solution: 'A bold, elegant identity system that balances modern aesthetics with retail functionality.',
    tools: ['Adobe Illustrator', 'Photoshop']
  },
  {
    id: 'earthic-energy',
    title: 'Earthic Energy Ltd',
    tags: ['Branding', 'Energy', 'Sustainability'],
    description: 'A robust corporate identity for a sustainable energy pioneer. We engineered a visual language that reflects innovation, reliability, and environmental stewardship.',
    imageUrl: 'https://i.ibb.co/23m9rsLw/EARTHIC-ENERGY-page-0001.jpg',
    category: 'brand-identity',
    challenge: 'Positioning a sustainable energy firm as a modern, high-tech engineering leader.',
    solution: 'A clean, tech-forward brand system centered on innovation and sustainability.',
    tools: ['Figma', 'Adobe Illustrator', 'Corel Draw']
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

export const LENTIMORGAN_GALLERY: GalleryItem[] = [
  { id: 'l1', imageUrl: 'https://i.ibb.co/3ywSpfR7/LENTIMORGAN-page-0001.jpg', alt: 'Lentimorgan Page 1' },
  { id: 'l2', imageUrl: 'https://i.ibb.co/RkyJqChm/LENTIMORGAN-page-0002.jpg', alt: 'Lentimorgan Page 2' },
  { id: 'l3', imageUrl: 'https://i.ibb.co/wFWF19sZ/LENTIMORGAN-page-0003.jpg', alt: 'Lentimorgan Page 3' },
  { id: 'l4', imageUrl: 'https://i.ibb.co/pvggMBHm/LENTIMORGAN-page-0007.jpg', alt: 'Lentimorgan Page 4' },
  { id: 'l5', imageUrl: 'https://i.ibb.co/ns71cpjs/LENTIMORGAN-page-0008.jpg', alt: 'Lentimorgan Page 5' },
  { id: 'l6', imageUrl: 'https://i.ibb.co/VYZQ08w0/LENTIMORGAN-page-0009.jpg', alt: 'Lentimorgan Page 6' },
  { id: 'l7', imageUrl: 'https://i.ibb.co/WpFk2v4n/LENTIMORGAN-page-0011.jpg', alt: 'Lentimorgan Page 7' },
  { id: 'l8', imageUrl: 'https://i.ibb.co/1YmwqS0g/LENTIMORGAN-page-0012.jpg', alt: 'Lentimorgan Page 8' },
];

export const MELISSTOREZ_GALLERY: GalleryItem[] = [
  { id: 'm1', imageUrl: 'https://i.ibb.co/21WjSk00/melisstorez-page-0001.jpg', alt: 'Melisstorez Page 1' },
  { id: 'm2', imageUrl: 'https://i.ibb.co/LhN5RktR/melisstorez-page-0002.jpg', alt: 'Melisstorez Page 2' },
  { id: 'm3', imageUrl: 'https://i.ibb.co/yFq2d5t8/melisstorez-page-0003.jpg', alt: 'Melisstorez Page 3' },
  { id: 'm4', imageUrl: 'https://i.ibb.co/SwsKrcrP/melisstorez-page-0004.jpg', alt: 'Melisstorez Page 4' },
  { id: 'm5', imageUrl: 'https://i.ibb.co/0VWR6hgx/melisstorez-page-0005.jpg', alt: 'Melisstorez Page 5' },
  { id: 'm6', imageUrl: 'https://i.ibb.co/ksGsNscz/melisstorez-page-0006.jpg', alt: 'Melisstorez Page 6' },
];

export const EARTHIC_ENERGY_GALLERY: GalleryItem[] = [
  { id: 'e1', imageUrl: 'https://i.ibb.co/23m9rsLw/EARTHIC-ENERGY-page-0001.jpg', alt: 'Earthic Energy Page 1' },
  { id: 'e2', imageUrl: 'https://i.ibb.co/zTmMkQ5C/EARTHIC-ENERGY-page-0002.jpg', alt: 'Earthic Energy Page 2' },
  { id: 'e3', imageUrl: 'https://i.ibb.co/yFpG4Rc3/EARTHIC-ENERGY-page-0003.jpg', alt: 'Earthic Energy Page 3' },
  { id: 'e4', imageUrl: 'https://i.ibb.co/zVvfNyC4/EARTHIC-ENERGY-page-0005.jpg', alt: 'Earthic Energy Page 4' },
  { id: 'e5', imageUrl: 'https://i.ibb.co/vvTjSnyK/EARTHIC-ENERGY-page-0009.jpg', alt: 'Earthic Energy Page 5' },
];

export const PORTFOLIO_CATEGORIES = [
  { id: 'brand-identity', title: 'Brand Identity Engineering' },
  { id: 'logo-design', title: 'Logo Engineering' },
  { id: 'flyer-design', title: 'Flyer Engineering' },
  { id: 'powerpoint-design', title: 'Power Point Engineering' },
  { id: 'company-profile', title: 'Company Profile Engineering' },
  { id: 'proposal-work', title: 'Proposal Work' },
  { id: 'web-development', title: 'Web Development' },
];

export const SKILLS = [
  'Logo Engineering', 'Branding', 'Video editing', 'Social media engineering',
  'Flyer engineering', 'Music or movie posters', 'Event souvenir engineering',
  'Web Engineering', 'Web Applications', 'Software Development'
];

export const BIO = `I am a passionate and dedicated Engineering Partner with 7+ years of professional experience, specializing in creating visually compelling and strategically engineered solutions for businesses, organizations, and companies.

Over the years, I've had the privilege of helping multiple brands and startups elevate their presence with systems that not only stand out but also boost engagement and increase sales through robust engineering.

Every project I take on is approached with a commitment to delivering high-quality, impactful results, with meticulous attention to detail and refined aesthetics backed by engineering principles.

I thrive on transforming complex ideas into clear, engaging digital solutions, whether through branding, strategic identity, or full-scale web applications and software systems.`;

export const USER_INFO = {
  name: 'Ikechukwu Uche Jemimah',
  title: 'Founder & Lead Software Developer',
  imageUrl: 'https://i.ibb.co/pBNXymTD/643924675-2121597138655956-2305447218069450719-n.jpg',
  yearsOfExperience: '7+'
};

export const TOOLS = [
  { name: 'Corel Draw', proficiency: 95 },
  { name: 'Photoshop', proficiency: 85 },
  { name: 'Adobe Illustrator', proficiency: 70 },
  { name: 'Figma', proficiency: 90 },
  { name: 'VS Code', proficiency: 85 },
  { name: 'WordPress', proficiency: 90 },
  { name: 'AI Tools', proficiency: 90 },
];

export const CONTACT_INFO = {
  email: 'ikechukwu.jemimah@gmail.com',
  phone: '07040996704',
  instagram: '@uchetech_studiosng'
};

export const WEB_DEVELOPMENT_CLIENTS = [
  {
    id: 'genius-child-web',
    title: 'THE GENIUS CHILD ACADEMY',
    logoUrl: 'https://i.ibb.co/YFKZPjJH/IMG-20250716-WA0023-removebg-preview.png',
    website: 'https://thegeniuschild.com',
    description: 'A comprehensive digital ecosystem for early childhood development.'
  },
  {
    id: 'fezgee-fashion-web',
    title: 'FEZGEE FASHION ACADEMY',
    logoUrl: 'https://i.ibb.co/rGCGk8tp/480281551-1245641393739590-8295610538218086732-n.jpg',
    website: 'https://fezgeefashions-academy.vercel.app/',
    description: 'A modern platform for fashion education and showcase.'
  },
  {
    id: 'fosea-web',
    title: 'FOSEA - Pioneers of Sustainable Planet',
    logoUrl: 'https://i.ibb.co/RktmWX7X/logof-1.png',
    website: 'https://fosea.com.ng',
    description: 'A digital platform dedicated to environmental sustainability and advocacy.'
  },
  {
    id: 'jamanda-web',
    title: 'JAMANDA LUXURY HUB',
    logoUrl: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=200',
    website: 'https://jamanda.vercel.app',
    description: 'A space where beauty meets relaxation, and every client is treated like royalty.'
  },
  {
    id: 'greenhouse-travels-web',
    title: 'GREENHOUSE TRAVELS & LOGISTICS LTD',
    logoUrl: 'https://i.ibb.co/Vcpj0N1n/thenwoin.webp',
    website: 'https://green-house-t-l.vercel.app',
    description: 'A premium, high-performance web platform for global travel bookings, visa support, and seamless logistics services.'
  }
];
