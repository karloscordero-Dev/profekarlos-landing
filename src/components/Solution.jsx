import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, BookOpen, MessageSquare } from 'lucide-react';

const Solution = () => {
    const pillars = [
        {
            icon: MessageSquare,
            title: 'Feedback real en vivo',
            text: 'Con máximo 10 estudiantes por grupo, revisamos exactamente por qué elegiste un distractor y corregimos tu criterio en el momento.'
        },
        {
            icon: BarChart3,
            title: 'App de Ensayos con Diagnóstico por Habilidad',
            text: 'Al terminar tus ensayos, traspasas tus respuestas a mi app y obtienes al instante tu puntaje, tus preguntas buenas y malas, y el desglose exacto por habilidad para atacar tus debilidades.'
        },
        {
            icon: BookOpen,
            title: 'Todo grabado + Bitácora ProfeKarlos',
            text: 'Si faltas o quieres repasar antes de una prueba del colegio, tienes cada sesión grabada y tu ruta de estudio ordenada semana a semana.'
        }
    ];

    return (
        <section id="metodologia" className="relative py-20 md:py-28 bg-brand-dark border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto text-center mb-14 md:mb-16"
                >
                    <span className="text-brand-accent-gold font-bold tracking-widest uppercase text-xs mb-3 block">
                        Entrenamiento Estratégico
                    </span>
                    <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-tight">
                        Más que clases tradicionales, vamos a trabajar con un{' '}
                        <span className="text-brand-accent-gold">entrenamiento estratégico</span> para potenciar tus habilidades lectoras
                    </h2>
                    <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed max-w-3xl mx-auto">
                        Trabajamos con papers, ensayos y textos de alta exigencia, desarmando pregunta por pregunta cómo se construyen los distractores para que el día de la PAES sepas cómo diferenciar entre dos alternativas que parecen correctas.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {pillars.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="rounded-2xl border border-white/10 bg-[#0F0F0F] p-7 sm:p-8 flex flex-col hover:border-brand-accent-gold/40 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-xl bg-brand-accent-gold/10 border border-brand-accent-gold/20 flex items-center justify-center text-brand-accent-gold mb-5 shrink-0">
                                <item.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-white font-serif font-bold text-xl mb-3 leading-snug">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed">
                                {item.text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Solution;
