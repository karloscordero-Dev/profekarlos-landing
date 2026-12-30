import React, { useState, useEffect } from 'react';
import logo from '../assets/logo.webp';
import { SITE_CONFIG } from '../config/siteConfig';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'La Realidad', link: '#la-realidad' },
        { name: 'Metodología', link: '#metodologia' },
        { name: 'Resultados', link: '#resultados' },
        { name: 'Planes 2027', link: '#planes' },
        { name: '1° y 2° Medio', link: '#medios-1-2' },
        { name: 'FAQ', link: '#faq' }
    ];

    return (
        <nav
            aria-label="Navegación principal"
            className={`fixed top-0 w-full z-[100] transition-all duration-300 border-b ${
                scrolled
                    ? 'bg-brand-dark/90 backdrop-blur-xl border-white/10 py-2.5'
                    : 'bg-brand-dark/60 backdrop-blur-md border-transparent py-3.5 md:py-5'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center gap-3">
                {/* Brand */}
                <a href="#inicio" className="flex items-center gap-2.5 shrink-0 group">
                    <img
                        src={logo}
                        alt="ProfeKarlos Logo"
                        width={48}
                        height={48}
                        className="h-11 sm:h-14 md:h-16 w-auto transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="text-white font-serif font-bold text-lg sm:text-xl md:text-2xl tracking-tight">
                        ProfeKarlos
                    </span>
                </a>

                {/* Desktop Nav Links */}
                <div className="hidden lg:flex items-center gap-7 text-gray-300 text-sm font-medium tracking-wide">
                    {navLinks.map((item) => (
                        <a
                            key={item.name}
                            href={item.link}
                            className="relative group hover:text-brand-accent-gold transition-colors duration-200"
                        >
                            <span>{item.name}</span>
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent-gold transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* Actions (always visible on mobile + desktop) */}
                <div className="flex items-center gap-3 shrink-0">
                    {SITE_CONFIG.STUDENT_APP_URL && (
                        <a
                            href={SITE_CONFIG.STUDENT_APP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden md:inline-flex items-center text-xs lg:text-sm text-gray-300 hover:text-white border border-white/15 hover:border-white/30 py-2 px-4 rounded-lg transition-colors"
                        >
                            Acceso Alumnos
                        </a>
                    )}
                    <a
                        href="#planes"
                        className="inline-flex items-center justify-center bg-brand-accent-gold hover:bg-yellow-300 text-brand-dark font-bold py-2 px-3.5 sm:py-2.5 sm:px-5 rounded-xl text-xs sm:text-sm tracking-wide transition-colors shadow-[0_0_20px_rgba(255,215,0,0.2)] whitespace-nowrap"
                    >
                        Ver Planes 2027
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
