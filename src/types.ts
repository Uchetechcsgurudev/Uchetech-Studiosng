export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  tools: string[];
  challenge: string;
  solution: string;
  description: string;
  tags: string[];
  caseStudyUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  imageUrl: string;
  result: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarUrl: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  alt: string;
}
