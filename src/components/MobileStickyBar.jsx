import React, { useState, useEffect } from 'react';
import { Instagram } from 'lucide-react';
import { SITE_CONFIG, trackContact } from '../config/siteConfig';

const MobileStickyBar = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > 420);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!visible) return null;

    return (
        <div
            role="region"
            aria-label="Acciones rápidas"
            className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-brand-dark/95 backdrop-blur-lg border-t border-white/15 px-3.5 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.6)]"
        >
            <div className="flex items-center gap-2.5 max-w-md mx-auto">
                <a
                    href="#planes"
                    className="flex-1 inline-flex items-center justify-center py-3 px-4 rounded-xl bg-brand-accent-gold hover:bg-yellow-300 text-brand-dark font-extrabold text-sm tracking-wide transition-colors"
                >
                    Ver Planes 2027
                </a>
                <a
                    href={SITE_CONFIG.INSTAGRAM_DM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContact('Instagram DM', 'Sticky Bar Móvil')}
                    className="inline-flex items-center justify-center gap-1.5 py-3 px-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs whitespace-nowrap transition-colors"
                >
                    <Instagram className="w-4 h-4 text-brand-accent-gold shrink-0" />
                    <span>Dudas por IG</span>
                </a>
            </div>
        </div>
    );
};

export default MobileStickyBar;
