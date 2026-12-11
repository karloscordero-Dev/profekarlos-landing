import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, X, GraduationCap, Award, BookOpen, Instagram, Play } from 'lucide-react';
import testimonios1 from '../assets/Testimonios.webp';
import testimonios3 from '../assets/Testimonios 3.webp';
import testimonioVicente from '../assets/testimonio-vicente.webp';
import testimonioRenata from '../assets/testimonio-renata.webp';
import testimonioTrini from '../assets/testimonio-trini.webp';
import profeKarlosPhoto from '../assets/profe-karlos.webp';

// Array escalable: agrega nuevos casos aquí para mostrarlos automáticamente en el grid
const testimonials = [
    {
        id: 'caso-amanda',
        score: '936 PTS',
        context: 'Subió de 841 a 936 · Medicina',
        quote: 'Amanda se propuso una meta muy difícil: estudiar Medicina. Con entrenamiento estratégico subió de 841 a 936 puntos en Competencia Lectora y hoy comienza esa nueva etapa. Escucha su testimonio completo en video.',
        student: 'Amanda · Testimonio en Video',
        instagramUrl: 'https://www.instagram.com/p/DbHTFRcAn4v/',
        instagramLabel: 'Ver video en Instagram',
        isVideo: true
    },
    {
        id: 'caso-cristobal',
        score: '936 PTS',
        context: 'Subió de 650 a 936 (+286 pts)',
        quote: 'Luego de rendir 3 PAES de lenguaje sin pasar de los 700 puntos, me arriesgué con el profe Carlos y fue la mejor decisión que pude tomar. Gracias a su manera de explicar y las clases en grupos pequeños, logré algo que pensé que jamás lograría: sacar 936 puntos. Si quieres invertir bien tu dinero, es la opción ideal.',
        student: 'Cristóbal · PAES Competencia Lectora',
        instagramUrl: 'https://www.instagram.com/p/Da_k5phlXCn/?img_index=1',
        instagramLabel: 'Ver publicación en Instagram',
        isVideo: false
    },
    {
        id: 'caso-vicente',
        score: '914 PTS',
        context: 'Plan Intensivo · PAES Competencia Lectora',
        quote: "Las clases están sumamente organizadas y estructuradas, con ejercitación y apoyo en todas las fases. Recomiendo enormemente tomar su intensivo, ya que logré mejorar sustancialmente mi puntaje al mismo tiempo que me convertía en un 'buen lector'. Si comprensión lectora es tu punto débil, dale una oportunidad al Profe y te aseguro que no te decepcionará.",
        student: 'Vicente Moreira · Plan Intensivo',
        image: testimonioVicente,
        imageAlt: 'Captura original del testimonio de Vicente Moreira (914 puntos) sobre el Plan Intensivo'
    },
    {
        id: 'caso-renata',
        score: '936 PTS',
        context: 'Subió de 794 a 936 (+142 pts)',
        quote: 'Después de casi cinco meses de preparación, sentí que mejoré mucho mi estrategia al leer y analizar no solo los textos, sino también las preguntas. Todo eso me ayudó a llegar al día de la PAES con una tranquilidad que ni se compara con la del año anterior, pasando de 794 puntos a 936 y cumpliendo mi meta de ingresar a la carrera y universidad que siempre quise.',
        student: 'Renata Mahnke · Intensivo de Invierno',
        image: testimonioRenata,
        imageAlt: 'Captura original del testimonio de Renata Mahnke (subió de 794 a 936 puntos)'
    },
    {
        id: 'caso-trini',
        score: '871 PTS',
        context: 'Subió de 750 a 871 (+121 pts)',
        quote: 'De 750 pasé a 871. Profe, ese puntaje fue lo más feliz que me hizo — yo el año pasado creía que sería imposible siquiera sacar 830. ¡Fue mejor que el puntaje nacional de M1! Lo voy a recomendar 100%.',
        student: 'Trini · PAES Competencia Lectora',
        image: testimonioTrini,
        imageAlt: 'Captura original del testimonio de Trini (subió de 750 a 871 puntos)'
    },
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
    },
    {
        id: 'caso-millaray-cony',
        score: '800+ PTS',
        context: 'PAES de Invierno · Grupos reducidos',
        quotes: [
            {
                author: 'Millaray',
                text: 'Gracias a sus clases logré subir varios puntos en la PAES de Invierno. Se preocupa de tus avances de manera personal y su forma de explicar no es monótona.'
            },
            {
                author: 'Cony',
                text: 'Al ser un grupo reducido sentí mucha más confianza para participar. Nunca me habían enseñado Lenguaje desde las preguntas ni cómo abordar un texto; los textos que al principio encontraba horrorosos comenzaron a hacerse mucho más fáciles.'
            }
        ],
        student: 'Millaray y Cony · Exalumnas PAES',
        instagramUrl: 'https://www.instagram.com/p/DbFI0KkFRwx/?img_index=1',
        instagramLabel: 'Ver publicación en Instagram',
        isVideo: false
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
                            transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
                            className={`rounded-2xl border bg-[#0F0F0F] p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                                item.isVideo
                                    ? 'border-brand-accent-gold/40 shadow-[0_0_30px_rgba(255,215,0,0.08)] hover:border-brand-accent-gold/70'
                                    : 'border-white/10 hover:border-brand-accent-gold/40'
                            }`}
                        >
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-white/10">
                                    <span className="font-serif font-black text-3xl sm:text-4xl text-brand-accent-gold tracking-tight">
                                        {item.score}
                                    </span>
                                    <div className="flex flex-wrap items-center gap-2">
                                        {item.isVideo && (
                                            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-brand-dark bg-brand-accent-gold px-2.5 py-1 rounded-full">
                                                <Play className="w-3 h-3 fill-current" />
                                                Video Reel
                                            </span>
                                        )}
                                        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full">
                                            {item.context}
                                        </span>
                                    </div>
                                </div>

                                {item.quotes ? (
                                    <div className="space-y-4 mb-6">
                                        {item.quotes.map((q) => (
                                            <blockquote
                                                key={q.author}
                                                className="text-gray-200 text-sm sm:text-base font-light leading-relaxed"
                                            >
                                                <span className="text-brand-accent-gold font-semibold">{q.author}:</span>{' '}
                                                &ldquo;{q.text}&rdquo;
                                            </blockquote>
                                        ))}
                                    </div>
                                ) : (
                                    <blockquote className="text-gray-200 text-sm sm:text-base font-light leading-relaxed mb-6">
                                        {item.isVideo ? item.quote : <>&ldquo;{item.quote}&rdquo;</>}
                                    </blockquote>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5">
                                <span className="text-xs sm:text-sm text-gray-400 font-medium">
                                    {item.student}
                                </span>

                                {item.instagramUrl ? (
                                    <a
                                        href={item.instagramUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-brand-accent-gold hover:text-yellow-300 font-medium transition-colors underline decoration-brand-accent-gold/30 hover:decoration-yellow-300 underline-offset-4"
                                    >
                                        {item.isVideo ? (
                                            <Play className="w-4 h-4 shrink-0 fill-current" />
                                        ) : (
                                            <Instagram className="w-4 h-4 shrink-0" />
                                        )}
                                        <span>{item.instagramLabel}</span>
                                    </a>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => openCapture(item)}
                                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-brand-accent-gold hover:text-yellow-300 font-medium transition-colors underline decoration-brand-accent-gold/30 hover:decoration-yellow-300 underline-offset-4"
                                    >
                                        <Eye className="w-4 h-4 shrink-0" />
                                        <span>Ver captura original</span>
                                    </button>
                                )}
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
