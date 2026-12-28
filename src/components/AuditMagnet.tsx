import React, { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';

export const AuditMagnet: React.FC = () => {
  const [name, setName] = useState('');
  const [website, setWebsite] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Uchetech Studios, I would like a free website audit within 24 hours.\nName: ${name}\nWebsite: ${website}\nMy WhatsApp: ${whatsapp}`;
    window.open(`https://wa.me/2347040996704?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };
  const inputClass = 'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-green-500';
  return (
    <section className="bg-[#0a0a0a] py-16">
      <div className="container mx-auto px-6">
        <div className="mx-auto grid max-w-5xl gap-8 rounded-3xl border border-green-500/30 bg-white/5 p-6 md:grid-cols-2 md:p-10">
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-green-500">Free Website Audit</p>
            <h2 className="mb-4 text-3xl font-black uppercase text-white md:text-4xl">Find out why visitors are not becoming customers</h2>
            <p className="mb-6 text-white/70">Send us your website and we will review it free, then reply on WhatsApp with clear fixes. Free audit within 24 hours.</p>
            <ul className="space-y-3 text-white/80">
              {['Mobile speed and layout check', 'Trust and credibility gaps', 'WhatsApp and enquiry path review'].map((item) => (
                <li key={item} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />{item}</li>
              ))}
            </ul>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputClass} />
            <input required value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="Your website URL" className={inputClass} />
            <input required value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="Your WhatsApp number" className={inputClass} />
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-green-600 px-8 py-4 text-xs font-black uppercase tracking-widest text-white transition hover:bg-green-500"><MessageCircle className="h-4 w-4" /> Get My Free Audit on WhatsApp</button>
            <p className="text-center text-xs text-white/50">No backend form and no spam. This opens WhatsApp with your details prefilled.</p>
          </form>
        </div>
      </div>
    </section>
  );
};
