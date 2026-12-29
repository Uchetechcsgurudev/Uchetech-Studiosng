import React, { useState } from 'react';
import { CheckCircle2, GraduationCap, MessageCircle } from 'lucide-react';
import { SEO } from '../components/SEO';

export const CbtForSchools: React.FC = () => {
  const [school, setSchool] = useState('');
  const [contact, setContact] = useState('');
  const [location, setLocation] = useState('');
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Uchetech Studios, I would like a free demo of Passion Educational Resources CBT for my school.\nSchool: ${school}\nContact: ${contact}\nLocation: ${location}`;
    window.open(`https://wa.me/2347040996704?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };
  const inputClass = 'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-green-500';
  const features = ['SS1 to SS3 practice for WASSCE and NECO', '29 subjects in one platform', 'Timed practice that feels like the real exam', 'School Results Portal included in the bundle', 'One-time payment, no recurring fees'];
  return (
    <div className="bg-[#0a0a0a] text-white">
      <SEO title="CBT Practice for Schools | Passion Educational Resources" description="CBT practice platform helping Nigerian SS1-SS3 students prepare for WASSCE and NECO across 29 subjects. Free demo for schools." />
      <section className="pt-40 pb-20">
        <div className="container mx-auto px-6 text-center">
          <GraduationCap className="mx-auto mb-6 h-14 w-14 text-green-500" />
          <p className="mb-4 text-xs font-black uppercase tracking-widest text-green-500">Passion Educational Resources</p>
          <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-black uppercase leading-tight md:text-6xl">CBT practice your students will actually use</h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/70">Help SS1 to SS3 students prepare for WASSCE and NECO across 29 subjects, with timed practice that builds speed and confidence before exam day.</p>
          <a href="#demo" className="inline-block min-w-[220px] rounded-full bg-green-600 px-12 py-5 text-xs font-black uppercase tracking-widest text-white transition hover:bg-green-500">Request a Free Demo</a>
        </div>
      </section>
      <section className="bg-white/5 py-20">
        <div className="container mx-auto px-6">
          <h2 className="mb-10 text-center text-3xl font-black uppercase md:text-4xl">What your school gets</h2>
          <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {features.map((f) => (<li key={f} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 text-white/85"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />{f}</li>))}
          </ul>
          <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-brand-red bg-brand-red/10 p-8 text-center">
            <p className="mb-2 text-xs font-black uppercase tracking-widest text-green-500">School Bundle</p>
            <p className="mb-3 text-4xl font-black">₦500,000 <span className="text-lg font-bold text-white/60">one-time</span></p>
            <p className="text-white/70">CBT practice platform plus School Results Portal, bundled together with no recurring fees.</p>
          </div>
        </div>
      </section>
      <section id="demo" className="scroll-mt-28 py-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-2xl rounded-3xl border border-green-500/30 bg-white/5 p-6 md:p-10">
            <h2 className="mb-3 text-center text-3xl font-black uppercase">Book your free demo</h2>
            <p className="mb-8 text-center text-white/70">Tell us about your school and we will arrange a free demo on WhatsApp.</p>
            <form onSubmit={submit} className="space-y-4">
              <input required value={school} onChange={(e) => setSchool(e.target.value)} placeholder="School name" className={inputClass} />
              <input required value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Contact name and WhatsApp number" className={inputClass} />
              <input required value={location} onChange={(e) => setLocation(e.target.value)} placeholder="School location (city, state)" className={inputClass} />
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-green-600 px-8 py-4 text-xs font-black uppercase tracking-widest text-white transition hover:bg-green-500"><MessageCircle className="h-4 w-4" /> Request Free Demo on WhatsApp</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
