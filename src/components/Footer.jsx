import React from 'react';
import { ArrowRight, Instagram, MessageCircle, Youtube, Mail } from 'lucide-react';
import logo from '../assets/logo.webp';
import { SITE_CONFIG, trackContact } from '../config/siteConfig';

const Footer = () => {
    return (
        <>
            {/* Banner de Cierre Final */}
            <section className="relative py-20 md:py-24 bg-brand-dark border-t border-white/5 overflow-hidden">
                <div className="max-w-5xl mx-auto px-4 sm:px-6">
                    <div className="rounded-3xl border-2 border-brand-accent-gold/60 bg-gradient-to-b from-[#141414] to-[#0B0B0B] p-8 sm:p-12 md:p-14 text-center shadow-[0_0_50px_rgba(255,215,0,0.12)]">
                        <span className="inline-block px-3.5 py-1 rounded-full bg-brand-accent-gold/15 border border-brand-accent-gold/30 text-brand-accent-gold text-xs font-bold uppercase tracking-widest mb-5">
                            Preventa 2027 · Cupos Limitados
                        </span>
                        <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-white mb-5 leading-tight max-w-3xl mx-auto">
                            Asegura tu precio de preventa 2027 antes del 31 de diciembre
                        </h2>
                        <p className="text-gray-300 text-base sm:text-lg font-light max-w-2xl mx-auto mb-8 leading-relaxed">
                            Máximo 10 alumnos por grupo, clases 100% online en vivo y grabadas, y diagnóstico real por habilidad en cada ensayo.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href="#planes"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-brand-accent-gold hover:bg-yellow-300 text-brand-dark font-extrabold text-base tracking-wide transition-colors shadow-[0_0_25px_rgba(255,215,0,0.25)]"
                            >
                                <span>VER PLANES 2027</span>
                                <ArrowRight className="w-5 h-5" />
                            </a>

                            <div className="flex items-center justify-center gap-3 w-full sm:w-auto">
                                <a
                                    href={SITE_CONFIG.INSTAGRAM_DM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackContact('Instagram DM', 'Banner Cierre Final')}
                                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm transition-colors"
                                >
                                    <Instagram className="w-4 h-4 text-brand-accent-gold" />
                                    <span>Instagram</span>
                                </a>
                                <a
                                    href={SITE_CONFIG.MESSENGER_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackContact('Messenger', 'Banner Cierre Final')}
                                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm transition-colors"
                                >
                                    <MessageCircle className="w-4 h-4 text-brand-accent-gold" />
                                    <span>Messenger</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer Formal */}
            <footer
                id="redes"
                className="bg-[#070707] border-t border-white/10 pt-14 pb-28 md:pb-14 text-gray-400"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
                        {/* Brand column */}
                        <div className="md:col-span-5">
                            <a href="#inicio" className="inline-flex items-center gap-3 mb-4">
                                <img src={logo} alt="ProfeKarlos Logo" width={40} height={40} className="h-10 w-auto" />
                                <span className="font-serif font-bold text-xl text-white">ProfeKarlos</span>
                            </a>
                            <p className="text-sm font-light leading-relaxed max-w-sm mb-4">
                                Entrenamiento estratégico para la PAES de Competencia Lectora por Carlos Cordero (Universidad de Chile). Clases 100% online en vivo y grabadas.
                            </p>
                            {SITE_CONFIG.CONTACT_EMAIL && (
                                <a
                                    href={`mailto:${SITE_CONFIG.CONTACT_EMAIL}`}
                                    className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-brand-accent-gold transition-colors"
                                >
                                    <Mail className="w-4 h-4 text-brand-accent-gold" />
                                    <span>{SITE_CONFIG.CONTACT_EMAIL}</span>
                                </a>
                            )}
                        </div>

                        {/* Quick links */}
                        <div className="md:col-span-3">
                            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                                Navegación
                            </h3>
                            <ul className="space-y-2.5 text-sm">
                                <li>
                                    <a href="#planes" className="hover:text-brand-accent-gold transition-colors">
                                        Planes 2027
                                    </a>
                                </li>
                                <li>
                                    <a href="#resultados" className="hover:text-brand-accent-gold transition-colors">
                                        Resultados Reales
                                    </a>
                                </li>
                                <li>
                                    <a href="#metodologia" className="hover:text-brand-accent-gold transition-colors">
                                        Metodología
                                    </a>
                                </li>
                                <li>
                                    <a href="#faq" className="hover:text-brand-accent-gold transition-colors">
                                        Preguntas Frecuentes
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Contact & Social */}
                        <div className="md:col-span-4">
                            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                                Contacto y Redes
                            </h3>
                            <div className="flex flex-wrap gap-3 mb-4">
                                <a
                                    href={SITE_CONFIG.INSTAGRAM_DM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackContact('Instagram DM', 'Footer')}
                                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm text-gray-200 transition-colors"
                                >
                                    <Instagram className="w-4 h-4 text-brand-accent-gold" />
                                    <span>Instagram DM</span>
                                </a>
                                <a
                                    href={SITE_CONFIG.MESSENGER_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackContact('Messenger', 'Footer')}
                                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm text-gray-200 transition-colors"
                                >
                                    <MessageCircle className="w-4 h-4 text-brand-accent-gold" />
                                    <span>Messenger</span>
                                </a>
                            </div>
                            <div className="flex items-center gap-4 text-xs sm:text-sm">
                                <a
                                    href={SITE_CONFIG.INSTAGRAM_PROFILE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors"
                                >
                                    Instagram
                                </a>
                                <span className="text-white/20">·</span>
                                <a
                                    href={SITE_CONFIG.TIKTOK_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors"
                                >
                                    TikTok
                                </a>
                                <span className="text-white/20">·</span>
                                <a
                                    href={SITE_CONFIG.YOUTUBE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                                >
                                    <Youtube className="w-4 h-4 text-red-500" />
                                    <span>YouTube</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Conditions & Copyright */}
                    <div className="pt-8 flex flex-col md:flex-row justify-between gap-4 text-xs text-gray-500 leading-relaxed">
                        <p className="max-w-3xl">
                            Condiciones de matrícula: Valores promocionales de preventa 2027 válidos hasta el 31 de diciembre de 2026. Cupos sujetos a disponibilidad por grupo (máximo 10 estudiantes). Pagos procesados de forma segura mediante Flow o transferencia bancaria directa previa coordinación de horario.
                        </p>
                        <p className="shrink-0">
                            © 2026 ProfeKarlos · Todos los derechos reservados.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;
