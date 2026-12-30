import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, ArrowLeft, CalendarCheck, BookOpen } from 'lucide-react';
import logo from '../assets/logo.webp';
import { getWhatsAppUrl, trackContact, trackPurchase } from '../config/siteConfig';

const PLAN_DETAILS = {
    intensivo: {
        title: 'Plan Intensivo Personalizado 2027',
        value: 339000,
        period: 'Marzo – Junio · Rumbo a PAES de Invierno',
        schedules: 'Intensivo Grupo 1 (Lun y Mié 11:30 hrs) o Intensivo Grupo 2 (Lun y Mié 16:00 hrs)',
        durationPhrase: 'durante el semestre'
    },
    anual: {
        title: 'Plan Anual Personalizado 2027',
        value: 379000,
        period: 'Abril – Noviembre · Rumbo a PAES Regular',
        schedules: 'Plan Anual (Lunes 18:00 hrs)',
        durationPhrase: 'durante el año',
        isPaes: true
    },
    medios: {
        title: 'Bases Lectoras · 1º y 2º Medio',
        value: 309000,
        period: 'Marzo – Junio 2027 · Semestre 1',
        schedules: 'Miércoles a las 18:00 hrs',
        durationPhrase: 'durante el primer semestre',
        isPaes: false
    }
};

const Gracias = () => {
    const [planKey, setPlanKey] = useState(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const params = new URLSearchParams(window.location.search);
        const rawPlan = (params.get('plan') || '').toLowerCase();
        const resolvedKey = PLAN_DETAILS[rawPlan] ? rawPlan : null;
        setPlanKey(resolvedKey);

        const plan = resolvedKey ? PLAN_DETAILS[resolvedKey] : null;
        trackPurchase(
            plan ? plan.title : 'Matrícula ProfeKarlos 2027',
            plan ? plan.value : undefined,
            resolvedKey || 'general'
        );
    }, []);

    const activePlan = planKey ? PLAN_DETAILS[planKey] : null;

    return (
        <div className="min-h-screen bg-brand-dark text-gray-100 flex flex-col">
            {/* Simple Top Bar */}
            <header className="border-b border-white/10 py-4 px-4 sm:px-6">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <a href="/" className="inline-flex items-center gap-2.5">
                        <img src={logo} alt="ProfeKarlos Logo" width={40} height={40} className="h-10 w-auto" />
                        <span className="font-serif font-bold text-xl text-white">ProfeKarlos</span>
                    </a>
                    <a
                        href="/"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-gray-400 hover:text-brand-accent-gold transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Volver al inicio</span>
                    </a>
                </div>
            </header>

            <main className="flex-1 flex items-center justify-center py-14 sm:py-20 px-4 sm:px-6">
                <div className="max-w-2xl w-full rounded-3xl border-2 border-brand-accent-gold bg-[#0F0F0F] p-7 sm:p-12 shadow-[0_0_50px_rgba(255,215,0,0.15)]">
                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                            <CheckCircle2 className="w-9 h-9" />
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <span className="inline-block px-3.5 py-1 rounded-full bg-brand-accent-gold/15 border border-brand-accent-gold/30 text-brand-accent-gold text-xs font-bold uppercase tracking-widest mb-4">
                            Matrícula Recibida
                        </span>
                        <h1 className="font-serif font-black text-3xl sm:text-4xl text-white mb-4 leading-tight">
                            ¡Gracias por matricularte en ProfeKarlos!
                        </h1>
                        <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed">
                            {activePlan && activePlan.isPaes === false
                                ? 'Tu pago a través de Flow fue registrado con éxito y tu cupo en Bases Lectoras · 1º y 2º Medio (Semestre 1) quedó asegurado.'
                                : 'Tu pago a través de Flow fue registrado con éxito y tu cupo de Preventa 2027 quedó asegurado.'}
                        </p>
                    </div>

                    {activePlan && (
                        <div className="rounded-2xl border border-brand-accent-gold/30 bg-white/[0.03] p-5 mb-8 text-center">
                            <p className="text-xs uppercase tracking-widest text-brand-accent-gold font-bold mb-1">
                                Programa seleccionado
                            </p>
                            <p className="font-serif font-bold text-xl text-white mb-1">
                                {activePlan.title}
                            </p>
                            <p className="text-xs sm:text-sm text-gray-400">{activePlan.period}</p>
                        </div>
                    )}

                    {/* Next Steps */}
                    <div className="space-y-4 mb-9">
                        <h2 className="font-serif font-bold text-lg sm:text-xl text-white">
                            Siguientes pasos para comenzar
                        </h2>

                        <div className="flex items-start gap-3.5 rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                            <CalendarCheck className="w-5 h-5 text-brand-accent-gold shrink-0 mt-0.5" />
                            <div className="text-sm text-gray-300 font-light leading-relaxed">
                                {activePlan && activePlan.isPaes === false ? (
                                    <>
                                        <strong className="text-white font-semibold">1. Confirma tu matrícula:</strong>{' '}
                                        Escríbeme ahora por WhatsApp con tu nombre y comprobante de Flow para confirmar tu inscripción en el grupo personalizado de los <strong className="text-white font-medium">miércoles a las 18:00 hrs</strong>.
                                    </>
                                ) : (
                                    <>
                                        <strong className="text-white font-semibold">1. Confirma tu horario:</strong>{' '}
                                        Escríbeme ahora por WhatsApp con tu nombre y comprobante de Flow para asignarte a tu grupo{' '}
                                        {activePlan ? `(${activePlan.schedules})` : '(máximo 10 estudiantes por grupo)'}.
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="flex items-start gap-3.5 rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                            <BookOpen className="w-5 h-5 text-brand-accent-gold shrink-0 mt-0.5" />
                            <div className="text-sm text-gray-300 font-light leading-relaxed">
                                <strong className="text-white font-semibold">2. Preparación previa al inicio:</strong>{' '}
                                {activePlan && activePlan.isPaes === false ? (
                                    <>
                                        Una semana antes de comenzar las clases te contactaré para coordinar nuestra{' '}
                                        <strong className="text-white font-medium">&ldquo;Sesión Zero&rdquo;</strong> con el grupo, donde nos conoceremos y les explicaré cómo vamos a trabajar durante el primer semestre.
                                    </>
                                ) : (
                                    <>
                                        Una semana antes de comenzar las clases te contactaré para entregarte la{' '}
                                        <strong className="text-white font-medium">Bitácora de Competencia Lectora actualizada</strong>, el{' '}
                                        <strong className="text-white font-medium">ensayo de diagnóstico</strong> para medir tu nivel inicial y el{' '}
                                        <strong className="text-white font-medium">link de la app</strong> para traspasar tus respuestas. Además, tendremos una{' '}
                                        <strong className="text-white font-medium">&ldquo;Sesión Zero&rdquo;</strong> con el grupo para conocernos y explicarles cómo vamos a trabajar{' '}
                                        {activePlan ? activePlan.durationPhrase : 'durante el programa'}.
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Direct Contact Button */}
                    <div>
                        <a
                            href={getWhatsAppUrl(
                                activePlan && activePlan.isPaes === false
                                    ? 'Hola Profe Karlos, ya realicé mi matrícula por Flow en Bases Lectoras · 1º y 2º Medio y quiero confirmar mi inscripción.'
                                    : activePlan
                                    ? `Hola Profe Karlos, ya realicé mi matrícula por Flow en el ${activePlan.title} y quiero confirmar mi horario.`
                                    : 'Hola Profe Karlos, ya realicé mi matrícula por Flow y quiero confirmar mi horario.'
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackContact('WhatsApp', 'Página Gracias')}
                            className="w-full inline-flex items-center justify-center gap-2 py-4 px-5 rounded-xl bg-brand-accent-gold hover:bg-yellow-300 text-brand-dark font-extrabold text-sm sm:text-base transition-colors shadow-[0_0_25px_rgba(255,215,0,0.2)]"
                        >
                            <MessageCircle className="w-5 h-5" />
                            <span>
                                {activePlan && activePlan.isPaes === false
                                    ? 'Confirmar matrícula por WhatsApp'
                                    : 'Confirmar horario por WhatsApp'}
                            </span>
                        </a>
                    </div>
                </div>
            </main>

            <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
                © 2026 ProfeKarlos · Entrenamiento Estratégico PAES Competencia Lectora
            </footer>
        </div>
    );
};

export default Gracias;
