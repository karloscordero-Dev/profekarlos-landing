import React from 'react';
import { motion } from 'framer-motion';
import { Youtube } from 'lucide-react';
import LiteYouTubeEmbed from './LiteYouTubeEmbed';
import { SITE_CONFIG } from '../config/siteConfig';

const YouTubeMethod = () => {
    const videos = [
        {
            id: 'nxDDamDDVj8',
            title: 'Estrategias de Comprensión Lectora'
        },
        {
            id: '8R95qJarrmI',
            title: 'Análisis de Textos PAES'
        },
        {
            id: 'fUU7CbOHFuo',
            title: 'Tips para la Competencia Lectora'
        }
    ];

    return (
        <section id="youtube" className="py-20 md:py-28 bg-brand-dark border-t border-white/5 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-14"
                >
                    <span className="text-brand-accent-gold font-bold tracking-widest uppercase text-xs mb-3 block">
                        Clases Abiertas en YouTube
                    </span>
                    <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-white mb-5 leading-tight">
                        ¿Quieres ver cómo enseño antes de decidir?
                    </h2>
                    <p className="font-sans text-gray-400 text-base sm:text-lg font-light leading-relaxed">
                        Mira estas clases grabadas de mi canal de YouTube y comprueba el nivel de análisis que trabajamos en vivo.
                    </p>
                </motion.div>

                {/* 1 col mobile / 2 col desktop; 3rd video centered neatly on desktop */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
                    {videos.map((video, index) => (
                        <div
                            key={video.id}
                            className={`rounded-2xl overflow-hidden bg-[#0F0F0F] border border-white/10 shadow-xl hover:border-brand-accent-gold/40 transition-colors ${
                                index === videos.length - 1 && videos.length % 2 === 1
                                    ? 'md:col-span-2 md:max-w-[calc(50%-1rem)] md:mx-auto w-full'
                                    : ''
                            }`}
                        >
                            <LiteYouTubeEmbed videoId={video.id} title={video.title} />
                            <div className="p-4 sm:p-5">
                                <h3 className="text-white font-serif font-bold text-base sm:text-lg">
                                    {video.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <a
                        href={SITE_CONFIG.YOUTUBE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white font-medium text-sm transition-colors"
                    >
                        <Youtube className="w-5 h-5 text-red-500" />
                        <span>Ver más clases en mi canal de YouTube</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default YouTubeMethod;
