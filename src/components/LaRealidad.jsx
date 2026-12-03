import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Brain, XCircle } from 'lucide-react';

const LaRealidad = () => {
    const problems = [
        {
            icon: <XCircle className="w-7 h-7 text-brand-red" />,
            title: 'El Nuevo Estándar DEMRE',
            desc: 'El DEMRE dejó atrás los distractores absurdos. Hoy mezcla palabras reales de distintos párrafos en relaciones falsas y te enfrenta a dos opciones casi iguales donde un solo verbo o matiz cambia la respuesta.'
        },
        {
            icon: <AlertTriangle className="w-7 h-7 text-brand-red" />,
            title: 'El Abismo de la Complejidad',
            desc: 'Practicar con lecturas livianas y respuestas evidentes ya no sirve. En la prueba real, la alternativa correcta exige abstracción y precisión, mientras el distractor te tienta repitiendo frases literales del texto.'
        },
        {
            icon: <Brain className="w-7 h-7 text-brand-red" />,
            title: 'El Mito del Tiempo',
            desc: 'Pierdes minutos valiosos dudando entre dos alternativas que parecen correctas. Sin un método claro para analizar qué exige cada pregunta y descartar rápido los distractores, el cansancio te pasa la cuenta en la segunda mitad de la prueba.'
        }
    ];

    return (
        <section id="la-realidad" className="relative py-20 md:py-28 bg-brand-dark overflow-hidden border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-4xl mx-auto mb-14 md:mb-16"
                >
                    <span className="text-brand-red font-bold tracking-widest uppercase text-xs mb-3 block">
                        La Realidad de la PAES
                    </span>
                    <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-white mb-5 leading-tight">
                        Por qué estudiar &lsquo;como siempre&rsquo; ya no alcanza para la PAES actual
                    </h2>
                    <p className="text-gray-400 text-base sm:text-lg font-light leading-relaxed max-w-3xl mx-auto">
                        La prueba subió el nivel de sus preguntas. Entender la lectura es apenas el primer paso; el verdadero puntaje se define al descartar alternativas casi idénticas.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {problems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-[#0F0F0F] border border-white/10 p-7 sm:p-8 rounded-2xl hover:border-brand-red/40 transition-colors group"
                        >
                            <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                                {item.icon}
                            </div>
                            <h3 className="text-white font-serif font-bold text-xl mb-3 group-hover:text-brand-red transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LaRealidad;
