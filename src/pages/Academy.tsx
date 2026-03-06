import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Users, Zap, ArrowRight } from 'lucide-react';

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
    <div className="pt-32 bg-brand-cream text-brand-dark min-h-screen selection:bg-brand-blue selection:text-white">
      {/* Atmospheric Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-blue/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-gold/5 blur-[120px] rounded-full" />
      </div>

      <section className="py-20 relative z-10 overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-dark/5 border border-brand-dark/10 backdrop-blur-md text-xs font-mono uppercase tracking-widest mb-8">
              <span className="w-2 h-2 bg-brand-blue rounded-full animate-pulse" />
              Uchetech_Academy // 2026_Cohort
            </div>
            <h1 className="text-7xl md:text-9xl font-serif italic leading-[0.9] mb-12 tracking-tighter">
              Master the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-gold">Future_Skills.</span>
            </h1>
            <p className="text-xl md:text-2xl text-brand-dark/60 font-serif italic leading-relaxed mb-12 max-w-2xl">
              "We don't just build systems; we train the people who run them. Join our academy to learn engineering-first principles in design, AI, and business growth."
            </p>
            <div className="flex flex-wrap gap-6">
              <a href="#courses" className="px-12 py-5 bg-brand-dark text-white rounded-full font-bold hover:bg-brand-blue transition-all shadow-2xl shadow-black/10">
                Explore_Curriculum
              </a>
              <div className="flex items-center gap-4 px-8 py-5 rounded-full bg-brand-dark/5 border border-brand-dark/10 backdrop-blur-md">
                <Users size={20} className="text-brand-blue" />
                <span className="font-mono text-xs uppercase tracking-widest">500+_Alumni</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="courses" className="py-32 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-20 border-b border-brand-dark/10 pb-8">
            <h2 className="text-5xl font-black uppercase tracking-tighter">Core_Programs</h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">01_Curriculum</span>
          </div>

          <div className="grid md:grid-cols-3 gap-1">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group p-12 bg-white border border-brand-dark/5 hover:bg-brand-dark hover:text-white transition-all duration-500"
              >
                <div className="w-16 h-16 border border-current rounded-full flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                  <course.icon size={32} />
                </div>
                <h3 className="text-4xl font-bold uppercase tracking-tighter mb-6">{course.title}</h3>
                <div className="flex gap-4 mb-8 font-mono text-[10px] uppercase tracking-widest opacity-60">
                  <span>{course.duration}</span>
                  <span>//</span>
                  <span>{course.level}</span>
                </div>
                <p className="font-serif italic text-lg leading-relaxed mb-12 opacity-70 group-hover:opacity-100">
                  {course.description}
                </p>
                <button className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] border-b border-current pb-2">
                  View_Details <ArrowRight size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-48 relative z-10">
        <div className="container mx-auto px-6">
          <div className="relative p-20 md:p-32 overflow-hidden rounded-[60px] border border-brand-dark/10 bg-white text-center">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-blue/5 to-transparent opacity-30" />
            </div>
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-6xl md:text-8xl font-serif italic mb-12 tracking-tighter">Ready to start your journey?</h2>
              <p className="text-xl text-brand-dark/60 font-serif italic mb-16">
                "Join our next cohort and learn directly from industry experts. Limited slots available for the 2026 session."
              </p>
              <a 
                href="https://wa.me/2347040996704?text=I%20want%20to%20enroll%20in%20Uchetech%20Academy" 
                className="inline-block bg-brand-dark text-white px-16 py-8 rounded-full text-2xl font-black hover:bg-brand-blue transition-all shadow-2xl shadow-black/20"
              >
                Enroll_Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
