import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl, trackInitiateCheckout, trackContact } from '../config/siteConfig';

const BasesLectoras = () => {
    const features = [
        '1 sesión semanal en vivo (miércoles 18:00 hrs) y todas las clases quedan grabadas.',
        'Entrenamiento en comprensión profunda, inferencia, síntesis y análisis crítico.',
        'Análisis de textos enfocado en género expositivo (divulgación científica, periodístico, etc.) y argumentativo (columnas de opinión, crítica cultural, etc.).',
        'Guía con actividades prácticas en cada sesión para aplicar las estrategias desde el primer día.',
        'Recomendaciones lectoras acordes al nivel para fomentar el hábito lector y ampliar vocabulario.'
    ];

    const hasFlowUrl = Boolean(SITE_CONFIG.FLOW_URL_MEDIOS_12);
    const primaryHref = hasFlowUrl
        ? SITE_CONFIG.FLOW_URL_MEDIOS_12
        : getWhatsAppUrl(
              'Hola Profe Karlos, quiero inscribir a mi hijo/a en el curso de 1º y 2º Medio (Semestre 1).'
          );

    const handlePrimaryClick = () => {
        if (hasFlowUrl) {
            trackInitiateCheckout('Bases Lectoras · 1º y 2º Medio', 309000);
        } else {
            trackContact('WhatsApp', 'Bases Lectoras 1º y 2º Medio - Inscripción');
        }
    };

    return (
        <section id="medios-1-2" className="scroll-mt-24 relative py-20 md:py-28 bg-brand-dark border-t border-white/5">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4 leading-tight">
                        ¿Estudias en 1<sup className="font-sans text-[0.5em] font-bold">º</sup> o 2<sup className="font-sans text-[0.5em] font-bold">º</sup> Medio?
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg font-light max-w-2xl mx-auto">
                        Construye una base lectora sólida desde temprano y mejora tu desempeño en Lenguaje antes de llegar a 3º y 4º medio.
                    </p>
                </motion.div>

                {/* Sintética, misma estética que las tarjetas PAES */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-xl mx-auto relative p-7 sm:p-10 md:p-11 rounded-3xl bg-[#0F0F0F] flex flex-col border-2 border-brand-accent-gold shadow-[0_0_45px_rgba(255,215,0,0.18)]"
                >
                    {/* Top Badge */}
                    <div className="flex justify-center mb-5">
                        <span className="inline-block px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-center bg-brand-accent-gold text-brand-dark shadow-[0_0_20px_rgba(255,215,0,0.3)] leading-snug">
                            1º y 2º Medio · Semestre 1
                        </span>
                    </div>

                    {/* Header */}
                    <div className="text-center mb-5">
                        <h3 className="font-serif font-black text-2xl sm:text-3xl text-white mb-2.5 leading-tight">
                            Bases Lectoras · 1<sup className="font-sans text-[0.5em] font-bold">º</sup> y 2<sup className="font-sans text-[0.5em] font-bold">º</sup> Medio
                        </h3>
                        <p className="text-sm sm:text-base text-emerald-400 font-semibold tracking-wider uppercase mb-1">
                            MARZO – JUNIO 2027
                        </p>
                        <p className="text-xs sm:text-sm text-gray-400 font-light">
                            Miércoles · 18:00 hrs · Online en vivo y clases grabadas
                        </p>
                    </div>

                    {/* Ideal for pill */}
                    <div className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-2.5 text-center mb-6">
                        <p className="text-xs sm:text-sm text-gray-200 font-normal leading-snug">
                            Acompañamiento personalizado · Cupos limitados · Apoyo cercano en Lenguaje y habilidades lectoras.
                        </p>
                    </div>

                    {/* Single Clean Price Block */}
                    <div className="text-center pb-7 mb-7 border-b border-white/10 flex flex-col items-center">
                        <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-brand-accent-gold drop-shadow-gold">
                            $309.000
                        </span>
                        <p className="text-xs sm:text-sm text-gray-400 font-light mt-3">
                            Semestre 1 · Equivale a $77.250 / mes (4 meses)
                        </p>
                    </div>

                    {/* Concise Benefits List */}
                    <ul className="space-y-3.5 mb-9">
                        {features.map((feat, index) => (
                            <li key={index} className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                                <span className="text-brand-accent-gold font-light shrink-0 mt-0.5">—</span>
                                <span className="font-light leading-relaxed">{feat}</span>
                            </li>
                        ))}
                    </ul>

                    {/* Primary CTA + Secondary WhatsApp */}
                    <div className="text-center mt-auto pt-2">
                        <a
                            href={primaryHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={handlePrimaryClick}
                            className="inline-block w-full py-4 px-5 rounded-2xl font-extrabold text-sm sm:text-base tracking-wide bg-brand-accent-gold text-brand-dark hover:bg-yellow-300 shadow-[0_0_25px_rgba(255,215,0,0.2)] transition-all duration-300"
                        >
                            INSCRIBIRME EN 1º Y 2º MEDIO
                        </a>

                        <p className="text-[11px] text-gray-500 mt-3.5 leading-relaxed">
                            Pago por transferencia directa (valor exacto) o en cuotas vía Flow.
                        </p>

                        <a
                            href={getWhatsAppUrl(
                                'Hola Profe Karlos, tengo una consulta sobre el curso de 1º y 2º Medio (Semestre 1).'
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackContact('WhatsApp', 'Bases Lectoras 1º y 2º Medio - Dudas')}
                            className="inline-flex items-center justify-center gap-1.5 mt-4 text-xs sm:text-sm text-emerald-400 hover:text-emerald-300 font-medium underline underline-offset-4 transition-colors"
                        >
                            <MessageCircle className="w-4 h-4 shrink-0" />
                            <span>¿Tienes dudas sobre este curso? Escríbeme por WhatsApp</span>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BasesLectoras;
