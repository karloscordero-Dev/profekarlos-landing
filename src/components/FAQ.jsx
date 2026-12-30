import React from 'react';
import { motion } from 'framer-motion';
import { getWhatsAppUrl, trackContact } from '../config/siteConfig';

const FAQ = () => {
    const paesItems = [
        {
            question: '¿Cómo son las clases, cuánto duran y cuáles son los horarios disponibles?',
            answer: (
                <>
                    <p>
                        Todas las clases son <strong className="text-white font-semibold">100% online en vivo y quedan grabadas</strong> para que las revises cuando quieras. Cada sesión dura entre <strong className="text-white font-semibold">70 y 90 minutos</strong>, según la temática a trabajar. El horario se define directamente al conversar conmigo entre los grupos disponibles:
                    </p>
                    <ul className="mt-4 space-y-2 pl-1">
                        <li className="flex items-start gap-3">
                            <span className="text-brand-accent-gold shrink-0">—</span>
                            <span><strong className="text-white font-semibold">Intensivo Grupo 1:</strong> Lunes y miércoles a las 11:30 hrs.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-brand-accent-gold shrink-0">—</span>
                            <span><strong className="text-white font-semibold">Intensivo Grupo 2:</strong> Lunes y miércoles a las 16:00 hrs.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-brand-accent-gold shrink-0">—</span>
                            <span><strong className="text-white font-semibold">Plan Anual:</strong> Lunes a las 18:00 hrs.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-brand-accent-gold shrink-0">—</span>
                            <span><strong className="text-white font-semibold">Bases Lectoras · 1º y 2º Medio:</strong> Miércoles a las 18:00 hrs.</span>
                        </li>
                    </ul>
                </>
            )
        },
        {
            question: '¿Cuáles son los medios de pago disponibles?',
            answer: (
                <p>
                    Puedes matricularte directamente a través de <strong className="text-white font-semibold">Flow</strong> con tarjeta de crédito (en las cuotas que más te acomoden) o débito. Si prefieres puedes pagar mediante <strong className="text-white font-semibold">transferencia bancaria directa</strong>, solo escríbeme por{' '}
                    <a
                        href={getWhatsAppUrl('Hola Profe Karlos, me gustaría coordinar el pago por transferencia bancaria para los programas PAES 2027.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackContact('WhatsApp', 'FAQ Medios de Pago')}
                        className="text-emerald-400 hover:underline underline-offset-4 font-semibold"
                    >
                        WhatsApp
                    </a>{' '}
                    y coordinamos tu cupo de inmediato.
                </p>
            )
        },
        {
            question: '¿Cuál es la diferencia entre el Plan Intensivo y el Plan Anual?',
            answer: (
                <>
                    <p>
                        En ambos planes trabajamos exactamente los mismos contenidos y estrategias de Competencia Lectora. La diferencia está en el ritmo y la duración:
                    </p>
                    <ul className="mt-4 space-y-2 pl-1">
                        <li className="flex items-start gap-3">
                            <span className="text-brand-accent-gold shrink-0">—</span>
                            <span><strong className="text-white font-semibold">Plan Intensivo:</strong> 2 clases semanales desde la semana del 1 de marzo hasta mediados de junio (dependiendo de la fecha oficial de la PAES de Invierno).</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-brand-accent-gold shrink-0">—</span>
                            <span><strong className="text-white font-semibold">Plan Anual:</strong> 1 clase semanal desde el 5 de abril hasta la semana del 22 de noviembre, lo que permite un entrenamiento progresivo durante todo el año y una mayor cantidad de ensayos acumulados rumbo a la PAES Regular.</span>
                        </li>
                    </ul>
                </>
            )
        },
        {
            question: '¿Cuántos estudiantes hay por grupo y por qué es realmente personalizado?',
            answer: (
                <p>
                    Cada grupo PAES tiene un máximo estricto de <strong className="text-white font-semibold">10 alumnos</strong>. Ningún preuniversitario online tradicional trabaja con grupos tan reducidos. Esto me permite conocer a fondo a cada estudiante, identificar exactamente dónde están sus errores, acompañar su evolución clase a clase y trabajar paso a paso sus debilidades reales.
                </p>
            )
        },
        {
            question: '¿Cómo se entrega el material y cómo se revisan los ensayos?',
            answer: (
                <p>
                    Las guías de trabajo y el material exclusivo PAES 2027 se entregan clase a clase directamente a través del canal privado del curso (con respaldo en carpeta digital), para que todo sea rápido y accesible. Además, los ensayos se revisan en mi <strong className="text-white font-semibold">aplicación propia de ensayos</strong>: al terminar, traspasas tus respuestas y obtienes al instante tu puntaje, tus preguntas buenas y malas, y el desglose exacto por habilidad para atacar tus debilidades.
                </p>
            )
        }
    ];

    const mediosItems = [
        {
            question: '¿Qué pasa si mi hijo/a falta a una clase o tiene pruebas en el colegio?',
            answer: (
                <p>
                    No pierde nada: <strong className="text-white font-semibold">todas las clases quedan grabadas</strong> para que pueda verlas a su ritmo, ponerse al día si faltó o repasar antes de una evaluación en el colegio.
                </p>
            )
        },
        {
            question: '¿El curso de 1º y 2º medio sirve para estudiantes de cualquier colegio?',
            answer: (
                <p>
                    Sí. Trabajamos las habilidades transversales que exige el currículum nacional y la futura PAES: <strong className="text-white font-semibold">comprensión profunda, inferencia, síntesis y análisis crítico</strong> sobre textos expositivos (divulgación científica, periodístico) y argumentativos (columnas de opinión, crítica cultural). Esas herramientas fortalecen Lenguaje y también ayudan a leer mejor en Historia, Ciencias y Matemática, sin importar el colegio.
                </p>
            )
        },
        {
            question: '¿Este valor cubre todo el año o cómo funciona el segundo semestre?',
            answer: (
                <p>
                    El valor de <strong className="text-white font-semibold">$309.000</strong> corresponde al <strong className="text-white font-semibold">Semestre 1 (marzo a junio 2027)</strong>. El segundo semestre se abre aparte con nuevos contenidos y mayor nivel de profundidad, de modo que cada familia decide con total libertad si desea continuar.
                </p>
            )
        }
    ];

    const renderGroup = (list) => (
        <div className="space-y-4">
            {list.map((item, idx) => (
                <details
                    key={idx}
                    className="group rounded-2xl border border-white/10 bg-[#0F0F0F] open:border-brand-accent-gold/40 transition-colors duration-300"
                >
                    <summary className="flex items-center gap-4 p-5 sm:p-6 text-left text-base sm:text-lg font-medium text-white hover:text-brand-accent-gold transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-gold/60 rounded-2xl">
                        <span className="leading-snug">{item.question}</span>
                    </summary>
                    <div className="px-5 sm:px-6 pb-6 pt-1 pl-12 sm:pl-14 text-sm sm:text-base text-gray-300 font-light leading-relaxed">
                        {item.answer}
                    </div>
                </details>
            ))}
        </div>
    );

    return (
        <section
            id="faq"
            aria-labelledby="faq-heading"
            className="faq-accordion relative py-20 md:py-28 bg-brand-dark border-t border-white/5"
        >
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 md:mb-14"
                >
                    <h2
                        id="faq-heading"
                        className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-white"
                    >
                        Preguntas Frecuentes
                    </h2>
                </motion.div>

                <div className="mb-10">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-brand-accent-gold mb-4 pl-1">
                        Programas PAES 2027
                    </h3>
                    {renderGroup(paesItems)}
                </div>

                <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-4 pl-1">
                        Bases Lectoras · 1º y 2º Medio
                    </h3>
                    {renderGroup(mediosItems)}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
