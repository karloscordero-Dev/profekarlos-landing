import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
    const steps = [
        {
            number: '01',
            title: 'Eliges tu plan y coordinamos horario',
            desc: 'Revisas el Plan Intensivo o Anual y me escribes por Instagram o Messenger para confirmar el horario que mejor te calza según tu colegio o rutina (o pasas directo a matricular si ya lo tienes definido).'
        },
        {
            number: '02',
            title: 'Realizas el pago y aseguras tu cupo',
            desc: 'Congelas el valor de preventa 2027 pagando de forma segura vía Flow (tarjeta de crédito/débito) o transferencia bancaria.'
        },
        {
            number: '03',
            title: 'Comienzas el entrenamiento',
            desc: 'Accedes a tus clases en vivo y grabadas, material exclusivo PAES 2027, tu Bitácora y a mi app de ensayos, donde traspasas tus respuestas para ver al instante tu puntaje, buenas/malas y el desglose por habilidad.'
        }
    ];

    return (
        <section id="como-funciona" className="relative py-20 md:py-28 bg-brand-dark border-t border-white/5">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-14"
                >
                    <span className="text-brand-accent-gold font-bold tracking-widest uppercase text-xs mb-3 block">
                        Proceso Simple
                    </span>
                    <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-white leading-tight">
                        Cómo asegurar tu cupo en <span className="text-brand-accent-gold">3 pasos</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="relative rounded-2xl border border-white/10 bg-[#0F0F0F] p-7 sm:p-8 flex flex-col"
                        >
                            <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-accent-gold/15 border border-brand-accent-gold/30 text-brand-accent-gold font-serif font-black text-lg mb-5">
                                {step.number}
                            </span>
                            <h3 className="font-serif font-bold text-xl text-white mb-3 leading-snug">
                                {step.title}
                            </h3>
                            <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
