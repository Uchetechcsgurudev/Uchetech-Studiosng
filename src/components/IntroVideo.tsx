import React from 'react';

export const IntroVideo: React.FC = () => (
  <section className="bg-[#0a0a0a] py-16">
    <div className="container mx-auto px-6">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-xs font-black uppercase tracking-widest text-green-500">Meet Uchetech Studios</p>
        <h2 className="mb-4 text-3xl font-black uppercase text-white md:text-4xl">See how we help businesses get found and trusted online</h2>
        <p className="mb-8 text-white/70">A short introduction to the studio, our process, and what your website should be doing for your business.</p>
        <div className="aspect-video overflow-hidden rounded-3xl border border-white/10 bg-black">
          <iframe
            src="https://www.youtube-nocookie.com/embed/nZH1sGnhfzI"
            title="Uchetech Studios introduction video"
            className="h-full w-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <a href="https://youtu.be/nZH1sGnhfzI" target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-bold text-green-500 underline">Watch on YouTube</a>
      </div>
    </div>
  </section>
);
