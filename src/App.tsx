/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Agitation } from './components/Agitation';
import { Portfolio } from './components/Portfolio';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { MegaOffer } from './components/MegaOffer';
import { Founder } from './components/Founder';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Agitation />
        <Portfolio />
        <Services />
        <Gallery />
        <MegaOffer />
        <Founder />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
