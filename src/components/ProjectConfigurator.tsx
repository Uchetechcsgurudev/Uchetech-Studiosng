import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Cpu, 
  Globe, 
  Rocket, 
 
  Zap, 
  Clock, 
  BarChart3, 
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

const SERVICES = [
  { id: 'web', name: 'Business Website (up to 5 pages) — from ₦300,000 / $200', icon: Globe, baseTime: 4, complexity: 60, color: 'text-green-600' },
  { id: 'landing', name: 'Landing Page — from ₦100,000 / $70', icon: Rocket, baseTime: 2, complexity: 30, color: 'text-brand-red' },
  { id: 'ai', name: 'AI Integration', icon: Cpu, baseTime: 3, complexity: 75, color: 'text-brand-red' },
  { id: 'seo', name: 'Growth Engine (SEO)', icon: BarChart3, baseTime: 2, complexity: 40, color: 'text-green-600' },
];

export const ProjectConfigurator = () => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleService = (id: string) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const stats = useMemo(() => {
    const totalTime = selected.reduce((acc, id) => {
      const s = SERVICES.find(srv => srv.id === id);
      return acc + (s?.baseTime || 0);
    }, 0);

    const avgComplexity = selected.length > 0 
      ? selected.reduce((acc, id) => {
          const s = SERVICES.find(srv => srv.id === id);
          return acc + (s?.complexity || 0);
        }, 0) / selected.length 
      : 0;

    return { totalTime, avgComplexity };
  }, [selected]);

  return (
    <section className="py-24 bg-brand-dark text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black uppercase mb-4"
          >
            Project <span className="text-green-600">Configurator</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Select the components of your digital ecosystem to see a real-time technical estimation of your project scope.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Selection Area */}
          <div className="grid gap-4">
            {SERVICES.map((service) => {
              const isSelected = selected.includes(service.id);
              return (
                <motion.button
                  key={service.id}
                  onClick={() => toggleService(service.id)}
                  whileHover={{ x: 10 }}
                  className={`p-6 rounded-3xl border-2 transition-all flex items-center justify-between text-left ${
                    isSelected 
                      ? 'bg-white/10 border-brand-red shadow-[0_0_30px_rgba(59,130,246,0.2)]' 
                      : 'bg-white/5 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`p-4 rounded-2xl bg-white/5 ${service.color}`}>
                      <service.icon size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{service.name}</h3>
                      <p className="text-sm text-gray-500">Base Timeline: {service.baseTime} Weeks</p>
                    </div>
                  </div>
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected ? 'bg-brand-blue border-brand-red' : 'border-white/10'
                  }`}>
                    {isSelected && <CheckCircle2 size={18} className="text-white" />}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Estimation Area */}
          <div className="sticky top-32">
            <div className="bg-white/5 rounded-[40px] p-10 border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 blur-[100px] -z-10" />
              
              <h3 className="text-2xl font-black uppercase mb-8 flex items-center gap-3">
                <Zap className="text-brand-red" />
                Technical Roadmap
              </h3>

              <div className="space-y-10">
                {/* Timeline */}
                <div>
                  <div className="flex justify-between mb-4">
                    <span className="text-gray-400 uppercase tracking-widest text-xs font-bold">Estimated Timeline</span>
                    <span className="text-green-600 font-black">{stats.totalTime} Weeks</span>
                  </div>
                  <div className="h-4 bg-white/10 rounded-full overflow-hidden p-1">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((stats.totalTime / 20) * 100, 100)}%` }}
                      className="h-full bg-brand-blue rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                    />
                  </div>
                </div>

                {/* Complexity */}
                <div>
                  <div className="flex justify-between mb-4">
                    <span className="text-gray-400 uppercase tracking-widest text-xs font-bold">Engineering Complexity</span>
                    <span className="text-brand-red font-black">{Math.round(stats.avgComplexity)}%</span>
                  </div>
                  <div className="h-4 bg-white/10 rounded-full overflow-hidden p-1">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.avgComplexity}%` }}
                      className="h-full bg-brand-gold rounded-full shadow-[0_0_15px_rgba(242,125,38,0.5)]"
                    />
                  </div>
                </div>

                {/* Features List */}
                <div className="pt-8 border-t border-white/10">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Included Deliverables:</h4>
                  <div className="grid gap-4">
                    {selected.length > 0 ? (
                      selected.map(id => {
                        const s = SERVICES.find(srv => srv.id === id);
                        return (
                          <motion.div 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            key={id} 
                            className="flex items-center gap-3 text-sm text-gray-300"
                          >
                            <CheckCircle2 size={16} className="text-green-600" />
                            <span>{s?.name} Implementation & Optimization</span>
                          </motion.div>
                        );
                      })
                    ) : (
                      <p className="text-gray-600 italic text-sm">Select services to generate roadmap...</p>
                    )}
                  </div>
                </div>

                {selected.length > 0 && (<>
                  <Link
                    to="/contact"
                    className="w-full py-6 bg-white text-brand-dark rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-brand-blue hover:text-white transition-all group"
                  >
                    Get Detailed Quote
                    <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                  </Link>
            <a href={`https://wa.me/2347040996704?text=${encodeURIComponent(`Hello Uchetech Studios, here is my selected package: ${selected.map((id) => SERVICES.find((srv) => srv.id === id)?.name).filter(Boolean).join(', ')}. Estimated timeline: ${stats.totalTime} weeks. Please send my quote.`)}`} target="_blank" rel="noopener noreferrer" className="mt-4 flex w-full items-center justify-center gap-3 rounded-2xl bg-green-600 py-6 font-black uppercase tracking-widest text-white transition hover:bg-green-500">Send my package on WhatsApp</a>
            <p className="mt-4 text-center text-sm text-gray-400">Keep your site maintained with our Care Plan: ₦30,000/month.</p></>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
