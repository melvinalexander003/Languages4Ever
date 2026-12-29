(function () {
    if (window.tailwind) {
        window.tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Outfit', 'sans-serif']
                    },
                    colors: {
                        brand: {
                            50: '#f0f7ff',
                            100: '#e0effe',
                            200: '#bae6fd',
                            300: '#7dd3fc',
                            400: '#38bdf8',
                            500: '#0284c7',
                            600: '#0265d2',
                            700: '#0369a1',
                            800: '#075985',
                            900: '#0c4a6e',
                            dark: '#0f172a'
                        }
                    }
                }
            }
        };
    }

    window.L4E_CONFIG = {
        BRAND_NAME: 'Languages4Ever',
        SITE_URL: 'https://www.languages4ever.com',
        OG_IMAGE: 'https://www.languages4ever.com/assets/img/og-cover.png',
        APP_URL: '/app/',
        WHATSAPP_NUMBER: '50372176328',
        WHATSAPP_DISPLAY: '+503 7217-6328',
        SUPPORT_EMAIL: 'support@languages4ever.com',
        SOCIAL: {
            instagram: 'https://www.instagram.com/languages4ever',
            facebook: 'https://www.facebook.com/languages4ever',
            youtube: 'https://www.youtube.com/@languages4ever',
            tiktok: 'https://www.tiktok.com/@languages4ever'
        },
        ROUTES: {
            home: 'index.html',
            english: 'english.html',
            spanish: 'spanish.html',
            french: 'french.html',
            app: '/app/',
            store: 'store.html',
            test: 'test.html'
        },
        ASSETS: {
            favicon: 'assets/img/favicon.png',
            appleTouchIcon: 'assets/img/apple-touch-icon.png',
            logo: 'assets/img/logos/logo.webp',
            englishLogo: 'assets/img/logos/english-logo.webp',
            frenchLogo: 'assets/img/logos/french-logo.webp',
            spanishLogo: 'assets/img/logos/spanish-logo.webp'
        },
        STORAGE_KEYS: {
            lang: 'l4e_lang',
            cart: 'l4e_cart',
            testDecks: 'l4e_test_decks_v1'
        },
        SUPPORTED_LANGS: ['es', 'en', 'fr'],
        FALLBACK_LANG: 'en',
        CHECKOUT_CONFIG: {
            API_BASE: 'https://checkout.languages4ever.com/api/checkout',
            USE_MOCK_SERVER: false,
            POLL_ATTEMPTS: 5,
            POLL_INTERVAL_MS: 2000,
            PRIMARY_GATEWAY: 'n1co',
            SECONDARY_GATEWAY: 'paypal'
        },
        LIVE_SERVICE_IDS: [
            'tutoring-1h',
            'tutoring-3h',
            'tutoring-5h',
            'tutoring-10h',
            'bundle-bpo',
            'bundle-official-exam'
        ]
    };

    window.L4E_CATALOG = window.L4E_CATALOG || {
        'guide-english-a1-a2': { id: 'guide-english-a1-a2', priceCents: 1400, name: { es: 'Guía Práctica de Inglés A1–A2', en: 'Practical English Guide A1–A2', fr: 'Guide Pratique d’Anglais A1–A2' } },
        'guide-french-a1-a2': { id: 'guide-french-a1-a2', priceCents: 1500, name: { es: 'Cuaderno Esencial de Francés A1–A2', en: 'Essential French Workbook A1–A2', fr: 'Cahier Essentiel de Français A1–A2' } },
        'guide-spanish-ele': { id: 'guide-spanish-ele', priceCents: 1400, name: { es: 'Guía Conversacional de Español ELE', en: 'Conversational Spanish ELE Guide', fr: 'Guide Conversationnel d’Espagnol ELE' } },
        'mock-toefl-ielts': { id: 'mock-toefl-ielts', priceCents: 2200, name: { es: 'Simulacro Oficial TOEFL / IELTS', en: 'Official TOEFL / IELTS Mock Pack', fr: 'Pack d’Examens Blancs TOEFL / IELTS' } },
        'mock-delf-dele': { id: 'mock-delf-dele', priceCents: 2200, name: { es: 'Simulacro Oficial DELF / DELE', en: 'Official DELF / DELE Mock Pack', fr: 'Pack d’Examens Blancs DELF / DELE' } },
        'tutoring-1h': { id: 'tutoring-1h', priceCents: 1000, name: { es: 'Tutoría 1 a 1 (1 Hora)', en: '1-on-1 Tutoring (1 Hour)', fr: 'Tutorat 1-à-1 (1 Heure)' } },
        'tutoring-3h': { id: 'tutoring-3h', priceCents: 2700, name: { es: 'Paquete Tutorías 1 a 1 (3 Horas)', en: '1-on-1 Tutoring Pack (3 Hours)', fr: 'Pack Tutorat 1-à-1 (3 Heures)' } },
        'tutoring-5h': { id: 'tutoring-5h', priceCents: 4000, name: { es: 'Paquete Tutorías 1 a 1 (5 Horas)', en: '1-on-1 Tutoring Pack (5 Hours)', fr: 'Pack Tutorat 1-à-1 (5 Heures)' } },
        'tutoring-10h': { id: 'tutoring-10h', priceCents: 7000, name: { es: 'Paquete Tutorías 1 a 1 (10 Horas)', en: '1-on-1 Tutoring Pack (10 Hours)', fr: 'Pack Tutorat 1-à-1 (10 Heures)' } },
        'l4e-app-monthly': { id: 'l4e-app-monthly', priceCents: 1900, name: { es: 'Acceso Mensual L4EverApp', en: 'L4EverApp Monthly Access', fr: 'Accès Mensuel L4EverApp' } },
        'bundle-bpo': { id: 'bundle-bpo', priceCents: 4500, name: { es: 'Paquete Éxito en Centros de Contacto', en: 'Contact Center Success Bundle', fr: 'Pack Réussite Centre de Contact' } },
        'bundle-official-exam': { id: 'bundle-official-exam', priceCents: 5900, name: { es: 'Paquete Preparación Oficial (TOEFL / IELTS / DELF / DELE)', en: 'Official Exam Prep Bundle (TOEFL / IELTS / DELF / DELE)', fr: 'Pack Préparation Officielle (TOEFL / IELTS / DELF / DELE)' } }
    };
})();
