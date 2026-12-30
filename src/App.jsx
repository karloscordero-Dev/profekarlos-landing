import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LaRealidad from './components/LaRealidad';
import Solution from './components/Solution';
import Testimonials from './components/Testimonials';
import HowItWorks from './components/HowItWorks';
import Programs from './components/Programs';
import YouTubeMethod from './components/YouTubeMethod';
import BasesLectoras from './components/BasesLectoras';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import Gracias from './components/Gracias';

function App({ pathname }) {
    const currentPath =
        pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');

    if (currentPath === '/gracias' || currentPath === '/gracias/') {
        return <Gracias />;
    }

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
                <BasesLectoras />
                <FAQ />
            </main>

            <Footer />
            <MobileStickyBar />
        </div>
    );
}

export default App;
