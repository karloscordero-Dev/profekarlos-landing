import React from 'react';
import { ArrowRight, Award, Users, Video } from 'lucide-react';
import LiteYouTubeEmbed from './LiteYouTubeEmbed';

const Hero = () => {
    const trustHighlights = [
        {
            icon: Award,
            text: 'Estudiantes sobre 900+ puntos'
        },
        {
            icon: Users,
            text: 'Máx. 10 alumnos por grupo'
        },
        {
            icon: Video,
            text: '100% en vivo + grabaciones'
        }
    ];

    return (
        <section
            id="inicio"
            className="relative pt-24 sm:pt-28 md:pt-36 pb-14 md:pb-24 overflow-hidden bg-brand-dark"
        >
            {/* Dynamic Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-brand-midnight/50 to-brand-dark" />
                <div className="absolute top-[-20%] right-[-10%] w-[640px] h-[640px] bg-brand-accent-gold/5 rounded-full blur-[120px] mix-blend-screen" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[520px] h-[520px] bg-blue-900/10 rounded-full blur-[100px] mix-blend-screen" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
                {/* Mobile quick stage selector */}
                <nav
                    aria-label="Selector rápido por etapa escolar"
                    className="md:hidden mb-5 flex items-center justify-between gap-1.5 p-1.5 rounded-2xl bg-white/[0.04] border border-white/10"
                >
                    <a
                        href="#medios-1-2"
                        className="flex-1 text-center py-2 px-2 rounded-xl text-[11px] font-bold text-gray-200 hover:bg-brand-accent-gold/15 hover:text-brand-accent-gold transition-colors whitespace-nowrap"
                    >
                        1º–2º Medio
                    </a>
                    <span className="text-white/20 text-xs" aria-hidden="true">·</span>
                    <a
                        href="#plan-anual"
                        className="flex-1 text-center py-2 px-2 rounded-xl text-[11px] font-bold text-gray-200 hover:bg-brand-accent-gold/15 hover:text-brand-accent-gold transition-colors whitespace-nowrap"
                    >
                        3º–4º Medio
                    </a>
                    <span className="text-white/20 text-xs" aria-hidden="true">·</span>
                    <a
                        href="#plan-intensivo"
                        className="flex-1 text-center py-2 px-2 rounded-xl text-[11px] font-bold text-gray-200 hover:bg-brand-accent-gold/15 hover:text-brand-accent-gold transition-colors whitespace-nowrap"
                    >
                        Egresados
                    </a>
                </nav>

                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Left / Above-the-Fold Mobile Stack — No opacity:0 delay for instant LCP */}
                    <div className="lg:col-span-7 flex flex-col items-start">
                        {/* Top Badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-accent-gold/30 bg-brand-accent-gold/10 mb-5">
                            <span className="w-2 h-2 rounded-full bg-brand-accent-gold animate-pulse shrink-0" />
                            <span className="text-brand-accent-gold text-[11px] sm:text-xs font-bold uppercase tracking-wider leading-tight">
                                PREVENTA 2027 · MÁXIMO 10 ALUMNOS POR GRUPO
                            </span>
                        </div>

                        {/* H1 */}
                        <h1 className="font-serif font-black text-[1.85rem] sm:text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.12] text-white tracking-tight mb-5">
                            Alcanza tu máximo puntaje con una metodología probada con estudiantes que llegaron a los{' '}
                            <span className="text-brand-accent-gold">900+ puntos</span> en la PAES.
                        </h1>

                        {/* Subtitle */}
                        <p className="text-gray-300 text-base sm:text-lg md:text-xl font-light leading-relaxed border-l-2 border-brand-accent-gold/60 pl-4 sm:pl-5 mb-6 max-w-2xl">
                            Clases 100% online en vivo (y grabadas) con el Profe Karlos. Grupos reducidos, feedback real y app de ensayos para analizar tus debilidades.
                        </p>

                        {/* Single Primary CTA */}
                        <div className="w-full sm:w-auto mb-3">
                            <a
                                href="#planes"
                                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-brand-accent-gold hover:bg-yellow-300 text-brand-dark font-extrabold text-sm sm:text-base tracking-wide rounded-xl shadow-[0_0_30px_rgba(255,215,0,0.25)] transition-all duration-200"
                            >
                                <span>VER PLANES Y PREVENTA 2027</span>
                                <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>

                        {/* Micro-copy below CTA */}
                        <p className="text-xs sm:text-sm text-gray-400 font-light mb-6">
                            Precios congelados hasta el 31 de dic · Pago seguro vía Flow o transferencia
                        </p>

                        {/* Compact 3-Column Credibility Bar */}
                        <div className="w-full grid grid-cols-3 gap-2 sm:gap-3 pt-4 border-t border-white/10">
                            {trustHighlights.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1.5 sm:gap-2.5 rounded-xl bg-white/[0.03] border border-white/10 p-2.5 sm:p-3"
                                >
                                    <item.icon className="w-4 h-4 text-brand-accent-gold shrink-0 sm:mt-0.5" />
                                    <span className="text-[11px] sm:text-xs md:text-sm text-gray-200 font-medium leading-snug">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Lightweight YouTube Facade (zero video hosted on Vercel) */}
                    <div className="lg:col-span-5 relative">
                        <div className="absolute -inset-3 bg-gradient-to-tr from-brand-accent-gold/10 to-brand-red/10 rounded-[2rem] blur-2xl opacity-40 pointer-events-none" />
                        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-black">
                            <LiteYouTubeEmbed
                                videoId="5l4O5tQz0W0"
                                title="Preparación PAES Competencia Lectora — Profe Karlos"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
