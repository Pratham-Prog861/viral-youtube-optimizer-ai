import React from 'react';
import { Navbar } from './components/landing/Navbar';
import { Hero } from './components/landing/Hero';
import { Features } from './components/landing/Features';
import { HowItWorks } from './components/landing/HowItWorks';
import { ThumbnailsShowcase } from './components/landing/ThumbnailsShowcase';
import { Benefits } from './components/landing/Benefits';
import { Testimonials } from './components/landing/Testimonials';
import { FAQ } from './components/landing/FAQ';
import { CTA } from './components/landing/CTA';
import { Footer } from './components/landing/Footer';


function App() {
    return (
        <div className="bg-slate-950 text-slate-200 min-h-screen font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
            <Navbar />
            <main>
                <Hero />
                <Features />
                <HowItWorks />
                <ThumbnailsShowcase />
                <Benefits />
                <Testimonials />
                <FAQ />
                <CTA />
            </main>
            <Footer />
        </div>
    );
}

export default App;