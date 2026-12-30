import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl, trackInitiateCheckout, trackContact } from '../config/siteConfig';

const Programs = () => {
    const plans = [
        {
            id: 'intensivo',
            badge: 'PRECIOS CONGELADOS 2027',
            title: 'Plan Intensivo Personalizado',
            period: 'MARZO – JUNIO',
            periodDetail: 'Inicio semana del 1 de marzo · Rumbo a PAES de Invierno',
            idealFor: 'Ideal para: Egresados o estudiantes que rinden PAES de Invierno.',
            normalPrice: '$649.000',
            discountBadge: '48% DE DCTO',
            promoLabel: 'Precio congelado · Hasta el 31 de diciembre',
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
            badge: 'OFERTA NAVIDEÑA · AHORRAS $311.000',
            title: 'Plan Anual Personalizado',
            period: 'ABRIL – NOVIEMBRE',
            periodDetail: '5 de abril al 22 de noviembre · Rumbo a PAES Regular',
            idealFor: 'Ideal para: 3°/4° medio y egresados rumbo a PAES Regular.',
            normalPrice: '$690.000',
            discountBadge: '45% DE DCTO',
            promoLabel: 'Oferta navideña · Hasta el 31 de diciembre',
            price: '$379.000',
            numericValue: 379000,
            monthlyEquivalent: 'Equivale a $47.375 / mes (8 meses)',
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
                    <div className="inline-flex items-center justify-center text-center px-6 py-3 rounded-2xl sm:rounded-full border border-brand-accent-gold/50 bg-brand-accent-gold/10 backdrop-blur-sm shadow-[0_0_25px_rgba(255,215,0,0.14)]">
                        <p className="text-sm sm:text-base font-semibold text-white tracking-wide leading-snug">
                            Valores promocionales válidos hasta el{' '}
                            <span className="text-brand-accent-gold font-bold">31 de diciembre</span>{' '}
                            <span className="text-brand-accent-gold mx-1.5">·</span>{' '}
                            Cupos limitados (máx. 10 alumnos por grupo)
                        </p>
                    </div>
                </div>

                {/* 2-column centered cards grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto items-stretch">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={plan.id}
                            id={plan.id === 'intensivo' ? 'plan-intensivo' : 'plan-anual'}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="scroll-mt-24 relative p-7 sm:p-10 md:p-11 rounded-3xl bg-[#0F0F0F] flex flex-col h-full transition-all duration-300 border-2 border-brand-accent-gold shadow-[0_0_45px_rgba(255,215,0,0.18)]"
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
                            <div className="text-center pb-7 mb-7 border-b border-white/10 flex flex-col items-center justify-end min-h-[148px]">
                                {plan.normalPrice ? (
                                    <div className="flex flex-col items-center gap-1.5 mb-2">
                                        <div className="flex flex-wrap items-center justify-center gap-2">
                                            <span className="text-lg sm:text-xl font-bold text-gray-400 line-through decoration-brand-red decoration-2">
                                                {plan.normalPrice}
                                            </span>
                                            {plan.discountBadge && (
                                                <span className="inline-block px-2.5 py-0.5 rounded-full bg-brand-red/20 border border-brand-red/50 text-red-300 text-xs font-extrabold uppercase tracking-wider">
                                                    {plan.discountBadge}
                                                </span>
                                            )}
                                        </div>
                                        {plan.promoLabel && (
                                            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                                                {plan.promoLabel}
                                            </span>
                                        )}
                                    </div>
                                ) : (
                                    <div className="invisible select-none mb-2 flex flex-col items-center gap-1.5" aria-hidden="true">
                                        <span className="text-lg sm:text-xl font-bold">$000.000</span>
                                        <span className="text-xs font-bold uppercase">Placeholder</span>
                                    </div>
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

                        <div className="shrink-0">
                            <a
                                href={getWhatsAppUrl('Hola Profe Karlos, soy apoderado y me gustaría consultar sobre los programas PAES 2027.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackContact('WhatsApp', 'Caja Apoderados')}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-300 font-bold text-sm sm:text-base transition-colors"
                            >
                                <MessageCircle className="w-5 h-5 text-emerald-400" />
                                <span>Escribir por WhatsApp</span>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Programs;
