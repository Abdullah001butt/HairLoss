/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Timeline from './components/Timeline';
import NorwoodScale from './components/NorwoodScale';
import TreatmentInfo from './components/TreatmentInfo';
import ClinicalStats from './components/ClinicalStats';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <Timeline />
        <NorwoodScale />
        <TreatmentInfo />
        <ClinicalStats />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
