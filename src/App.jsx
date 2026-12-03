import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LaRealidad from './components/LaRealidad';
import Solution from './components/Solution';
import Testimonials from './components/Testimonials';
import HowItWorks from './components/HowItWorks';
import Programs from './components/Programs';
import YouTubeMethod from './components/YouTubeMethod';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';

function App() {
    return (
        <div className="bg-brand-dark min-h-screen font-sans selection:bg-brand-accent-gold selection:text-brand-dark overflow-x-hidden">
            <Navbar />

            <main>
                <Hero />
                <LaRealidad />
                <Solution />
                <Testimonials />
                <HowItWorks />
                <Programs />
                <YouTubeMethod />
                <FAQ />
            </main>

            <Footer />
            <MobileStickyBar />
        </div>
    );
}

export default App;
