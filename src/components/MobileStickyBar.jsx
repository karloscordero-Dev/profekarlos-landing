import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, trackContact } from '../config/siteConfig';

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
            className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-brand-dark/95 backdrop-blur-lg border-t border-white/15 px-3 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.6)]"
        >
            <div className="flex items-center gap-2 max-w-md mx-auto">
                <a
                    href="#planes"
                    className="flex-1 inline-flex items-center justify-center py-3 px-3 rounded-xl bg-brand-accent-gold hover:bg-yellow-300 text-brand-dark font-extrabold text-xs sm:text-sm tracking-wide transition-colors whitespace-nowrap"
                >
                    Ver Planes 2027
                </a>
                <a
                    href={getWhatsAppUrl('Hola Profe Karlos, tengo dudas sobre los programas PAES 2027.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContact('WhatsApp', 'Sticky Bar Móvil')}
                    className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-300 font-semibold text-xs whitespace-nowrap transition-colors"
                >
                    <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Dudas por WhatsApp</span>
                </a>
            </div>
        </div>
    );
};

export default MobileStickyBar;
