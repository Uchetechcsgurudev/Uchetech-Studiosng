import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Users, Zap, ArrowRight, Star, Globe, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Counter } from '../components/Counter';

export const Academy = () => {
  const courses = [
    {
      title: 'AI for Business Growth',
      duration: '4 Weeks',
      level: 'Beginner to Intermediate',
      description: 'Learn how to leverage ChatGPT, Midjourney, and automation tools to 10x your business productivity.',
      icon: Zap,
      color: 'bg-brand-red'
    },
    {
      title: 'Visual Identity Mastery',
      duration: '6 Weeks',
      level: 'Intermediate',
      description: 'A deep dive into brand strategy, typography, and professional engineering-led design principles for non-engineers.',
      icon: BookOpen,
      color: 'bg-brand-blue'
    },
    {
      title: 'Digital Asset Engineering',
      duration: '8 Weeks',
      level: 'Advanced',
      description: 'Learn the Uchetech framework for building high-converting websites and scalable digital systems.',
      icon: GraduationCap,
      color: 'bg-brand-dark'
    }
  ];

  return (
    <div className="bg-white text-brand-dark min-h-screen">
      <SEO 
        title="Academy | Master Future Skills"
        description="Join Uchetech Academy to learn AI for business growth, visual identity mastery, and digital asset engineering from industry experts."
        keywords="Uchetech Academy, AI business training, brand strategy course, digital asset engineering, learn web development Nigeria"
      />

      {/* Hero Section - Editorial Style */}
      <section className="pt-32 md:pt-48 pb-20 md:pb-32 relative overflow-hidden bg-brand-dark text-white">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none flex items-center justify-center">
          <span className="text-[40vw] md:text-[30vw] font-black tracking-tighter">ACADEMY</span>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-24 items-end">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-8 md:mb-12">
                <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">2026 Admissions Open</span>
              </div>
              
              <h1 className="text-6xl md:text-[10rem] font-black leading-[0.82] tracking-tighter uppercase mb-12 md:mb-16">
                Master <br />
                <span className="text-brand-red">Future.</span>
              </h1>
              
              <div className="max-w-xl">
                <p className="text-xl md:text-3xl text-gray-400 leading-tight font-medium mb-12">
                  We don't just build systems; we train the people who run them. Join our academy to learn engineering-first principles.
                </p>
                
                <div className="flex flex-wrap gap-8 md:gap-12">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center">
                      <Users size={24} className="text-brand-red md:size-32" />
                    </div>
                    <div>
                      <div className="text-2xl md:text-3xl font-black">
                        <Counter value={500} suffix="+" />
                      </div>
                      <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Alumni</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center">
                      <Star size={24} className="text-brand-red md:size-32" />
                    </div>
                    <div>
                      <div className="text-2xl md:text-3xl font-black">
                        <Counter value={4.9} decimals={1} suffix="/5" />
                      </div>
                      <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/3] bg-white/5 border border-white/10 rounded-[40px] md:rounded-[60px] p-8 md:p-20 flex flex-col justify-center">
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6 md:mb-8 leading-none">
                  The Uchetech <br />Blueprint.
                </h2>
                <p className="text-gray-400 text-base md:text-lg mb-8 md:mb-12 leading-relaxed font-medium">
                  Our curriculum is built on real-world agency experience. You learn the exact frameworks we use to build brands for global clients.
                </p>
                <div className="space-y-4 md:space-y-6">
                  {[
                    { icon: ShieldCheck, text: 'Industry Certified Curriculum' },
                    { icon: Globe, text: 'Global Community Access' },
                    { icon: Zap, text: 'Direct Mentorship' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <item.icon size={18} className="text-brand-red" />
                      <span className="text-[10px] md:text-sm font-black uppercase tracking-widest">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Course Selection - Bento Grid Style */}
      <section id="courses" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
            <div className="max-w-2xl">
              <div className="text-brand-red font-black uppercase tracking-[0.4em] text-[10px] mb-4">Curriculum</div>
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
                Our <span className="text-brand-blue">Programs.</span>
              </h2>
            </div>
            <div className="w-32 h-[1px] bg-gray-100 hidden md:block" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-gray-50 rounded-[40px] md:rounded-[60px] p-8 md:p-16 border border-transparent hover:border-brand-red/20 transition-all duration-700 flex flex-col justify-between min-h-[450px] md:min-h-[500px]"
              >
                <div>
                  <div className={`w-16 h-16 md:w-20 md:h-20 ${course.color} rounded-2xl md:rounded-[30px] flex items-center justify-center text-white mb-8 md:mb-12 shadow-2xl group-hover:scale-110 transition-transform duration-500`}>
                    <course.icon size={28} className="md:size-36" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-4 md:mb-6 leading-none group-hover:text-brand-red transition-colors">
                    {course.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8">
                    <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-gray-400 bg-white px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-gray-100">
                      {course.duration}
                    </span>
                    <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-gray-400 bg-white px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-gray-100">
                      {course.level}
                    </span>
                  </div>
                  <p className="text-gray-500 text-base md:text-lg leading-relaxed font-medium mb-8 md:mb-12">
                    {course.description}
                  </p>
                </div>
                
                <button className="w-full bg-brand-dark text-white py-5 md:py-6 rounded-2xl md:rounded-[30px] font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 hover:bg-brand-red transition-all active:scale-95">
                  View Syllabus
                  <ArrowRight size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Minimalist & Bold */}
      <section className="py-32 md:py-48 bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-red opacity-[0.02]" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-[12rem] font-black uppercase tracking-tighter leading-[0.8] mb-12 md:mb-16">
              Start Your <br />
              <span className="text-brand-red">Legacy.</span>
            </h2>
            <div className="max-w-2xl mx-auto mb-12 md:mb-16">
              <p className="text-lg md:text-2xl text-gray-400 font-medium leading-relaxed">
                Join our next cohort and learn directly from industry experts. Limited slots available for the 2026 session.
              </p>
            </div>
            <a 
              href="https://wa.me/2347040996704?text=I%20want%20to%20enroll%20in%20Uchetech%20Academy" 
              className="inline-flex items-center gap-4 md:gap-6 bg-white text-brand-dark px-10 md:px-16 py-6 md:py-8 rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.3em] hover:bg-brand-red hover:text-white transition-all hover:scale-105 shadow-2xl"
            >
              Enroll Now <ArrowRight size={20} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

