import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Users, Zap, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';

export const Academy = () => {
  const courses = [
    {
      title: 'AI for Business Growth',
      duration: '4 Weeks',
      level: 'Beginner to Intermediate',
      description: 'Learn how to leverage ChatGPT, Midjourney, and automation tools to 10x your business productivity.',
      icon: Zap
    },
    {
      title: 'Visual Identity Mastery',
      duration: '6 Weeks',
      level: 'Intermediate',
      description: 'A deep dive into brand strategy, typography, and professional design principles for non-designers.',
      icon: BookOpen
    },
    {
      title: 'Digital Asset Engineering',
      duration: '8 Weeks',
      level: 'Advanced',
      description: 'Learn the Uchetech framework for building high-converting websites and scalable digital systems.',
      icon: GraduationCap
    }
  ];

  return (
    <div className="pt-32">
      <SEO 
        title="Academy | Master Future Skills"
        description="Join Uchetech Academy to learn AI for business growth, visual identity mastery, and digital asset engineering from industry experts."
        keywords="Uchetech Academy, AI business training, brand strategy course, digital asset engineering, learn web development Nigeria"
      />
      <section className="py-20 bg-brand-dark text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <GraduationCap size={600} className="translate-x-1/2 -translate-y-1/4" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="inline-block bg-brand-blue/20 text-brand-blue px-4 py-1 rounded-full text-sm font-bold mb-6">
              Uchetech Academy
            </div>
            <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight">
              Master the Skills of the <span className="text-brand-blue">Future</span>.
            </h1>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              We don't just build systems; we train the people who run them. Join our academy to learn engineering-first principles in design, AI, and business growth.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#courses" className="bg-brand-blue text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-brand-dark transition-all">
                Explore Courses
              </a>
              <div className="flex items-center gap-3 text-gray-400">
                <Users size={24} />
                <span className="font-semibold">500+ Students Trained</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="courses" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-6">Available Programs</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose a path that aligns with your business goals and personal growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-[32px] shadow-xl hover:shadow-2xl transition-all border border-gray-100 group"
              >
                <div className="w-14 h-14 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:scale-110 transition-transform">
                  <course.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{course.title}</h3>
                <div className="flex gap-4 mb-6 text-sm font-bold text-gray-400">
                  <span>{course.duration}</span>
                  <span>•</span>
                  <span>{course.level}</span>
                </div>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {course.description}
                </p>
                <button className="flex items-center gap-2 font-bold text-brand-blue hover:gap-4 transition-all">
                  Learn More <ArrowRight size={20} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-brand-blue rounded-[40px] p-12 md:p-20 text-white flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Ready to start your journey?</h2>
              <p className="text-xl text-white/80 mb-0">
                Join our next cohort and learn directly from industry experts. Limited slots available for the 2026 session.
              </p>
            </div>
            <a 
              href="https://wa.me/2347040996704?text=I%20want%20to%20enroll%20in%20Uchetech%20Academy" 
              className="bg-white text-brand-blue px-12 py-6 rounded-full text-xl font-black shadow-2xl hover:bg-brand-dark hover:text-white transition-all whitespace-nowrap"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
