import React from 'react';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const POSTS = [
  {
    id: 4,
    title: 'Bridging the Gap in Event Logistics: The Event CRM Project',
    excerpt: 'Current Build: How we are pioneering event management infrastructure with zero-friction intake, instant response loops, and automated trigger sequences.',
    date: 'August 18, 2026',
    author: 'Engr. Ikechukwu Uche Jemimah',
    category: 'Event Tech & CRM',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 1,
    title: 'How to Scale Your SME in 2026: A Digital Roadmap',
    excerpt: 'Discover the essential digital tools and strategies that are helping Nigerian SMEs double their revenue this year.',
    date: 'March 20, 2026',
    author: 'Engr. Ikechukwu',
    category: 'Growth Strategy',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    title: 'Branding for Wedding Planners: Building Instant Trust',
    excerpt: 'Why visual identity is the secret weapon for high-end wedding planners looking to attract premium clients.',
    date: 'March 15, 2026',
    author: 'Engr. Ikechukwu',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    title: 'The Future of Web Development: Beyond Just a Website',
    excerpt: 'How progressive web apps and AI integration are redefining what it means to have an online presence.',
    date: 'March 10, 2026',
    author: 'Engr. Ikechukwu',
    category: 'Engineering',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'
  }
];

export const Blog = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <SEO 
        title="Insights & Strategies | Uchetech Studiosng" 
        description="Expert insights on digital engineering, branding, and growth strategies for ambitious SMEs."
      />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 text-brand-blue font-bold uppercase tracking-widest text-sm mb-4">
            <BookOpen size={16} /> Knowledge Hub
          </div>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Insights & <span className="text-brand-blue">Strategies</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            We share our expertise to help you navigate the digital landscape and engineer your success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[16/10] rounded-[40px] overflow-hidden mb-8 shadow-xl">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-md text-brand-dark px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-6 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-brand-blue" />
                  {post.date}
                </div>
                <div className="flex items-center gap-2">
                  <User size={14} className="text-brand-blue" />
                  {post.author}
                </div>
              </div>
              
              <h2 className="text-2xl font-bold mb-4 group-hover:text-brand-blue transition-colors leading-tight">
                {post.title}
              </h2>
              <p className="text-gray-500 mb-8 line-clamp-2 leading-relaxed">
                {post.excerpt}
              </p>
              
              <Link 
                to={`/blog/${post.id}`}
                className="inline-flex items-center gap-2 text-brand-dark font-black uppercase tracking-widest text-sm hover:text-brand-blue transition-colors group/link"
              >
                Read Full Insight
                <ArrowRight size={18} className="group-hover/link:translate-x-2 transition-transform" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};
