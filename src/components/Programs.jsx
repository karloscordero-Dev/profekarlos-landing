import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Instagram, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, trackInitiateCheckout, trackContact } from '../config/siteConfig';

const Programs = () => {
    const plans = [
        {
            id: 'intensivo',
            badge: 'PRECIOS CONGELADOS 2027',
            title: 'Plan Intensivo Personalizado',
            period: 'MARZO – JUNIO',
            periodDetail: 'Inicio semana del 1 de marzo · Rumbo a PAES de Invierno',
            idealFor: 'Ideal para: Egresados o estudiantes que rinden PAES de Invierno.',
            normalPrice: null,
            price: '$339.000',
            numericValue: 339000,
            monthlyEquivalent: 'Equivale a $84.750 / mes (4 meses)',
            features: [
                '2 sesiones en vivo por semana (70 a 90 min c/u · 32 sesiones).',
                'Clases 100% online y todas quedan grabadas.',
                'Ensayos PAES con app propia: traspasas tus respuestas y obtienes puntaje, buenas/malas y desglose por habilidad.',
                'Material exclusivo PAES 2027 entregado clase a clase.',
                'Bitácora de estudio ProfeKarlos.'
            ],
            ctaLabel: 'MATRICULARME EN PLAN INTENSIVO',
            flowUrl: SITE_CONFIG.FLOW_INTENSIVO_URL,
            featured: false
        },
        {
            id: 'anual',
            badge: 'MÁS ELEGIDO · AHORRAS $241.000 EN PREVENTA',
            title: 'Plan Anual Personalizado',
            period: 'ABRIL – NOVIEMBRE',
            periodDetail: '5 de abril al 22 de noviembre · Rumbo a PAES Regular',
            idealFor: 'Ideal para: 3°/4° medio y egresados rumbo a PAES Regular.',
            normalPrice: '$690.000',
            price: '$449.000',
            numericValue: 449000,
            monthlyEquivalent: 'Equivale a $56.125 / mes (8 meses)',
            features: [
                '1 sesión en vivo por semana (70 a 90 min c/u · más de 34 sesiones).',
                'Clases 100% online y todas quedan grabadas.',
                'Ensayos PAES con app propia: traspasas tus respuestas y obtienes puntaje, buenas/malas y desglose por habilidad.',
                'Material exclusivo PAES 2027 entregado clase a clase.',
                'Bitácora de estudio ProfeKarlos.'
            ],
            ctaLabel: 'MATRICULARME EN PLAN ANUAL',
            flowUrl: SITE_CONFIG.FLOW_ANUAL_URL,
            featured: true
        }
    ];

    return (
        <section id="planes" className="relative py-20 md:py-28 bg-brand-dark border-t border-white/5">
            {/* Anchor de compatibilidad para enlaces antiguos a #programas */}
            <div id="programas" className="sr-only" aria-hidden="true" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-8"
                >
                    <h2 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-white mb-4">
                        Programas 2027
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg font-light max-w-2xl mx-auto">
                        Clases <span className="text-white font-medium">100% online en vivo y todas quedan grabadas</span>. Entrenamiento real con máximo 10 alumnos por grupo.
                    </p>
                </motion.div>

                {/* Promo & capacity ribbon */}
                <div className="flex justify-center mb-12">
                    <div className="inline-flex items-center justify-center text-center px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm">
                        <p className="text-xs sm:text-sm text-gray-300 tracking-wide">
                            Valores promocionales válidos hasta el 31 de diciembre{' '}
                            <span className="text-brand-accent-gold mx-1">·</span>{' '}
                            Cupos limitados (máx. 10 alumnos por grupo)
                        </p>
                    </div>
                </div>

                {/* 2-column centered cards grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto items-stretch">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="relative p-7 sm:p-10 md:p-11 rounded-3xl bg-[#0F0F0F] flex flex-col h-full transition-all duration-300 border-2 border-brand-accent-gold shadow-[0_0_45px_rgba(255,215,0,0.18)]"
                        >
                            {/* Top Badge */}
                            <div className="flex justify-center mb-5">
                                <span className="inline-block px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-center bg-brand-accent-gold text-brand-dark shadow-[0_0_20px_rgba(255,215,0,0.3)] leading-snug">
                                    {plan.badge}
                                </span>
                            </div>

                            {/* Plan Header */}
                            <div className="text-center mb-5">
                                <h3 className="font-serif font-black text-2xl sm:text-3xl text-white mb-2.5 leading-tight">
                                    {plan.title}
                                </h3>
                                <p className="text-sm sm:text-base text-emerald-400 font-semibold tracking-wider uppercase mb-1">
                                    {plan.period}
                                </p>
                                <p className="text-xs sm:text-sm text-gray-400 font-light">
                                    {plan.periodDetail}
                                </p>
                            </div>

                            {/* Ideal for pill */}
                            <div className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-2.5 text-center mb-6">
                                <p className="text-xs sm:text-sm text-gray-200 font-normal leading-snug">
                                    {plan.idealFor}
                                </p>
                            </div>

                            {/* Pricing Block */}
                            <div className="text-center pb-7 mb-7 border-b border-white/10 flex flex-col items-center justify-end min-h-[120px]">
                                {plan.normalPrice ? (
                                    <span className="text-lg sm:text-xl font-bold text-gray-400 line-through decoration-brand-red decoration-2 mb-1">
                                        {plan.normalPrice}
                                    </span>
                                ) : (
                                    <span className="text-lg sm:text-xl font-bold invisible select-none mb-1" aria-hidden="true">
                                        $000.000
                                    </span>
                                )}

                                <span
                                    className={`text-4xl sm:text-5xl md:text-6xl font-black tracking-tight ${
                                        plan.featured
                                            ? 'text-brand-accent-gold drop-shadow-gold underline decoration-brand-accent-gold/75 decoration-2 underline-offset-8'
                                            : 'text-white'
                                    }`}
                                >
                                    {plan.price}
                                </span>

                                <p className="text-xs sm:text-sm text-gray-400 font-light mt-4">
                                    {plan.monthlyEquivalent}
                                </p>
                            </div>

                            {/* Benefits List */}
                            <ul className="space-y-4 mb-9 grow">
                                {plan.features.map((feat, index) => (
                                    <li key={index} className="flex items-start gap-3 text-sm sm:text-base text-gray-300">
                                        <span className="text-brand-accent-gold font-light shrink-0 mt-0.5">—</span>
                                        <span className="font-light leading-relaxed">{feat}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTAs aligned at base */}
                            <div className="text-center mt-auto pt-2">
                                <a
                                    href={plan.flowUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackInitiateCheckout(plan.title, plan.numericValue)}
                                    className={`inline-block w-full py-4 px-5 rounded-2xl font-extrabold text-sm sm:text-base tracking-wide transition-all duration-300 ${
                                        plan.featured
                                            ? 'bg-brand-accent-gold text-brand-dark hover:bg-yellow-300 shadow-[0_0_25px_rgba(255,215,0,0.2)]'
                                            : 'bg-white text-black hover:bg-gray-200'
                                    }`}
                                >
                                    {plan.ctaLabel}
                                </a>

                                <p className="text-[11px] text-gray-500 mt-3.5 tracking-widest uppercase font-medium">
                                    PAGO PROCESADO POR FLOW
                                </p>

                                <p className="mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed">
                                    ¿Dudas con horarios? Escríbeme por{' '}
                                    <a
                                        href={SITE_CONFIG.INSTAGRAM_DM_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => trackContact('Instagram DM', `Tarjeta ${plan.title}`)}
                                        className="text-brand-accent-gold hover:text-yellow-300 underline underline-offset-4 font-medium transition-colors"
                                    >
                                        Instagram
                                    </a>{' '}
                                    o{' '}
                                    <a
                                        href={SITE_CONFIG.MESSENGER_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => trackContact('Messenger', `Tarjeta ${plan.title}`)}
                                        className="text-brand-accent-gold hover:text-yellow-300 underline underline-offset-4 font-medium transition-colors"
                                    >
                                        Messenger
                                    </a>
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Trust Box for Parents (Apoderados) */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto mt-10 rounded-3xl border border-white/15 bg-[#0F0F0F] p-7 sm:p-9"
                >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="flex items-start gap-4 max-w-2xl">
                            <div className="w-11 h-11 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-serif font-bold text-xl sm:text-2xl text-white mb-2">
                                    ¿Eres apoderado evaluando esta opción?
                                </h3>
                                <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed">
                                    Pago 100% seguro a través de Flow (tarjetas de crédito/débito) o transferencia bancaria. Si tienes dudas sobre horarios, metodología o seguimiento académico de tu hijo/a, conversemos directo antes de matricular.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                            <a
                                href={SITE_CONFIG.INSTAGRAM_DM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackContact('Instagram DM', 'Caja Apoderados')}
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors"
                            >
                                <Instagram className="w-4 h-4 text-brand-accent-gold" />
                                <span>Escribir por Instagram</span>
                            </a>
                            <a
                                href={SITE_CONFIG.MESSENGER_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackContact('Messenger', 'Caja Apoderados')}
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors"
                            >
                                <MessageCircle className="w-4 h-4 text-brand-accent-gold" />
                                <span>Escribir por Messenger</span>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Programs;
