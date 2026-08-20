import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { ArrowLeft, Calendar, User, Share2, Clock, CheckCircle2, AlertTriangle, HelpCircle, ArrowRight } from 'lucide-react';

interface ArticleData {
  slug: string;
  title: string;
  primaryKeyword: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  image: string;
  relatedServicePath: string;
  relatedServiceName: string;
  relatedIndustryPath: string;
  relatedIndustryName: string;
  content: string;
  faqs: { question: string; answer: string }[];
}

export const BLOG_POSTS: Record<string, ArticleData> = {
  'website-cost-nigeria': {
    slug: 'website-cost-nigeria',
    title: 'How Much Does a Website Cost in Nigeria in 2026?',
    primaryKeyword: 'website cost Nigeria',
    excerpt: 'A comprehensive breakdown of website design and web development costs in Nigeria, covering basic business websites, e-commerce, custom web apps, hosting, and maintenance.',
    date: 'August 18, 2026',
    author: 'Ikechukwu Uche Jemimah',
    category: 'Web Development & Pricing',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    relatedServicePath: '/web-design-abuja',
    relatedServiceName: 'Web Design Abuja',
    relatedIndustryPath: '/industries/smes',
    relatedIndustryName: 'Digital Solutions for SMEs',
    content: `
      <p class="text-lg text-gray-700 leading-relaxed mb-6 font-medium">
        One of the most frequent questions Nigerian entrepreneurs and business managers ask before commissioning a digital project is: <strong>"How much does a website actually cost in Nigeria?"</strong>
      </p>
      <p class="leading-relaxed mb-6 text-gray-600">
        In 2026, the price of a website varies drastically depending on the scope of work, technical complexity, custom design requirements, and whether you are building a simple digital brochure or an interactive web application with payment systems and user dashboards.
      </p>

      <h2 class="text-2xl font-black text-gray-900 mt-10 mb-4">1. Typical Website Cost Categories in Nigeria</h2>
      <div class="space-y-4 my-6">
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">A. Basic Business Informational Website (₦250,000 – ₦600,000)</h3>
          <p class="text-sm text-gray-600">Best for local service businesses, consultants, and firms needing 4 to 8 pages (Home, About, Services, Portfolio, Contact) with fast mobile responsiveness, contact forms, and WhatsApp routing.</p>
        </div>
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">B. E-commerce & Online Store (₦600,000 – ₦1,800,000+)</h3>
          <p class="text-sm text-gray-600">Includes shopping carts, Paystack/Flutterwave gateway integrations, product inventory management, discount coupon systems, and WhatsApp direct checkout.</p>
        </div>
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">C. Custom Web Applications & Portals (₦1,500,000 – ₦5,000,000+)</h3>
          <p class="text-sm text-gray-600">Bespoke software platforms such as school management portals, event management CRMs, real estate listing engines, and authenticated user dashboards with database integrations.</p>
        </div>
      </div>

      <h2 class="text-2xl font-black text-gray-900 mt-10 mb-4">2. Key Cost Drivers: Hosting, Domain & Maintenance</h2>
      <p class="leading-relaxed mb-4 text-gray-600">Beyond initial development fees, maintaining a professional website requires ongoing infrastructure upkeep:</p>
      <ul class="list-disc pl-6 space-y-2 text-gray-600 mb-6">
        <li><strong>Domain Registration (.com / .com.ng):</strong> Typically ₦10,000 to ₦35,000 per year.</li>
        <li><strong>Cloud Hosting & SSL:</strong> ₦45,000 to ₦200,000+ per year depending on traffic volume and server resources.</li>
        <li><strong>Technical Maintenance & Security:</strong> Monthly backups, security patches, content updates, and uptime monitoring.</li>
      </ul>

      <h2 class="text-2xl font-black text-gray-900 mt-10 mb-4">3. Cheap Websites vs. Professional Digital Assets</h2>
      <p class="leading-relaxed mb-4 text-gray-600">
        While you can find freelance templates for extremely low prices, cheap websites frequently suffer from slow load times on Nigerian mobile networks, broken contact forms, poor Google SEO ranking, and zero security hardening. A professionally engineered website is a revenue-generating business asset that pays for itself through client conversions.
      </p>

      <h2 class="text-2xl font-black text-gray-900 mt-10 mb-4">Questions to Ask Any Web Developer Before Hiring</h2>
      <ul class="list-disc pl-6 space-y-2 text-gray-600 mb-6">
        <li>Is the design fully custom or a generic pre-built template?</li>
        <li>Will the website pass Google Core Web Vitals speed tests on mobile?</li>
        <li>Is structured SEO schema and Google Search Console indexing included?</li>
        <li>Do I own the code, domain, and hosting credentials completely?</li>
      </ul>
    `,
    faqs: [
      {
        question: "How much does a basic business website cost in Nigeria?",
        answer: "A professional 5-to-10 page business website built with SEO, fast mobile responsiveness, and contact forms typically ranges between ₦250,000 and ₦600,000 depending on custom requirements."
      },
      {
        question: "Are there ongoing yearly fees after building a website?",
        answer: "Yes. Every website requires domain renewal and cloud hosting on an annual basis, usually starting around ₦55,000 to ₦150,000 annually."
      },
      {
        question: "How long does it take to develop a business website in Nigeria?",
        answer: "Standard business websites generally take 2 to 4 weeks, while complex e-commerce or custom web applications take 4 to 8 weeks."
      }
    ]
  },
  'web-design-abuja': {
    slug: 'web-design-abuja',
    title: 'Web Design Abuja: How to Choose the Right Website Designer for Your Business',
    primaryKeyword: 'web design Abuja',
    excerpt: 'Discover what distinguishes top web designers in Abuja. Learn how to evaluate technical quality, mobile responsiveness, SEO capabilities, pricing, and local expertise.',
    date: 'August 15, 2026',
    author: 'Ikechukwu Uche Jemimah',
    category: 'Web Design Strategy',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200',
    relatedServicePath: '/web-design-abuja',
    relatedServiceName: 'Web Design Abuja Services',
    relatedIndustryPath: '/industries/smes',
    relatedIndustryName: 'Small & Medium Businesses',
    content: `
      <p class="text-lg text-gray-700 leading-relaxed mb-6 font-medium">
        Finding the right <strong>website designer in Abuja</strong> can make or break your company's digital presence. Whether you run a corporate consultancy in Central Business District, an event agency in Wuse, or a medical clinic in Gwarinpa, your website is your digital storefront.
      </p>

      <h2 class="text-2xl font-black text-gray-900 mt-10 mb-4">1. What Makes a Top-Tier Web Design Company in Abuja?</h2>
      <p class="leading-relaxed mb-6 text-gray-600">
        A website designer should not merely arrange text on a page. The best web design partners combine visual aesthetics with robust software engineering, technical SEO, and conversion rate optimization (CRO).
      </p>

      <div class="space-y-4 my-6">
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">Mobile-First Responsiveness</h3>
          <p class="text-sm text-gray-600">Over 85% of Nigerian web traffic originates from mobile devices. Your website must render flawlessly on smartphones and tablets.</p>
        </div>
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">Page Speed & Core Web Vitals</h3>
          <p class="text-sm text-gray-600">Slow websites bleed potential customers. Modern web designs must load under 2 seconds on 4G networks.</p>
        </div>
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">Search Engine Optimization (SEO)</h3>
          <p class="text-sm text-gray-600">A beautiful website is useless if no one finds it. On-page SEO, semantic HTML, and structured data ensure your brand ranks for local search queries.</p>
        </div>
      </div>

      <h2 class="text-2xl font-black text-gray-900 mt-10 mb-4">2. Common Mistakes Businesses Make When Hiring a Web Designer</h2>
      <ul class="list-disc pl-6 space-y-2 text-gray-600 mb-6">
        <li><strong>Choosing purely on lowest price:</strong> Inexpensive template installs frequently lead to security vulnerabilities and abandoned projects.</li>
        <li><strong>Neglecting post-launch maintenance:</strong> Websites require continuous software updates, security backups, and performance monitoring.</li>
        <li><strong>Lack of clear conversion funnels:</strong> Without direct WhatsApp routing or structured enquiry forms, visitors bounce without taking action.</li>
      </ul>
    `,
    faqs: [
      {
        question: "Why should I choose a local web designer in Abuja?",
        answer: "A local Abuja digital agency understands the specific market nuances of Nigerian buyers, local payment gateway integrations (Paystack/Flutterwave), and regional business dynamics."
      },
      {
        question: "How do I evaluate a web designer's previous work?",
        answer: "Review their live case studies, test the loading speed on your mobile phone, and check whether their previous clients rank organically on Google."
      }
    ]
  },
  'ai-for-nigerian-businesses': {
    slug: 'ai-for-nigerian-businesses',
    title: 'How Nigerian Businesses Can Use AI to Save Time and Reduce Costs',
    primaryKeyword: 'AI for Nigerian businesses',
    excerpt: 'Discover practical, revenue-generating applications of Artificial Intelligence for Nigerian SMEs—from automated WhatsApp lead capture and customer support to content creation and workflow automation.',
    date: 'August 12, 2026',
    author: 'Ikechukwu Uche Jemimah',
    category: 'AI & Automation',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200',
    relatedServicePath: '/ai-solutions-nigeria',
    relatedServiceName: 'AI Solutions Nigeria',
    relatedIndustryPath: '/academy',
    relatedIndustryName: 'Uchetech Academy AI Training',
    content: `
      <p class="text-lg text-gray-700 leading-relaxed mb-6 font-medium">
        Artificial Intelligence is not just for Silicon Valley tech giants. Today, ambitious <strong>Nigerian businesses and SMEs</strong> are leveraging practical AI tools to streamline operations, reduce overhead costs, and respond to customers at lightning speed.
      </p>

      <h2 class="text-2xl font-black text-gray-900 mt-10 mb-4">1. High-Impact AI Use Cases for Nigerian Businesses</h2>
      <div class="space-y-4 my-6">
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">A. Intelligent WhatsApp & Web Customer Chatbots</h3>
          <p class="text-sm text-gray-600">Deploy 24/7 AI-assisted chatbots trained on your company FAQs, service menus, and pricing to qualify leads and answer repetitive questions immediately.</p>
        </div>
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">B. Rapid Marketing Content & Copywriting</h3>
          <p class="text-sm text-gray-600">Use generative AI models with structured prompt engineering to generate social media captions, email newsletters, and ad copy in minutes rather than hours.</p>
        </div>
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">C. Document & Workflow Automation</h3>
          <p class="text-sm text-gray-600">Extract structured data from customer invoices, automate meeting summaries, and draft business proposals with customized AI workflows.</p>
        </div>
      </div>

      <h2 class="text-2xl font-black text-gray-900 mt-10 mb-4">2. Step-by-Step AI Adoption for SMEs</h2>
      <p class="leading-relaxed mb-4 text-gray-600">
        Avoid adopting AI tools randomly. Begin by identifying your team's most time-consuming repetitive tasks (e.g., answering basic WhatsApp inquiries or formatting invoices) and deploy targeted automations that deliver immediate measurable ROI.
      </p>
    `,
    faqs: [
      {
        question: "Is AI expensive for a small business in Nigeria?",
        answer: "Not at all. Many of the most powerful AI productivity tools cost only a few dollars a month, and custom WhatsApp bots can be built cost-effectively to save hundreds of hours of manual labor."
      },
      {
        question: "Can Uchetech Studios train our team on how to use AI?",
        answer: "Yes. Through Uchetech Academy and our AI Consulting advisory, we provide corporate training and hands-on workshops tailored to your team's everyday tools."
      }
    ]
  },
  'branding-nigeria': {
    slug: 'branding-nigeria',
    title: 'Why Branding Matters for Nigerian Businesses: More Than Just a Logo',
    primaryKeyword: 'branding Nigeria',
    excerpt: 'Explore why strategic brand identity, typography, color harmony, and messaging consistency are essential for building trust and commanding premium prices in the Nigerian market.',
    date: 'August 10, 2026',
    author: 'Ikechukwu Uche Jemimah',
    category: 'Branding & Identity',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    relatedServicePath: '/branding-graphic-design-abuja',
    relatedServiceName: 'Branding & Graphic Design Abuja',
    relatedIndustryPath: '/industries/event-planners',
    relatedIndustryName: 'Event Planners & Luxury Brands',
    content: `
      <p class="text-lg text-gray-700 leading-relaxed mb-6 font-medium">
        Many business owners in Nigeria assume that branding begins and ends with having a colorful logo. In reality, <strong>branding is the entire perception and emotional reputation</strong> that customers attach to your business.
      </p>

      <h2 class="text-2xl font-black text-gray-900 mt-10 mb-4">1. The Difference Between a Logo and Brand Identity</h2>
      <p class="leading-relaxed mb-6 text-gray-600">
        A logo is merely a signature mark. A comprehensive brand identity encompasses your color psychology, typography pairing, tone of voice, visual imagery standards, and the consistency of every customer touchpoint—from your website to your social media graphics and printed invoices.
      </p>

      <div class="space-y-4 my-6">
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">Commanding Premium Pricing</h3>
          <p class="text-sm text-gray-600">Customers routinely pay 3x to 5x more for the exact same underlying service when it is presented through a polished, authoritative, and trustworthy brand system.</p>
        </div>
        <div class="p-6 bg-gray-50 border border-gray-200 rounded-2xl">
          <h3 class="text-lg font-bold text-gray-900 mb-1">Building Instant Market Trust</h3>
          <p class="text-sm text-gray-600">In a competitive marketplace, inconsistent fonts, mismatched colors, and low-resolution graphics trigger immediate skepticism. Cohesive branding signals stability and competence.</p>
        </div>
      </div>
    `,
    faqs: [
      {
        question: "What is included in a complete branding project?",
        answer: "A complete brand package includes primary and secondary logo marks, color palettes with HEX/CMYK values, typography systems, comprehensive brand guideline manuals, social media kit templates, and business stationery."
      },
      {
        question: "How does branding impact my website conversion rate?",
        answer: "A cohesive brand identity establishes credibility within seconds, reducing bounce rates and giving visitors the confidence to submit booking forms or make purchases."
      }
    ]
  },
  'event-crm-project': {
    slug: 'event-crm-project',
    title: 'Bridging the Gap in Event Logistics: The Event CRM Project',
    primaryKeyword: 'Event Management Infrastructure',
    excerpt: 'Current Build: How Uchetech Studios is pioneering next-generation event management infrastructure with zero-friction intake, email-to-WhatsApp loops, and automated trigger sequences.',
    date: 'August 18, 2026',
    author: 'Ikechukwu Uche Jemimah',
    category: 'Event Tech & CRM',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200',
    relatedServicePath: '/software-development-abuja',
    relatedServiceName: 'Software Development Abuja',
    relatedIndustryPath: '/industries/event-planners',
    relatedIndustryName: 'Websites & Solutions for Event Planners',
    content: `
      <p class="text-xl font-medium text-gray-800 leading-relaxed mb-6">
        <strong>Right now, at Uchetech Studiosng, I am engineering a specialized, next-generation Customer Relationship Management (CRM) tool tailored explicitly for event planners.</strong>
      </p>
      <p class="leading-relaxed mb-8 text-gray-600">
        Traditional CRMs fail to address the fast-paced, highly fragmented reality of event management. This upcoming platform unites the art of client onboarding with the rigid science of workflow automation.
      </p>
      
      <h2 class="text-2xl font-black uppercase tracking-tight text-gray-900 mt-10 mb-6">Key Architecture Pillars:</h2>
      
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
      
      <div class="p-8 bg-[#0a0a0a] text-white rounded-3xl my-10 shadow-xl border border-gray-800">
        <p class="text-lg md:text-xl font-semibold italic leading-relaxed text-gray-200">
          "This is more than a tool; it is a secure digital ecosystem designed to turn event logistics from chaotic to systematic."
        </p>
      </div>
      
      <h2 class="text-2xl font-bold text-gray-900 mt-10 mb-4">Why Event Management Demands Custom Infrastructure</h2>
      <p class="leading-relaxed mb-6 text-gray-600">
        Off-the-shelf CRM solutions assume a linear sales funnel. Event planning is non-linear, multi-stakeholder, and highly deadline-sensitive. From budget adjustments to vendor coordination and instant mobile notifications, our purpose-built platform ensures event managers retain full control while eliminating manual friction.
      </p>
    `,
    faqs: [
      {
        question: "When will the Event CRM Project be available for planners?",
        answer: "The platform is currently in active in-flight engineering at Uchetech Studios. Early access previews and beta testing onboarding are currently open."
      },
      {
        question: "Can this CRM connect with my existing event website?",
        answer: "Yes. The CRM architecture provides embeddable intake widgets and API webhooks that seamlessly integrate with any WordPress, React, or custom website."
      }
    ]
  }
};

// Aliases for legacy id mappings
export const getPostBySlugOrId = (identifier?: string): ArticleData | undefined => {
  if (!identifier) return undefined;
  if (BLOG_POSTS[identifier]) return BLOG_POSTS[identifier];
  if (identifier === '1') return BLOG_POSTS['website-cost-nigeria'];
  if (identifier === '2') return BLOG_POSTS['branding-nigeria'];
  if (identifier === '3') return BLOG_POSTS['web-design-abuja'];
  if (identifier === '4') return BLOG_POSTS['event-crm-project'];
  return undefined;
};

export const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const post = getPostBySlugOrId(id);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className="pt-32 pb-24 bg-white text-gray-900">
      <SEO 
        title={`${post.title} | Uchetech Studios`} 
        description={post.excerpt}
        image={post.image}
        url={`https://www.uchetechstudiosng.com.ng/blog/${post.slug}`}
        type="article"
        keywords={`${post.primaryKeyword}, Uchetech Studios Blog, Digital Agency Nigeria, Abuja Tech`}
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: post.title, url: `/blog/${post.slug}` }
        ]}
        faqs={post.faqs}
        customSchema={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.excerpt,
          "image": post.image,
          "author": {
            "@type": "Person",
            "name": post.author
          },
          "publisher": {
            "@type": "Organization",
            "name": "Uchetech Studios",
            "url": "https://www.uchetechstudiosng.com.ng"
          },
          "datePublished": "2026-08-18",
          "mainEntityOfPage": `https://www.uchetechstudiosng.com.ng/blog/${post.slug}`
        }}
      />
      
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb / Back */}
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500 hover:text-brand-red mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> Back to All Articles
          </Link>

          {/* Category Tag */}
          <div className="mb-6">
            <span className="bg-brand-dark text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
              {post.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-gray-900 leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-gray-500 uppercase tracking-widest pb-8 mb-8 border-b border-gray-200">
            <Link to="/about/ikechukwu-uche-jemimah" className="flex items-center gap-2 hover:text-brand-red transition-colors">
              <User size={14} className="text-brand-red" />
              {post.author}
            </Link>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-brand-red" />
              {post.date}
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-brand-red" />
              {post.readTime}
            </div>
          </div>

          {/* Featured Image */}
          <div className="aspect-[16/9] rounded-3xl overflow-hidden mb-12 shadow-xl bg-gray-100">
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Article Body */}
          <div 
            className="prose prose-lg max-w-none text-gray-700 leading-relaxed font-sans mb-16"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Related Topic Clusters / Internal Links (PDF Page 27) */}
          <div className="p-8 bg-gray-50 border border-gray-200 rounded-3xl mb-12">
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 mb-4">
              Related Services & Industry Solutions
            </h3>
            <div className="flex flex-wrap gap-4">
              <Link 
                to={post.relatedServicePath}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 hover:border-brand-red rounded-full text-xs font-bold text-gray-800 hover:text-brand-red transition-all"
              >
                Service: {post.relatedServiceName} <ArrowRight size={14} />
              </Link>
              <Link 
                to={post.relatedIndustryPath}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 hover:border-brand-red rounded-full text-xs font-bold text-gray-800 hover:text-brand-red transition-all"
              >
                Industry: {post.relatedIndustryName} <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* FAQs section for the article */}
          {post.faqs && post.faqs.length > 0 && (
            <div className="mb-16">
              <h3 className="text-2xl font-black text-gray-900 mb-6">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {post.faqs.map((faq, idx) => (
                  <div key={idx} className="p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
                    <h4 className="text-base font-bold text-gray-900 mb-2">{faq.question}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Author Box */}
          <div className="p-8 bg-gray-50 border border-gray-200 rounded-3xl mb-12 flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-md shrink-0 border border-gray-200 bg-white">
              <img 
                src="https://i.ibb.co/pBNXymTD/643924675-2121597138655956-2305447218069450719-n.jpg" 
                alt="Ikechukwu Uche Jemimah" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="text-center sm:text-left">
              <div className="text-xs font-black uppercase tracking-widest text-brand-red mb-1">Written by Founder</div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Ikechukwu Uche Jemimah</h4>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Founder and Lead Software Developer at Uchetech Studiosng. Specializes in building modern websites, custom software, brand identities, and practical AI solutions for businesses in Abuja and across Nigeria.
              </p>
              <Link 
                to="/about/ikechukwu-uche-jemimah" 
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-900 hover:text-brand-red transition-colors"
              >
                View Full Biography <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Article Final CTA */}
          <div className="p-10 bg-brand-dark text-white rounded-3xl text-center shadow-2xl">
            <h3 className="text-2xl sm:text-3xl font-black uppercase mb-4">Ready to build a better digital solution?</h3>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto text-sm sm:text-base">
              Let's discuss your project and determine the right next step for your business.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red hover:bg-red-600 text-white rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl"
            >
              Start Your Project <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
