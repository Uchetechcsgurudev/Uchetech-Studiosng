import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { ArrowLeft, Calendar, User, Share2, Clock } from 'lucide-react';

const POSTS = {
  '4': {
    title: 'Bridging the Gap in Event Logistics: The Event CRM Project',
    sectionTitle: 'Current Build: Pioneering Event Management Infrastructure',
    content: `
      <p class="text-xl font-medium text-gray-800 leading-relaxed mb-6">
        <strong>Right now, at Uchetech Studiosng, I am engineering a specialized, next-generation Customer Relationship Management (CRM) tool tailored explicitly for event planners.</strong>
      </p>
      <p class="leading-relaxed mb-8">
        Traditional CRMs fail to address the fast-paced, highly fragmented reality of event management. This upcoming platform unites the art of client onboarding with the rigid science of workflow automation.
      </p>
      
      <h2 class="text-3xl font-black uppercase tracking-tight text-gray-900 mt-12 mb-6">Key Architecture Pillars:</h2>
      
      <div class="space-y-6 my-8">
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-xl font-bold text-gray-900 mb-2">1. Zero-Friction Intake</h3>
          <p class="text-gray-700 leading-relaxed">
            Intelligent forms that instantly parse guest metrics, design themes, and budget constraints directly into structured client profiles.
          </p>
        </div>
        
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-xl font-bold text-gray-900 mb-2">2. Instant Response Loops</h3>
          <p class="text-gray-700 leading-relaxed">
            Embedded API integrations—including my signature Email-to-WhatsApp routing loops—to ensure planners and vendors can align instantly without refreshing dashboards.
          </p>
        </div>
        
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-xl font-bold text-gray-900 mb-2">3. Automated Trigger Sequences</h3>
          <p class="text-gray-700 leading-relaxed">
            Smart background scripts managing booking confirmations, vendor coordination tasks, and client follow-ups on autopilot.
          </p>
        </div>
      </div>
      
      <div class="p-8 bg-brand-dark text-white rounded-3xl my-10 shadow-xl border border-gray-800">
        <p class="text-lg md:text-xl font-semibold italic leading-relaxed">
          "This is more than a tool; it is a secure digital ecosystem designed to turn event logistics from chaotic to systematic."
        </p>
      </div>
      
      <h2 class="text-2xl font-bold text-gray-900 mt-10 mb-4">Why Event Management Demands Custom Infrastructure</h2>
      <p class="leading-relaxed mb-6">
        Off-the-shelf CRM solutions assume a linear sales funnel. Event planning is non-linear, multi-stakeholder, and highly deadline-sensitive. From budget adjustments to vendor coordination and instant mobile notifications, our purpose-built platform ensures event managers retain full control while eliminating manual friction.
      </p>
    `,
    date: 'August 18, 2026',
    author: 'Engr. Ikechukwu Uche Jemimah',
    category: 'Event Tech & CRM',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200'
  },
  '1': {
    title: 'How to Scale Your SME in 2026: A Digital Roadmap',
    content: `
      <p>Scaling a small or medium enterprise in today's digital-first economy requires more than just a social media presence. It requires a robust digital ecosystem that works for you 24/7.</p>
      <h2>1. The Foundation: High-Performance Web Engineering</h2>
      <p>Your website is your digital headquarters. If it's slow, non-responsive, or lacks clear conversion paths, you're leaving money on the table. In 2026, speed is not just a luxury; it's a ranking factor and a trust builder.</p>
      <h2>2. Strategic Branding</h2>
      <p>Branding is the emotional bridge between your product and your customer. For SMEs, branding should focus on building authority and trust instantly.</p>
      <h2>3. Data-Driven Growth</h2>
      <p>Stop guessing. Use analytics to understand where your customers are coming from and what they're doing on your site. This data is the fuel for your growth engine.</p>
    `,
    date: 'March 20, 2026',
    author: 'Engr. Ikechukwu',
    category: 'Growth Strategy',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200'
  },
  '2': {
    title: 'Branding for Wedding Planners: Building Instant Trust',
    content: `
      <p>Wedding planning is a high-trust industry. Your clients are trusting you with one of the most important days of their lives. Your brand needs to reflect that responsibility.</p>
      <h2>The Power of Visual Storytelling</h2>
      <p>Your portfolio should be the centerpiece of your brand. But it's not just about the photos; it's about the story they tell. Use consistent color palettes and typography to create a cohesive luxury experience.</p>
    `,
    date: 'March 15, 2026',
    author: 'Engr. Ikechukwu',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200'
  },
  '3': {
    title: 'The Future of Web Development: Beyond Just a Website',
    content: `
      <p>The web is evolving. Static sites are being replaced by dynamic, AI-powered experiences that adapt to the user's needs in real-time.</p>
      <h2>AI Integration</h2>
      <p>From personalized content recommendations to intelligent chatbots that handle 80% of customer queries, AI is the next frontier for SME websites.</p>
    `,
    date: 'March 10, 2026',
    author: 'Engr. Ikechukwu',
    category: 'Engineering',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200'
  }
};

export const BlogPost = () => {
  const { id } = useParams();
  const post = POSTS[id as keyof typeof POSTS];

  if (!post) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="text-4xl font-bold mb-8">Insight Not Found</h1>
        <Link to="/blog" className="text-brand-blue font-bold hover:underline">Back to Insights</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-white">
      <SEO 
        title={post.title} 
        description={`Current Build and Insight: ${post.title} at Uchetech Studiosng by ${post.author}.`}
        image={post.image}
        url={`https://www.uchetechstudiosng.com.ng/blog/${id}`}
        type="article"
        keywords="Event Management Infrastructure, Event CRM Project, Event Planners CRM, Email to WhatsApp routing loops, Automated Trigger Sequences, Uchetech Studiosng"
      />
      
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-gray-400 hover:text-brand-dark transition-colors mb-12 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-2 transition-transform" />
            <span className="font-bold uppercase tracking-widest text-sm">Back to Insights</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-8">
              <span className="bg-brand-blue/10 text-brand-blue px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                {post.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-none">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-8 text-sm font-bold text-gray-400 uppercase tracking-widest mb-12 pb-12 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-brand-blue" />
                {post.date}
              </div>
              <div className="flex items-center gap-2">
                <User size={18} className="text-brand-blue" />
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-brand-blue" />
                5 Min Read
              </div>
              <button className="flex items-center gap-2 hover:text-brand-blue transition-colors ml-auto">
                <Share2 size={18} />
                Share
              </button>
            </div>

            <div className="aspect-video rounded-[40px] overflow-hidden mb-16 shadow-2xl">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div 
              className="prose prose-xl max-w-none text-gray-600 leading-relaxed space-y-8"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-20 p-12 bg-gray-50 rounded-[40px] border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-2">Ready to engineer your success?</h3>
                <p className="text-gray-500">Let's discuss how we can apply these strategies to your business.</p>
              </div>
              <Link 
                to="/contact" 
                className="bg-brand-dark text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm hover:bg-brand-blue transition-all shadow-xl hover:shadow-brand-blue/30"
              >
                Book Discovery Call
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
