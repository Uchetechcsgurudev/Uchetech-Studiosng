import React from 'react';
import { BadgeCheck, CheckCircle2, MessageCircle, Rocket, ShieldCheck, Smartphone, Target, Timer } from 'lucide-react';
import { PROJECTS, TESTIMONIALS } from '../constants';
import { AuditMagnet } from '../components/AuditMagnet';
import { SEO } from '../components/SEO';

const wa = (message: string) => `https://wa.me/2347040996704?text=${encodeURIComponent(message)}`;
const book = (pkg: string) => wa(`Hello Uchetech Studios, I want to book the ${pkg}. Please send me the next steps.`);

const benefits = [
  { icon: Target, title: 'Built to Win Enquiries', text: 'Every page points visitors to one clear action: message you, call you, or book. No pretty pages that sit there doing nothing.' },
  { icon: Smartphone, title: 'Made for Nigerian Customers', text: 'Most of your buyers are on phones with average data. We design mobile-first, fast-loading pages that work in the real world.' },
  { icon: BadgeCheck, title: 'A Brand People Can Trust', text: 'Clean layout, consistent colours, real proof and clear prices, so a first-time visitor feels safe choosing your business.' },
  { icon: Rocket, title: 'Fast, Focused Delivery', text: 'A clear scope, a clear starting price, and a website you can start sharing with customers without months of back and forth.' },
  { icon: ShieldCheck, title: 'Support After Launch', text: 'Add the Care Plan and we keep your site updated, backed up and working while you focus on running the business.' },
];

const outcomes = ['A professional homepage that explains what you do in seconds', 'Services and prices presented clearly, with no guesswork', 'WhatsApp buttons where buyers actually look for them', 'Google-ready page titles and descriptions', 'A site that looks sharp on every phone size', 'Proof from your past work, front and centre'];

const packages = [
  { name: 'Landing Page', price: 'from \u20A6100,000 / $70', blurb: 'One focused page for an offer, campaign, or new service.', features: ['Single high-converting page', 'WhatsApp call to action', 'Mobile-first design', 'Basic SEO setup'] },
  { name: 'Business Website', price: 'from \u20A6300,000 / $200', blurb: 'Up to 5 pages for a business that wants to look established online.', features: ['Up to 5 pages', 'Services, about and contact pages', 'WhatsApp integration', 'Google-ready structure'], featured: true },
  { name: 'Brand + Website Bundle', price: 'Price on request', blurb: 'Logo, brand identity and website designed together as one system.', features: ['Logo and brand identity', 'Business website included', 'Consistent look everywhere', 'Quote on WhatsApp'] },
  { name: 'Care Plan', price: '\u20A630,000/month', blurb: 'Maintenance so your website stays fast, safe and up to date.', features: ['Updates and small edits', 'Backups and checks', 'Priority WhatsApp support', 'Cancel anytime'] },
];

const faqs = [
  { q: 'How long does my website take?', a: 'A landing page is usually ready within a week once we have your content. A 5-page business website typically takes 2 to 3 weeks, depending on feedback speed.' },
  { q: 'How many revisions do I get?', a: 'Each package includes structured revision rounds at design and content stage, so we refine together without endless changes. Extra major changes are quoted before we start them.' },
  { q: 'Do you handle hosting and domain?', a: 'Yes. We can set up your domain and hosting, or work with what you already own. You keep ownership of your domain and accounts.' },
  { q: 'What content do you need from me?', a: 'Your services, prices if you have them, photos, and any logo or brand files. If you are starting from zero, we will guide you with a simple checklist.' },
  { q: 'How does payment work?', a: 'We start with a 50% deposit, then the balance is due when your website is ready to launch. Final quote depends on scope, and payment plans are available.' },
  { q: 'What support do I get after launch?', a: 'You get launch support to make sure everything works. For ongoing updates and peace of mind, add the Care Plan at \u20A630,000/month.' },
];

export const WebsiteDesign: React.FC = () => {
  const testimonial = TESTIMONIALS[0];
  return (
    <div className="bg-[#0a0a0a] text-white">
      <SEO title="Website Design in Nigeria | Uchetech Studios" description="Business websites from \u20A6300,000 / $200 and landing pages from \u20A6100,000 / $70. Mobile-first, WhatsApp-ready websites for Nigerian businesses." />
      <section className="relative overflow-hidden pt-40 pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920" alt="" className="h-full w-full object-cover opacity-[0.15] grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-[#0a0a0a]" />
        </div>
        <div className="container relative z-10 mx-auto px-6 text-center">
          <p className="mb-4 text-xs font-black uppercase tracking-widest text-green-500">Website Design for Nigerian Businesses</p>
          <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">A website that turns visitors into customers</h1>
          <p className="mx-auto mb-4 max-w-2xl text-lg text-white/70">Business websites from <strong className="text-white">\u20A6300,000 / $200</strong> and landing pages from <strong className="text-white">\u20A6100,000 / $70</strong>. Clear prices, real proof, and a WhatsApp button your customers can actually find.</p>
          <p className="mb-10 text-sm text-white/50">50+ paid projects delivered since 2022, from Abuja to clients worldwide.</p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={book('Business Website (from \u20A6300,000 / $200)')} target="_blank" rel="noopener noreferrer" className="min-w-[220px] rounded-full bg-brand-red px-12 py-5 text-center text-xs font-black uppercase tracking-widest text-white transition hover:bg-white hover:text-brand-dark">Get Started</a>
            <a href="#packages" className="min-w-[220px] rounded-full border border-white/40 px-12 py-5 text-center text-xs font-black uppercase tracking-widest text-white transition hover:bg-white hover:text-brand-dark">See Packages</a>
          </div>
        </div>
      </section>

      <section className="bg-brand-red py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-lg font-black uppercase md:text-2xl">If customers cannot find you, trust you, or message you in 10 seconds, your website is costing you sales.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="mb-12 text-center text-3xl font-black uppercase md:text-4xl">Why businesses choose us</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-8">
                <b.icon className="mb-5 h-10 w-10 text-green-500" />
                <h3 className="mb-3 text-xl font-black uppercase">{b.title}</h3>
                <p className="mb-8 flex-1 text-white/70">{b.text}</p>
                <a href={book('Business Website')} target="_blank" rel="noopener noreferrer" className="rounded-full bg-green-600 px-8 py-4 text-center text-xs font-black uppercase tracking-widest text-white transition hover:bg-green-500">Book Now</a>
              </div>
            ))}
            <div className="flex flex-col justify-center rounded-3xl border border-green-500/40 bg-green-500/10 p-8">
              <Timer className="mb-5 h-10 w-10 text-green-500" />
              <h3 className="mb-3 text-xl font-black uppercase">Not sure where to start?</h3>
              <p className="mb-8 flex-1 text-white/70">Get a free audit of your current website within 24 hours, then decide with real information.</p>
              <a href="#free-audit" className="rounded-full border border-green-500 px-8 py-4 text-center text-xs font-black uppercase tracking-widest text-white transition hover:bg-green-600">Get Free Audit</a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/5 py-20">
        <div className="container mx-auto px-6">
          <h2 className="mb-10 text-center text-3xl font-black uppercase md:text-4xl">What you walk away with</h2>
          <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {outcomes.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 text-white/85"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="packages" className="scroll-mt-28 py-20">
        <div className="container mx-auto px-6">
          <h2 className="mb-4 text-center text-3xl font-black uppercase md:text-4xl">Packages and starting prices</h2>
          <p className="mb-12 text-center text-white/60">Final quote depends on scope. Payment plans available. Start with a 50% deposit.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((p) => (
              <div key={p.name} className={`flex flex-col rounded-3xl border p-8 ${p.featured ? 'border-brand-red bg-brand-red/10' : 'border-white/10 bg-white/5'}`}>
                <h3 className="mb-2 text-lg font-black uppercase">{p.name}</h3>
                <p className="mb-3 text-2xl font-black text-green-500">{p.price}</p>
                <p className="mb-6 text-sm text-white/70">{p.blurb}</p>
                <ul className="mb-8 flex-1 space-y-2 text-sm text-white/80">
                  {p.features.map((f) => (<li key={f} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />{f}</li>))}
                </ul>
                <a href={book(`${p.name} (${p.price})`)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-green-600 px-8 py-4 text-center text-xs font-black uppercase tracking-widest text-white transition hover:bg-green-500">Book Now</a>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-white/50">Prefer to talk first? <a className="font-bold text-green-500 underline" href={wa('Hello Uchetech Studios, I have a question about your website packages.')} target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a>. Card checkout links are coming soon; booking is confirmed on WhatsApp for now.</p>
        </div>
      </section>

      <section className="bg-white/5 py-20">
        <div className="container mx-auto px-6">
          <h2 className="mb-12 text-center text-3xl font-black uppercase md:text-4xl">Recent work</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.slice(0, 4).map((project) => (
              <div key={project.id} className="overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a]">
                <img src={project.imageUrl} alt={project.title} loading="lazy" className="h-48 w-full object-cover" onError={(e) => { e.currentTarget.src = '/images/logo/logo-black-optimized.png'; }} />
                <div className="p-5">
                  <h3 className="mb-1 font-black uppercase">{project.title}</h3>
                  <p className="text-sm text-white/60">{project.category}</p>
                </div>
              </div>
            ))}
          </div>
          {testimonial && (
            <figure className="mx-auto mt-14 max-w-3xl rounded-3xl border border-white/10 bg-[#0a0a0a] p-8 text-center">
              <blockquote className="mb-5 text-lg text-white/85">\u201C{testimonial.content}\u201D</blockquote>
              <figcaption className="font-black uppercase">{testimonial.name} <span className="block text-sm font-normal normal-case text-white/50">{testimonial.role}</span></figcaption>
            </figure>
          )}
        </div>
      </section>

      <div id="free-audit" className="scroll-mt-28"><AuditMagnet /></div>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="mb-12 text-center text-3xl font-black uppercase md:text-4xl">Questions, answered</h2>
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <summary className="cursor-pointer font-black">{f.q}</summary>
                <p className="mt-3 text-white/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-red py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="mb-4 text-3xl font-black uppercase md:text-4xl">Ready for a website that sells?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-white/85">Tell us about your business on WhatsApp and we will reply with the right package and next steps.</p>
          <a href={book('Business Website (from \u20A6300,000 / $200)')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-12 py-5 text-xs font-black uppercase tracking-widest text-brand-dark transition hover:bg-black hover:text-white"><MessageCircle className="h-4 w-4" /> Book Now on WhatsApp</a>
        </div>
      </section>
    </div>
  );
};
