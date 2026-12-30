// Configuración centralizada de enlaces, pagos y tracking de ProfeKarlos
export const SITE_CONFIG = {
    // Canales de contacto directo (WhatsApp Business principal + IG DM y Messenger)
    WHATSAPP_NUMBER: '56961661834',
    INSTAGRAM_DM_URL: 'https://ig.me/m/profekarlos86',
    MESSENGER_URL: 'https://m.me/61579043777678',

    // Redes sociales
    INSTAGRAM_PROFILE_URL: 'https://www.instagram.com/profekarlos86/',
    TIKTOK_URL: 'https://www.tiktok.com/@ficciones.australes',
    YOUTUBE_URL: 'https://www.youtube.com/@ProfeKarlos86',

    // Enlaces de pago Flow (Admisión 2027)
    FLOW_INTENSIVO_URL: 'https://www.flow.cl/btn.php?token=r98cdbc3e02e7319ea5f4ffa0450d9dc32103132',
    FLOW_ANUAL_URL: 'https://www.flow.cl/btn.php?token=hbce947e33db9e557036371227bef50f607026d5',
    // Pega aquí el enlace de Flow para Bases Lectoras 1° y 2° Medio cuando lo crees (mientras esté vacío abre WhatsApp)
    FLOW_URL_MEDIOS_12: 'https://www.flow.cl/btn.php?token=z53220f4db923f9be617765daa09a17add78be97',

    // Opcional: completa tu correo si deseas mostrarlo en el footer
    CONTACT_EMAIL: '',

    // Opcional: enlace real a la app de ensayos si deseas mostrar "Acceso Alumnos" secundario
    STUDENT_APP_URL: ''
};

export function getWhatsAppUrl(
    message = 'Hola Profe Karlos, tengo una consulta sobre los programas PAES 2027.'
) {
    return `https://wa.me/${SITE_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function trackInitiateCheckout(planTitle, value) {
    if (typeof window === 'undefined') return;

    if (typeof window.fbq === 'function') {
        window.fbq('track', 'InitiateCheckout', {
            content_name: planTitle,
            value,
            currency: 'CLP'
        });
    }

    if (window.ttq && typeof window.ttq.track === 'function') {
        window.ttq.track('InitiateCheckout', {
            content_name: planTitle,
            value,
            currency: 'CLP'
        });
    }
}

export function trackContact(channel, location) {
    if (typeof window === 'undefined') return;

    const label = `${channel} - ${location}`;

    if (typeof window.fbq === 'function') {
        window.fbq('track', 'Contact', { content_name: label });
    }

    if (window.ttq && typeof window.ttq.track === 'function') {
        window.ttq.track('Contact', { content_name: label });
    }
}

export function trackPurchase(planTitle, value, planKey = 'general') {
    if (typeof window === 'undefined') return;

    const storageKey = `pk_purchase_tracked_${planKey}`;
    try {
        if (window.sessionStorage && window.sessionStorage.getItem(storageKey)) {
            return false;
        }
    } catch {
        // Ignorar restricciones de sessionStorage en navegación privada
    }

    const payload = {
        content_name: planTitle,
        currency: 'CLP',
        ...(value ? { value } : {})
    };

    if (typeof window.fbq === 'function') {
        window.fbq('track', 'Purchase', payload);
    }

    if (window.ttq && typeof window.ttq.track === 'function') {
        window.ttq.track('CompletePayment', payload);
    }

    try {
        if (window.sessionStorage) {
            window.sessionStorage.setItem(storageKey, '1');
        }
    } catch {
        // Ignorar restricciones de sessionStorage
    }

    return true;
}
