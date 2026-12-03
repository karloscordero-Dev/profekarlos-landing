import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, X, GraduationCap, Award, BookOpen } from 'lucide-react';
import testimonios1 from '../assets/Testimonios.webp';
import testimonios3 from '../assets/Testimonios 3.webp';
import profeKarlosPhoto from '../assets/profe-karlos.webp';

// Array escalable: agrega nuevos casos aquí para mostrarlos automáticamente en el grid
const testimonials = [
    {
        id: 'caso-963',
        score: '963 PTS',
        context: 'PAES Competencia Lectora',
        quote: 'Profe, muchas gracias por sus enseñanzas, saqué 963 puntos en la prueba. ¡Le agradezco mucho el trabajo realizado y el método que me enseñó!',
        student: 'Estudiante PAES',
        image: testimonios3,
        imageAlt: 'Captura original del testimonio de estudiante con 963 puntos en la PAES'
    },
    {
        id: 'caso-916',
        score: '916 PTS',
        context: 'Competencia Lectora · 975 en M1',
        quote: 'Le cuento que me fue súper bien, saqué 916 en Competencia lectora y 975 en M1. Estoy súper contento, le agradezco todo el entrenamiento que estuvimos trabajando este año.',
        student: 'Estudiante PAES',
        image: testimonios3,
        imageAlt: 'Captura original del testimonio de estudiante con 916 puntos en Competencia Lectora'
    },
    {
        id: 'caso-900',
        score: '900 PTS',
        context: 'PAES Competencia Lectora',
        quote: 'En Lenguaje saqué 900 y en Matemática 810. ¡Muchas gracias profe!',
        student: 'Estudiante PAES 2026',
        image: testimonios1,
        imageAlt: 'Captura original del testimonio de estudiante con 900 puntos en Lenguaje'
    },
    {
        id: 'caso-870',
        score: '870 PTS',
        context: 'Subió +220 pts (de 650 promedio a 870 real)',
        quote: 'Logré subir de 650 puntos promedio en ensayos de lenguaje a 870 en la PAES real. Sin su ayuda es indiscutible que no podría haber logrado ni la mitad de ese avance. Logré entrar a la universidad y carrera de mis sueños.',
        student: 'Estudiante · Admisión Universitaria',
        image: testimonios1,
        imageAlt: 'Captura original del testimonio de estudiante que subió de 650 a 870 puntos en la PAES'
    }
];

const Testimonials = () => {
    const [activeCapture, setActiveCapture] = useState(null);
    const dialogRef = useRef(null);

    const openCapture = (item) => {
        setActiveCapture(item);
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) {
            dialog.showModal();
        }
    };

    const closeCapture = () => {
        const dialog = dialogRef.current;
        if (dialog && dialog.open) {
            dialog.close();
        }
    };

    // Fallback obligatorio para navegadores sin soporte nativo de closedby (ej. Safari)
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handleClose = () => {
            setActiveCapture(null);
        };

        const handleBackdropClick = (event) => {
            if ('closedBy' in HTMLDialogElement.prototype) return;
            if (event.target !== dialog) return;

            const rect = dialog.getBoundingClientRect();
            const isInsideDialog =
                rect.top <= event.clientY &&
                event.clientY <= rect.top + rect.height &&
                rect.left <= event.clientX &&
                event.clientX <= rect.left + rect.width;

            if (!isInsideDialog) {
                dialog.close();
            }
        };

        dialog.addEventListener('close', handleClose);
        dialog.addEventListener('click', handleBackdropClick);
        return () => {
            dialog.removeEventListener('close', handleClose);
            dialog.removeEventListener('click', handleBackdropClick);
        };
    }, []);

    return (
        <section id="resultados" className="relative py-20 md:py-28 bg-brand-dark border-t border-white/5 overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-14"
                >
                    <span className="text-brand-accent-gold font-bold tracking-widest uppercase text-xs mb-3 block">
                        Resultados Reales
                    </span>
                    <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4 leading-tight">
                        El impacto del <span className="text-brand-accent-gold">entrenamiento estratégico</span>
                    </h2>
                    <p className="text-gray-400 text-base sm:text-lg font-light">
                        Mensajes reales de estudiantes que entrenaron conmigo y alcanzaron el puntaje que necesitaban.
                    </p>
                </motion.div>

                {/* Scalable 1-col mobile / 2-col desktop Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16 md:mb-20">
                    {testimonials.map((item, idx) => (
                        <motion.article
                            key={item.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.08 }}
                            className="rounded-2xl border border-white/10 bg-[#0F0F0F] p-6 sm:p-8 flex flex-col justify-between hover:border-brand-accent-gold/40 transition-colors"
                        >
                            <div>
                                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4 pb-4 border-b border-white/10">
                                    <span className="font-serif font-black text-3xl sm:text-4xl text-brand-accent-gold tracking-tight">
                                        {item.score}
                                    </span>
                                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full">
                                        {item.context}
                                    </span>
                                </div>
                                <blockquote className="text-gray-200 text-sm sm:text-base font-light leading-relaxed mb-6">
                                    &ldquo;{item.quote}&rdquo;
                                </blockquote>
                            </div>

                            <div className="flex items-center justify-between gap-4 pt-3 border-t border-white/5">
                                <span className="text-xs sm:text-sm text-gray-400 font-medium">
                                    {item.student}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => openCapture(item)}
                                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-brand-accent-gold hover:text-yellow-300 font-medium transition-colors underline decoration-brand-accent-gold/30 hover:decoration-yellow-300 underline-offset-4"
                                >
                                    <Eye className="w-4 h-4 shrink-0" />
                                    <span>Ver captura original</span>
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Authority Block: Sobre Profe Karlos */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="rounded-3xl border border-brand-accent-gold/30 bg-[#0F0F0F] p-6 sm:p-10 lg:p-12 shadow-[0_0_40px_rgba(255,215,0,0.08)]"
                >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
                        <div className="md:col-span-5 lg:col-span-4 flex justify-center">
                            <div className="relative w-full max-w-[280px] md:max-w-none rounded-2xl overflow-hidden border border-brand-accent-gold/30 shadow-2xl">
                                <img
                                    src={profeKarlosPhoto}
                                    alt="Carlos Cordero — Profe Karlos, Licenciado en Lengua y Literatura y Profesor de la Universidad de Chile"
                                    width={764}
                                    height={1024}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-auto object-cover block"
                                />
                            </div>
                        </div>

                        <div className="md:col-span-7 lg:col-span-8">
                            <span className="text-brand-accent-gold font-bold tracking-widest uppercase text-xs mb-3 block">
                                Quién te entrena
                            </span>
                            <h3 className="font-serif font-black text-2xl sm:text-3xl md:text-4xl text-white mb-5 leading-tight">
                                Carlos Cordero <span className="text-brand-accent-gold">(Profe Karlos)</span>
                            </h3>
                            <p className="text-gray-200 text-base sm:text-lg font-light leading-relaxed mb-6">
                                Soy Carlos Cordero (Profe Karlos), Licenciado en Lengua y Literatura y Profesor de la Universidad de Chile, con casi 20 años preparando estudiantes para la admisión universitaria y la PAES. Diseñé este entrenamiento para que domines Competencia Lectora con método y llegues al puntaje que necesitas para tu carrera.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-200 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl">
                                    <GraduationCap className="w-4 h-4 text-brand-accent-gold shrink-0" />
                                    Universidad de Chile
                                </span>
                                <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-200 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl">
                                    <Award className="w-4 h-4 text-brand-accent-gold shrink-0" />
                                    Casi 20 años de experiencia
                                </span>
                                <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-200 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl">
                                    <BookOpen className="w-4 h-4 text-brand-accent-gold shrink-0" />
                                    Especialista PAES Competencia Lectora
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Native <dialog> Lightbox with closedby="any" + Safari fallback */}
            <dialog
                ref={dialogRef}
                closedby="any"
                aria-labelledby="lightbox-title"
                className="lightbox-dialog bg-transparent p-0 m-auto max-w-3xl w-[calc(100%-2rem)] overflow-visible"
            >
                <div className="rounded-2xl border border-white/15 bg-[#111111] overflow-hidden shadow-2xl">
                    <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
                        <div>
                            <h3 id="lightbox-title" className="font-serif font-bold text-lg text-white">
                                {activeCapture ? `Captura original · ${activeCapture.score}` : 'Captura original'}
                            </h3>
                            {activeCapture && (
                                <p className="text-xs text-gray-400">{activeCapture.context}</p>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={closeCapture}
                            aria-label="Cerrar captura original"
                            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    {activeCapture && (
                        <div className="p-3 sm:p-4 bg-black flex justify-center max-h-[75vh] overflow-y-auto">
                            <img
                                src={activeCapture.image}
                                alt={activeCapture.imageAlt}
                                className="max-w-full h-auto rounded-lg object-contain"
                            />
                        </div>
                    )}
                </div>
            </dialog>
        </section>
    );
};

export default Testimonials;
