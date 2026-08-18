import React from 'react';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { Calendar, User, ArrowRight, BookOpen, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from './BlogPost';

export const Blog = () => {
  const postsList = Object.values(BLOG_POSTS);

  return (
    <div className="pt-32 pb-24 bg-white text-gray-900">
      <SEO 
        title="Knowledge Hub & Articles | Uchetech Studios" 
        description="Practical insights on web development costs in Nigeria, web design in Abuja, business AI adoption, and branding strategies for ambitious businesses."
        keywords="Web Design Blog Abuja, Website Cost Nigeria, AI for Nigerian Businesses, Branding Nigeria, Uchetech Studios Articles"
        url="https://www.uchetechstudiosng.com.ng/blog"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" }
        ]}
      />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest text-xs mb-4">
            <BookOpen size={16} /> Knowledge Hub & Strategic Insights
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight mb-6">
            Insights & <span className="text-brand-red">Strategies</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Practical insights on web development costs in Nigeria, web design in Abuja, business AI adoption, and branding strategies for ambitious organizations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {postsList.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 hover:bg-white border border-gray-200 hover:border-brand-red/40 rounded-3xl p-6 transition-all hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-sm bg-gray-200">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-dark/90 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-3">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-brand-red" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} className="text-brand-red" />
                    {post.readTime}
                  </div>
                </div>
                
                <h2 className="text-xl font-bold mb-3 text-gray-900 leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <Link 
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-brand-dark font-black uppercase tracking-widest text-xs hover:text-brand-red transition-colors"
                >
                  Read Full Insight
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};
