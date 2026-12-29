(function () {
    window.L4E_I18N = window.L4E_I18N || { common: {}, pages: {} };

    window.L4E_I18N.common = {
        es: {
            sections: {
                overview: 'Descripción'
            },
            subtitles: {
                home: 'Academia de Idiomas en Línea',
                english: 'Academia de Inglés',
                french: 'Academia de Francés',
                spanish: 'Academia de Español',
                store: 'Tienda Académica',
                test: 'Evaluación de Nivel'
            },
            titles: {
                home: 'L4E - Academia de Idiomas',
                english: 'L4E - Academia de Inglés',
                french: 'L4E - Academia de Francés',
                spanish: 'L4E - Academia de Español',
                store: 'L4E - Tienda Académica',
                test: 'L4E - Evaluación de Nivel'
            },
            nav: {
                home: 'Inicio',
                english: 'Inglés',
                french: 'Francés',
                spanish: 'Español',
                store: 'Tienda',
                test: 'Evaluación de Nivel',
                app: 'L4EverApp',
                languages: 'Idiomas',
                quickAccess: 'Accesos rápidos',
                demoCta: 'Agendar Clase Demo',
                menuOpen: 'Abrir menú',
                menuClose: 'Cerrar menú',
                toggleBar: 'Compactar barra',
                expandBar: 'Expandir barra',
                info: 'Información general',
                cart: 'Carrito',
                languageSelector: 'Cambiar idioma',
                appShort: 'L4EverApp',
                whatsappCta: 'Escríbenos por WhatsApp',
                hideBar: 'Ocultar barra superior',
                showBar: 'Mostrar barra superior',
                academicCart: 'Carrito Académico',
                infoLegal: 'Información Legal'
            },
            whatsapp: {
                defaultMessage: 'Hola Languages4Ever, me gustaría recibir información sobre sus programas de idiomas.',
                floatingLabel: 'Escribir por WhatsApp',
                supportLabel: 'Soporte por WhatsApp'
            },
            footer: {
                description: 'Aprende Inglés, Francés y Español de forma efectiva con clases 100% online en vivo y acceso a L4EverApp.',
                exploreTitle: 'Explorar',
                sectionsTitle: 'En Esta Página',
                legalTitle: 'Información',
                contactTitle: 'Contacto',
                rights: '©\u00A0{year} Languages4Ever. Todos los derechos reservados.',
                methodology: 'Metodología y MCER',
                requirements: 'Requisitos',
                faq: 'Dudas frecuentes',
                terms: 'Términos y Condiciones',
                privacy: 'Política de Privacidad'
            },
            infoModal: {
                badge: 'Información General',
                title: 'Todo lo que necesitas saber',
                legalTitle: 'Información Legal',
                subtitle: 'Consulta nuestra metodología, requisitos, preguntas frecuentes y políticas oficiales.',
                close: 'Cerrar',
                faqSearchPlaceholder: 'Buscar una pregunta...',
                faqNoResults: 'No encontramos preguntas que coincidan con tu búsqueda.',
                tabs: {
                    methodology: 'Metodología',
                    requirements: 'Requisitos',
                    faq: 'Dudas frecuentes',
                    terms: 'Términos y condiciones',
                    privacy: 'Políticas de privacidad'
                },
                methodology: {
                    intro: 'Diseñamos una experiencia de aprendizaje práctica, flexible e interactiva adaptada a tus metas en Inglés, Francés y Español, combinando 3 horas semanales de clases 100% en vivo (30%) con 7 horas de práctica en L4EverApp (70%).',
                    pillars: [
                        { icon: 'fa-comments', color: 'text-brand-600', title: 'Enfoque práctico', text: 'Hablarás el idioma desde la primera clase; la gramática se enseña aplicada a contextos reales de comunicación.' },
                        { icon: 'fa-calendar-days', color: 'text-emerald-600', title: 'Horarios flexibles', text: 'Nos adaptamos a tu disponibilidad de tiempo con opciones entre semana o fines de semana.' },
                        { icon: 'fa-laptop-code', color: 'text-purple-600', title: 'Material y L4EverApp incluidos', text: 'Toda clase en vivo incluye acceso sin costo adicional a guías, recursos digitales y rutas interactivas 24/7 en L4EverApp.' },
                        { icon: 'fa-user-check', color: 'text-amber-600', title: 'Atención personalizada', text: 'Retroalimentación constante para corregir errores a tiempo y acelerar tu progreso conversacional.' },
                        { icon: 'fa-user-graduate', color: 'text-indigo-600', title: 'Docentes universitarios titulados', text: 'Equipo conformado por profesionales titulados en carreras enfocadas en la enseñanza de idiomas.' }
                    ],
                    cefrTitle: 'Estándar Internacional: Marco Común Europeo de Referencia (MCER)',
                    cefrIntro: 'Todos nuestros idiomas siguen la escala internacional del MCER, que organiza el dominio lingüístico en 6 niveles progresivos:',
                    cefrLevels: [
                        { style: 'bg-sky-50 border-sky-200', titleColor: 'text-sky-900', title: 'A1 – Principiante (Acceso) y A2 – Elemental (Plataforma):', text: 'Comprensión y expresión en situaciones cotidianas, presentaciones, entorno inmediato, viajes y conversaciones simples sobre el pasado y planes futuros.' },
                        { style: 'bg-emerald-50 border-emerald-200', titleColor: 'text-emerald-900', title: 'B1 – Independiente (Umbral) y B2 – Fluido (Avanzado):', text: 'Fluidez conversacional, argumentación clara, comprensión de textos complejos y desempeño sólido en entornos laborales y académicos.' },
                        { style: 'bg-purple-50 border-purple-200', titleColor: 'text-purple-900', title: 'C1 – Operativo (Dominio Operativo Eficaz):', text: 'Comprensión de textos extensos e implícitos y comunicación espontánea, precisa y formal de alto nivel profesional, académico y ejecutivo.' },
                        { style: 'bg-slate-100 border-slate-200', titleColor: 'text-slate-900', title: '¿Por qué culminamos en C1 y no impartimos el nivel C2 (Maestría)?', text: 'El nivel C1 certifica el dominio operativo completo exigido por universidades internacionales, certificaciones oficiales y empresas globales. El nivel C2 representa una especialización filológica o dominio casi nativo que se consolida mediante años de inmersión prolongada en países donde se habla el idioma, más allá del alcance de un curso académico regular.' }
                    ]
                },
                requirements: {
                    intro: 'Para aprovechar al máximo cada sesión en vivo y tu acceso a L4EverApp, solo necesitas asegurarte de contar con lo siguiente:',
                    testLinkText: 'evaluación de nivel gratuita',
                    items: [
                        { icon: 'fa-wifi', color: 'text-brand-600', title: 'Conexión a internet estable', text: 'Velocidad recomendada mínima de 5 a 10 Mbps para videoconferencias fluidas en Zoom o Google Meet.' },
                        { icon: 'fa-laptop', color: 'text-emerald-600', title: 'Dispositivo adecuado', text: 'Computadora, laptop o tablet con cámara y micrófono en buen estado (se recomienda usar audífonos para mayor claridad en las prácticas orales).' },
                        { icon: 'fa-clipboard-check', color: 'text-purple-600', title: 'Diagnóstico previo', text: 'Realizar nuestra {testLink} para ubicarte con precisión en el nivel y grupo correcto.', hasTestLink: true },
                        { icon: 'fa-brain', color: 'text-amber-600', title: 'Compromiso y práctica', text: 'Disposición para dedicar aproximadamente 1 hora diaria (7 horas por semana) al repaso y práctica asíncrona en L4EverApp.' }
                    ]
                },
                faq: [
                    { q: '¿Necesito experiencia previa para inscribirme?', a: 'No. Contamos con rutas estructuradas desde nivel principiante (A1) hasta nivel avanzado (C1) en Inglés, Francés y Español.' },
                    { q: '¿Cómo sé en qué nivel debo empezar?', a: 'Puedes realizar nuestra evaluación de nivel gratuita en línea para recibir una recomendación precisa según tus habilidades.' },
                    { q: '¿Cómo se complementan las clases en vivo y L4EverApp?', a: 'Aplicamos nuestro modelo 30/70 (3 horas síncronas en vivo + 7 horas asíncronas en L4EverApp por semana): te preparas en L4EverApp, lo aplicas en las clases en vivo y refuerzas para avanzar. Toda inscripción a clases en vivo incluye acceso completo a L4EverApp sin costo adicional.' },
                    { q: '¿Cómo funciona el descuento grupal del 20%?', a: 'Aplica al inscribirse 2 o más personas juntas en el mismo ciclo de facturación dentro de nuestros programas regulares.' },
                    { q: '¿Cómo recibo los recursos digitales comprados en la Tienda?', a: 'Una vez aprobado tu pago en línea, enviamos automáticamente la confirmación y los accesos de descarga al correo electrónico registrado en el checkout.' },
                    { q: '¿Puedo cambiar de horario si lo necesito?', a: 'Sí, los cambios de horario están sujetos a disponibilidad de cupo y se coordinan directamente con nuestro equipo de asesoría académica por WhatsApp.' }
                ],
                terms: {
                    intro: 'Al inscribirte en nuestros cursos, adquirir productos en la Tienda Académica o utilizar L4EverApp, aceptas las siguientes condiciones de servicio:',
                    clauses: [
                        { title: 'Clases en vivo y asistencia', text: 'Las sesiones síncronas se imparten en vivo a través de Zoom o Google Meet. La tolerancia de espera para el inicio de clase es de 10 minutos.' },
                        { title: 'Pagos, tienda y cancelaciones', text: 'Las mensualidades, paquetes de tutorías y productos digitales se abonan por adelantado. No se realizan reembolsos una vez iniciado el período contratado o entregados los recursos digitales.' },
                        { title: 'Promoción grupal (20% OFF)', text: 'El descuento aplica únicamente al inscribirse 2 o más personas en el mismo ciclo de facturación y no es acumulable con otras promociones vigentes.' },
                        { title: 'Propiedad intelectual y uso del material', text: 'Todas las guías, audios, simulacros y contenidos de L4EverApp son de uso personal y exclusivo del estudiante inscrito; queda prohibida su redistribución o comercialización sin autorización previa por escrito.' }
                    ]
                },
                privacy: {
                    intro: 'En Languages4Ever protegemos tu privacidad y resguardamos los datos personales que compartes al inscribirte, realizar la evaluación de nivel o comprar en nuestra tienda:',
                    clauses: [
                        { title: 'Datos que recopilamos', text: 'Solicitamos únicamente nombre, correo electrónico y teléfono/WhatsApp para gestionar inscripciones, coordinar horarios, enviar resultados diagnósticos y entregar pedidos digitales.' },
                        { title: 'Uso de la información', text: 'Tus datos se utilizan exclusivamente para gestión académica, soporte estudiantil y comunicaciones del servicio contratado. Nunca vendemos ni cedemos tus datos a terceros.' },
                        { title: 'Pagos seguros', text: 'Los cobros en línea se procesan a través de pasarelas externas certificadas. Languages4Ever nunca almacena los números ni códigos de seguridad de tus tarjetas.' },
                        { title: 'Derechos del usuario', text: 'Puedes solicitar la actualización o eliminación de tus datos en cualquier momento escribiendo a support@languages4ever.com o mediante nuestro WhatsApp oficial.' }
                    ]
                }
            },
            cart: {
                title: 'Tu Carrito Académico',
                stepSubtitle1: 'Paso 1 de 2 · Revisa tus recursos',
                stepSubtitle2: 'Paso 2 de 2 · Completa tus datos y elige cómo pagar',
                stepSubtitle3: 'Estado de tu pedido',
                stepPill1: '1. Carrito',
                stepPill2: '2. Datos y Pago',
                emptyTitle: 'Tu carrito está vacío',
                emptyDesc: 'Explora nuestras guías, simulacros oficiales, tutorías 1 a 1 y accesos a L4EverApp.',
                goToStore: 'Ir a la Tienda',
                subtotal: 'Total estimado:',
                clear: 'Vaciar carrito',
                continueToCheckout: 'Continuar al pago',
                backToCart: 'Volver al carrito',
                orderSummary: 'Resumen del pedido ({count})',
                itemSingular: 'artículo',
                itemPlural: 'artículos',
                deliverySectionTitle: 'Datos para entrega y recibo',
                buyerName: 'Nombre completo',
                buyerNamePlaceholder: 'Ej. María López',
                buyerEmail: 'Correo electrónico',
                buyerEmailPlaceholder: 'tucorreo@ejemplo.com',
                buyerEmailHint: 'Aquí enviaremos tus archivos digitales, accesos y comprobante.',
                buyerPhone: 'Teléfono / WhatsApp',
                phoneOptionalTag: '(Opcional)',
                phoneRecommendedTag: '(Recomendado para coordinar tu tutoría)',
                buyerPhonePlaceholder: '+503 7000 0000',
                paymentMethod: 'Método de pago',
                gatewayPrimaryBadge: 'Principal',
                gatewayCardTitle: 'Tarjeta de Crédito o Débito',
                gatewayCardDesc: 'Procesado de forma segura por n1co · Visa y Mastercard locales e internacionales',
                gatewaySecondaryBadge: 'Internacional',
                gatewayPaypalTitle: 'PayPal',
                gatewayPaypalDesc: 'Paga con tu cuenta PayPal o tarjeta desde cualquier país',
                acceptTermsPrefix: 'Acepto los ',
                termsLink: 'Términos y Condiciones',
                andWord: ' y la ',
                privacyLink: 'Política de Privacidad',
                payCardBtn: 'Pagar {amount} con Tarjeta',
                payPaypalBtn: 'Pagar {amount} con PayPal',
                securityNote: 'Transacción cifrada · Nunca almacenamos los datos de tu tarjeta',
                processing: 'Conectando con pasarela...',
                verifyingTitle: 'Verificando tu pago...',
                verifyingDesc: 'Estamos confirmando la transacción con la pasarela. Esto tomará solo unos segundos.',
                statusSuccessTitle: '¡Pago confirmado!',
                statusSuccessDesc: 'Hemos registrado tu orden y enviaremos los archivos digitales, accesos y comprobante a tu correo electrónico.',
                statusPendingTitle: 'Pago en verificación',
                statusPendingDesc: 'Tu banco o pasarela aún está confirmando el cobro. Si ya se realizó el cargo, recibirás tu correo en breve o puedes escribirnos por WhatsApp con tu número de orden.',
                statusCancelledTitle: 'Pago cancelado',
                statusCancelledDesc: 'No se realizó ningún cargo. Conservamos tus artículos en el carrito por si deseas intentarlo nuevamente.',
                statusErrorTitle: 'No pudimos completar el pago',
                statusErrorDesc: 'Ocurrió un problema al conectar con el servidor de pagos. Intenta de nuevo en unos instantes.',
                orderNumber: 'Número de orden:',
                statusMethodLabel: 'Método:',
                statusTotalLabel: 'Total:',
                statusEmailLabel: 'Entrega a:',
                doneBtn: 'Listo',
                retryBtn: 'Intentar de nuevo',
                close: 'Cerrar carrito',
                removeItem: 'Eliminar artículo',
                invalidName: 'Ingresa tu nombre completo.',
                invalidEmail: 'Ingresa un correo electrónico válido para recibir tu compra.',
                invalidLegal: 'Debes aceptar los Términos y Condiciones y la Política de Privacidad.',
                invalidForm: 'Completa los campos obligatorios y acepta los Términos y la Política de Privacidad.',
                networkError: 'Error de conexión con el servidor de pagos. Por favor, intenta nuevamente.'
            },
            form: {
                fullName: 'Nombre completo *',
                emailOptional: 'Correo electrónico (Opcional)',
                whatsappPhone: 'WhatsApp / Teléfono *',
                countryOther: 'Otro',
                customPrefixPlaceholder: 'Código (ej. +44)',
                courseInterest: 'Curso o Servicio de Interés *',
                goalOptional: '¿Cuál es tu objetivo o consulta principal? (Opcional)',
                groupPromo: 'Aprovechar la promoción del 20% de descuento grupal.',
                groupSize: '¿Cuántas personas serían en total?',
                acceptTerms: 'Acepto los Términos y Condiciones *',
                acceptPrivacy: 'He leído y acepto la Política de Privacidad *',
                submit: 'Enviar Solicitud e Inscribirme',
                successTitle: '¡Solicitud recibida con éxito!',
                successDesc: 'Nos pondremos en contacto contigo vía WhatsApp o correo lo antes posible.',
                sendAnother: 'Enviar otra consulta'
            }
        },
        en: {
            sections: {
                overview: 'Overview'
            },
            subtitles: {
                home: 'Online Languages Academy',
                english: 'English Academy',
                french: 'French Academy',
                spanish: 'Spanish Academy',
                store: 'Academic Store',
                test: 'Placement Test'
            },
            titles: {
                home: 'L4E - Languages Academy',
                english: 'L4E - English Academy',
                french: 'L4E - French Academy',
                spanish: 'L4E - Spanish Academy',
                store: 'L4E - Academic Store',
                test: 'L4E - Placement Test'
            },
            nav: {
                home: 'Home',
                english: 'English',
                french: 'French',
                spanish: 'Spanish',
                store: 'Store',
                test: 'Placement Test',
                app: 'L4EverApp',
                languages: 'Languages',
                quickAccess: 'Quick access',
                demoCta: 'Book Free Demo',
                menuOpen: 'Open menu',
                menuClose: 'Close menu',
                toggleBar: 'Collapse bar',
                expandBar: 'Expand bar',
                info: 'General information',
                cart: 'Cart',
                languageSelector: 'Change language',
                appShort: 'L4EverApp',
                whatsappCta: 'Chat with us on WhatsApp',
                hideBar: 'Hide top bar',
                showBar: 'Show top bar',
                academicCart: 'Academic Cart',
                infoLegal: 'Legal Information'
            },
            whatsapp: {
                defaultMessage: 'Hello Languages4Ever, I would like information about your language programs.',
                floatingLabel: 'Chat on WhatsApp',
                supportLabel: 'WhatsApp Support'
            },
            footer: {
                description: 'Learn English, French, and Spanish effectively with 100% live online classes and full access to L4EverApp.',
                exploreTitle: 'Explore',
                sectionsTitle: 'On This Page',
                legalTitle: 'Information',
                contactTitle: 'Contact',
                rights: '©\u00A0{year} Languages4Ever. All rights reserved.',
                methodology: 'Methodology & CEFR',
                requirements: 'Requirements',
                faq: 'FAQ',
                terms: 'Terms & Conditions',
                privacy: 'Privacy Policy'
            },
            infoModal: {
                badge: 'General Information',
                title: 'Everything you need to know',
                legalTitle: 'Legal Information',
                subtitle: 'Explore our methodology, technical requirements, frequently asked questions, and official policies.',
                close: 'Close',
                faqSearchPlaceholder: 'Search a question...',
                faqNoResults: 'No questions matched your search.',
                tabs: {
                    methodology: 'Methodology',
                    requirements: 'Requirements',
                    faq: 'FAQ',
                    terms: 'Terms & Conditions',
                    privacy: 'Privacy Policy'
                },
                methodology: {
                    intro: 'We design a practical, flexible, and interactive learning experience tailored to your goals in English, French, and Spanish, combining 3 weekly hours of 100% live classes (30%) with 7 hours of practice on L4EverApp (70%).',
                    pillars: [
                        { icon: 'fa-comments', color: 'text-brand-600', title: 'Practical approach', text: 'You speak the language from day one; grammar is taught in real-world communication contexts.' },
                        { icon: 'fa-calendar-days', color: 'text-emerald-600', title: 'Flexible schedules', text: 'We adapt to your availability with weekday and weekend options.' },
                        { icon: 'fa-laptop-code', color: 'text-purple-600', title: 'Materials & L4EverApp included', text: 'Every live class includes free access to guides, digital resources, and 24/7 interactive tracks in L4EverApp.' },
                        { icon: 'fa-user-check', color: 'text-amber-600', title: 'Personalized attention', text: 'Continuous feedback to correct mistakes early and speed up your spoken fluency.' },
                        { icon: 'fa-user-graduate', color: 'text-indigo-600', title: 'University-degreed teachers', text: 'Our faculty consists of university-certified professionals trained in language teaching.' }
                    ],
                    cefrTitle: 'International Standard: Common European Framework of Reference (CEFR)',
                    cefrIntro: 'All our language tracks follow the international CEFR scale, structured into 6 progressive proficiency levels:',
                    cefrLevels: [
                        { style: 'bg-sky-50 border-sky-200', titleColor: 'text-sky-900', title: 'A1 – Beginner (Breakthrough) & A2 – Elementary (Waystage):', text: 'Understanding and expression in everyday situations, introductions, immediate surroundings, travel, and simple conversations about past events and future plans.' },
                        { style: 'bg-emerald-50 border-emerald-200', titleColor: 'text-emerald-900', title: 'B1 – Independent (Threshold) & B2 – Fluent (Vantage):', text: 'Conversational fluency, clear argumentation, comprehension of complex texts, and solid performance in academic and workplace settings.' },
                        { style: 'bg-purple-50 border-purple-200', titleColor: 'text-purple-900', title: 'C1 – Effective Operational Proficiency:', text: 'Comprehension of long, implicit texts and spontaneous, precise, formal communication at high professional, academic, and executive levels.' },
                        { style: 'bg-slate-100 border-slate-200', titleColor: 'text-slate-900', title: 'Why do our programs culminate at C1 instead of teaching C2 (Mastery)?', text: 'Level C1 certifies the full operational command required by international universities, official exams, and global employers. Level C2 represents philological specialization or near-native mastery built through years of prolonged immersion in countries where the language is spoken, beyond the scope of a regular academy course.' }
                    ]
                },
                requirements: {
                    intro: 'To get the most out of every live session and your L4EverApp access, make sure you have:',
                    testLinkText: 'free placement test',
                    items: [
                        { icon: 'fa-wifi', color: 'text-brand-600', title: 'Stable internet connection', text: 'Minimum recommended speed of 5 to 10 Mbps for smooth video calls on Zoom or Google Meet.' },
                        { icon: 'fa-laptop', color: 'text-emerald-600', title: 'Suitable device', text: 'Computer, laptop, or tablet with working camera and microphone (headphones recommended for clearer speaking practice).' },
                        { icon: 'fa-clipboard-check', color: 'text-purple-600', title: 'Initial placement', text: 'Complete our {testLink} so we can place you accurately in the right level and group.', hasTestLink: true },
                        { icon: 'fa-brain', color: 'text-amber-600', title: 'Commitment & practice', text: 'Willingness to dedicate about 1 hour per day (7 hours per week) to asynchronous review and practice in L4EverApp.' }
                    ]
                },
                faq: [
                    { q: 'Do I need prior experience to enroll?', a: 'No. We offer structured tracks from absolute beginner (A1) through advanced (C1) in English, French, and Spanish.' },
                    { q: 'How do I know which level to start at?', a: 'Take our free online placement test to get an accurate level recommendation based on your skills.' },
                    { q: 'How do live classes and L4EverApp work together?', a: 'We follow our 30/70 model (3 live synchronous hours + 7 asynchronous hours in L4EverApp per week): you prepare in L4EverApp, apply it in live classes, and reinforce to advance. Every live class enrollment includes full L4EverApp access at no extra cost.' },
                    { q: 'How does the 20% group discount work?', a: 'It applies when 2 or more people enroll together in the same billing cycle for our regular programs.' },
                    { q: 'How do I receive digital resources bought in the Store?', a: 'Once your online payment is approved, confirmation and download links are sent automatically to the email address entered at checkout.' },
                    { q: 'Can I switch schedules if needed?', a: 'Yes, schedule adjustments are subject to seat availability and are coordinated directly with our academic advisors on WhatsApp.' }
                ],
                terms: {
                    intro: 'By enrolling in our courses, purchasing items in the Academic Store, or using L4EverApp, you agree to the following service terms:',
                    clauses: [
                        { title: 'Live classes & attendance', text: 'Synchronous sessions are held live via Zoom or Google Meet with a 10-minute grace period.' },
                        { title: 'Payments, store & cancellations', text: 'Monthly tuition, tutoring packs, and digital resources are paid in advance. Refunds are not issued once the billing period begins or digital downloads are delivered.' },
                        { title: 'Group discount (20% OFF)', text: 'Applies exclusively when 2 or more students enroll in the same billing cycle and cannot be combined with other promotions.' },
                        { title: 'Intellectual property & materials', text: 'All guides, audio tracks, mock exams, and L4EverApp content are strictly for personal student use and may not be redistributed or resold without prior written consent.' }
                    ]
                },
                privacy: {
                    intro: 'At Languages4Ever we protect your privacy and safeguard the personal information you share when enrolling, taking our placement test, or ordering from our store:',
                    clauses: [
                        { title: 'Information collected', text: 'We collect only your name, email address, and phone/WhatsApp number to manage enrollments, coordinate schedules, send test results, and deliver digital orders.' },
                        { title: 'How we use your data', text: 'Your information is used strictly for academic administration, student support, and service communications. We never sell or transfer your data to third parties.' },
                        { title: 'Secure payments', text: 'Online payments are processed through certified external gateways. Languages4Ever never stores your card numbers or security codes.' },
                        { title: 'Your rights', text: 'You may request updates or deletion of your personal data at any time by writing to support@languages4ever.com or contacting our official WhatsApp.' }
                    ]
                }
            },
            cart: {
                title: 'Your Academic Cart',
                stepSubtitle1: 'Step 1 of 2 · Review your resources',
                stepSubtitle2: 'Step 2 of 2 · Enter your details and choose payment',
                stepSubtitle3: 'Order status',
                stepPill1: '1. Cart',
                stepPill2: '2. Details & Payment',
                emptyTitle: 'Your cart is empty',
                emptyDesc: 'Explore our guides, official mock packs, 1-on-1 tutoring, and L4EverApp access.',
                goToStore: 'Go to Store',
                subtotal: 'Estimated Total:',
                clear: 'Clear cart',
                continueToCheckout: 'Proceed to checkout',
                backToCart: 'Back to cart',
                orderSummary: 'Order summary ({count})',
                itemSingular: 'item',
                itemPlural: 'items',
                deliverySectionTitle: 'Delivery & receipt details',
                buyerName: 'Full name',
                buyerNamePlaceholder: 'e.g. Maria Lopez',
                buyerEmail: 'Email address',
                buyerEmailPlaceholder: 'you@example.com',
                buyerEmailHint: 'We will send your digital files, access links, and receipt here.',
                buyerPhone: 'Phone / WhatsApp',
                phoneOptionalTag: '(Optional)',
                phoneRecommendedTag: '(Recommended to schedule your tutoring)',
                buyerPhonePlaceholder: '+1 555 000 0000',
                paymentMethod: 'Payment method',
                gatewayPrimaryBadge: 'Primary',
                gatewayCardTitle: 'Credit or Debit Card',
                gatewayCardDesc: 'Securely processed by n1co · Local and international Visa & Mastercard',
                gatewaySecondaryBadge: 'International',
                gatewayPaypalTitle: 'PayPal',
                gatewayPaypalDesc: 'Pay with your PayPal account or card from any country',
                acceptTermsPrefix: 'I accept the ',
                termsLink: 'Terms & Conditions',
                andWord: ' and the ',
                privacyLink: 'Privacy Policy',
                payCardBtn: 'Pay {amount} by Card',
                payPaypalBtn: 'Pay {amount} with PayPal',
                securityNote: 'Encrypted transaction · We never store your card details',
                processing: 'Connecting to gateway...',
                verifyingTitle: 'Verifying your payment...',
                verifyingDesc: 'We are confirming your transaction with the payment gateway. This will only take a few seconds.',
                statusSuccessTitle: 'Payment confirmed!',
                statusSuccessDesc: 'Your order is confirmed and your digital files, access links, and receipt will be sent to your email.',
                statusPendingTitle: 'Payment pending verification',
                statusPendingDesc: 'Your bank or gateway is still confirming the transaction. If you were charged, you will receive your email shortly or you may contact us on WhatsApp with your order ID.',
                statusCancelledTitle: 'Payment cancelled',
                statusCancelledDesc: 'No charge was made. Your items remain saved in your cart whenever you are ready to try again.',
                statusErrorTitle: 'Could not complete payment',
                statusErrorDesc: 'There was a problem connecting to the payment server. Please try again shortly.',
                orderNumber: 'Order ID:',
                statusMethodLabel: 'Method:',
                statusTotalLabel: 'Total:',
                statusEmailLabel: 'Delivery to:',
                doneBtn: 'Done',
                retryBtn: 'Try again',
                close: 'Close cart',
                removeItem: 'Remove item',
                invalidName: 'Please enter your full name.',
                invalidEmail: 'Please enter a valid email address to receive your purchase.',
                invalidLegal: 'You must accept the Terms & Conditions and Privacy Policy.',
                invalidForm: 'Please complete all required fields and accept the Terms and Privacy Policy.',
                networkError: 'Connection error with the payment server. Please try again.'
            },
            form: {
                fullName: 'Full name *',
                emailOptional: 'Email address (Optional)',
                whatsappPhone: 'WhatsApp / Phone *',
                countryOther: 'Other',
                customPrefixPlaceholder: 'Code (e.g. +44)',
                courseInterest: 'Course or Service of Interest *',
                goalOptional: 'What is your main goal or question? (Optional)',
                groupPromo: 'Apply the 20% group discount promotion.',
                groupSize: 'How many people in total?',
                acceptTerms: 'I accept the Terms & Conditions *',
                acceptPrivacy: 'I have read and accept the Privacy Policy *',
                submit: 'Submit Request & Enroll',
                successTitle: 'Request received!',
                successDesc: 'We will contact you via WhatsApp or email as soon as possible.',
                sendAnother: 'Send another inquiry'
            }
        },
        fr: {
            sections: {
                overview: 'Présentation'
            },
            subtitles: {
                home: 'Académie de Langues en Ligne',
                english: 'Académie d’Anglais',
                french: 'Académie de Français',
                spanish: 'Académie d’Espagnol',
                store: 'Boutique Académique',
                test: 'Évaluation de Niveau'
            },
            titles: {
                home: 'L4E - Académie de Langues',
                english: 'L4E - Académie d’Anglais',
                french: 'L4E - Académie de Français',
                spanish: 'L4E - Académie d’Espagnol',
                store: 'L4E - Boutique Académique',
                test: 'L4E - Évaluation de Niveau'
            },
            nav: {
                home: 'Accueil',
                english: 'Anglais',
                french: 'Français',
                spanish: 'Espagnol',
                store: 'Boutique',
                test: 'Évaluation de Niveau',
                app: 'L4EverApp',
                languages: 'Langues',
                quickAccess: 'Accès rapides',
                demoCta: 'Cours d’Essai Gratuit',
                menuOpen: 'Ouvrir le menu',
                menuClose: 'Fermer le menu',
                toggleBar: 'Réduire la barre',
                expandBar: 'Déplier la barre',
                info: 'Informations générales',
                cart: 'Panier',
                languageSelector: 'Changer de langue',
                appShort: 'L4EverApp',
                whatsappCta: 'Écrivez-nous sur WhatsApp',
                hideBar: 'Masquer la barre supérieure',
                showBar: 'Afficher la barre supérieure',
                academicCart: 'Panier Académique',
                infoLegal: 'Informations Légales'
            },
            whatsapp: {
                defaultMessage: 'Bonjour Languages4Ever, je souhaite recevoir des informations sur vos programmes de langues.',
                floatingLabel: 'Écrire sur WhatsApp',
                supportLabel: 'Support WhatsApp'
            },
            footer: {
                description: 'Apprenez l’anglais, le français et l’espagnol efficacement avec des cours 100 % en ligne en direct et un accès à L4EverApp.',
                exploreTitle: 'Explorer',
                sectionsTitle: 'Sur Cette Page',
                legalTitle: 'Informations',
                contactTitle: 'Contact',
                rights: '©\u00A0{year} Languages4Ever. Tous droits réservés.',
                methodology: 'Méthodologie et CECR',
                requirements: 'Prérequis',
                faq: 'Questions fréquentes',
                terms: 'Conditions',
                privacy: 'Confidentialité'
            },
            infoModal: {
                badge: 'Informations Générales',
                title: 'Tout ce que vous devez savoir',
                legalTitle: 'Informations Légales',
                subtitle: 'Consultez notre méthodologie, les prérequis techniques, la FAQ et nos politiques officielles.',
                close: 'Fermer',
                faqSearchPlaceholder: 'Rechercher une question...',
                faqNoResults: 'Aucune question ne correspond à votre recherche.',
                tabs: {
                    methodology: 'Méthodologie',
                    requirements: 'Prérequis',
                    faq: 'FAQ',
                    terms: 'Conditions générales',
                    privacy: 'Confidentialité'
                },
                methodology: {
                    intro: 'Nous concevons un parcours pratique, flexible et interactif adapté à vos objectifs en anglais, français et espagnol, alliant 3 heures hebdomadaires de cours 100 % en direct (30 %) et 7 heures de pratique sur L4EverApp (70 %).',
                    pillars: [
                        { icon: 'fa-comments', color: 'text-brand-600', title: 'Approche pratique', text: 'Vous parlez la langue dès le premier cours ; la grammaire est appliquée à des situations réelles de communication.' },
                        { icon: 'fa-calendar-days', color: 'text-emerald-600', title: 'Horaires flexibles', text: 'Nous nous adaptons à votre emploi du temps avec des créneaux en semaine ou le week-end.' },
                        { icon: 'fa-laptop-code', color: 'text-purple-600', title: 'Supports et L4EverApp inclus', text: 'Chaque cours en direct inclut gratuitement guides, ressources numériques et parcours interactifs 24h/24 sur L4EverApp.' },
                        { icon: 'fa-user-check', color: 'text-amber-600', title: 'Suivi personnalisé', text: 'Retours constants pour corriger vos erreurs à temps et accélérer votre aisance orale.' },
                        { icon: 'fa-user-graduate', color: 'text-indigo-600', title: 'Enseignants diplômés', text: 'Équipe composée de professionnels diplômés en enseignement des langues.' }
                    ],
                    cefrTitle: 'Norme Internationale : Cadre Européen Commun de Référence (CECR)',
                    cefrIntro: 'Tous nos programmes suivent l’échelle internationale du CECR, structurée en 6 niveaux progressifs :',
                    cefrLevels: [
                        { style: 'bg-sky-50 border-sky-200', titleColor: 'text-sky-900', title: 'A1 – Introductif et A2 – Intermédiaire (Survie) :', text: 'Compréhension et expression dans des situations quotidiennes, présentations, environnement immédiat, voyages et échanges simples sur le passé et les projets.' },
                        { style: 'bg-emerald-50 border-emerald-200', titleColor: 'text-emerald-900', title: 'B1 – Seuil et B2 – Avancé (Indépendant) :', text: 'Aisance conversationnelle, argumentation claire, compréhension de textes complexes et performance solide en milieu académique et professionnel.' },
                        { style: 'bg-purple-50 border-purple-200', titleColor: 'text-purple-900', title: 'C1 – Autonome (Maîtrise opérationnelle efficace) :', text: 'Compréhension de textes longs et implicites et communication spontanée, précise et formelle à un haut niveau professionnel et universitaire.' },
                        { style: 'bg-slate-100 border-slate-200', titleColor: 'text-slate-900', title: 'Pourquoi nos programmes s’achèvent-ils au niveau C1 sans enseigner le C2 (Maîtrise) ?', text: 'Le niveau C1 certifie la maîtrise opérationnelle complète exigée par les universités internationales, les examens officiels et les entreprises mondiales. Le niveau C2 relève d’une spécialisation philologique ou d’une maîtrise quasi native acquise par des années d’immersion prolongée dans des pays où la langue est parlée.' }
                    ]
                },
                requirements: {
                    intro: 'Pour profiter pleinement de chaque séance en direct et de votre accès à L4EverApp, il vous suffit de disposer de :',
                    testLinkText: 'évaluation de niveau gratuite',
                    items: [
                        { icon: 'fa-wifi', color: 'text-brand-600', title: 'Connexion Internet stable', text: 'Débit minimum recommandé de 5 à 10 Mbps pour des visioconférences fluides sur Zoom ou Google Meet.' },
                        { icon: 'fa-laptop', color: 'text-emerald-600', title: 'Appareil adapté', text: 'Ordinateur, portable ou tablette avec caméra et microphone fonctionnels (écouteurs recommandés pour une meilleure clarté orale).' },
                        { icon: 'fa-clipboard-check', color: 'text-purple-600', title: 'Évaluation initiale', text: 'Passer notre {testLink} afin de vous orienter précisément vers le bon niveau et le bon groupe.', hasTestLink: true },
                        { icon: 'fa-brain', color: 'text-amber-600', title: 'Engagement et pratique', text: 'Consacrer environ 1 heure par jour (7 heures par semaine) à la révision et aux exercices asynchrones sur L4EverApp.' }
                    ]
                },
                faq: [
                    { q: 'Ai-je besoin d’une expérience préalable pour m’inscrire ?', a: 'Non. Nous proposons des parcours structurés du niveau débutant (A1) jusqu’au niveau avancé (C1) en anglais, français et espagnol.' },
                    { q: 'Comment savoir par quel niveau commencer ?', a: 'Passez notre évaluation de niveau gratuite en ligne pour obtenir une recommandation précise selon vos compétences.' },
                    { q: 'Comment les cours en direct et L4EverApp se complètent-ils ?', a: 'Nous appliquons notre modèle 30/70 (3 heures synchrones en direct + 7 heures asynchrones sur L4EverApp par semaine) : vous vous préparez sur L4EverApp, vous l’appliquez en direct puis vous renforcez vos acquis pour progresser. Toute inscription aux cours en direct inclut l’accès complet à L4EverApp sans frais supplémentaires.' },
                    { q: 'Comment fonctionne la réduction de groupe de 20 % ?', a: 'Elle s’applique dès 2 personnes inscrites ensemble sur le même cycle de facturation dans nos programmes réguliers.' },
                    { q: 'Comment recevoir les ressources numériques achetées en Boutique ?', a: 'Dès validation de votre paiement en ligne, la confirmation et les liens de téléchargement sont envoyés automatiquement à l’adresse e-mail saisie lors du paiement.' },
                    { q: 'Puis-je changer d’horaire si nécessaire ?', a: 'Oui, les changements d’horaire dépendent des places disponibles et se coordonnent directement avec notre équipe pédagogique sur WhatsApp.' }
                ],
                terms: {
                    intro: 'En vous inscrivant à nos cours, en achetant dans la Boutique Académique ou en utilisant L4EverApp, vous acceptez les conditions suivantes :',
                    clauses: [
                        { title: 'Cours en direct et présence', text: 'Les séances synchrones ont lieu en direct sur Zoom ou Google Meet avec une tolérance d’attente de 10 minutes.' },
                        { title: 'Paiements, boutique et annulations', text: 'Les mensualités, packs de tutorat et ressources numériques sont réglés à l’avance. Aucun remboursement n’est effectué après le début de la période ou la livraison numérique.' },
                        { title: 'Remise de groupe (20 %)', text: 'Valable uniquement pour 2 personnes ou plus inscrites sur le même cycle de facturation et non cumulable avec d’autres offres.' },
                        { title: 'Propriété intellectuelle', text: 'Les guides, audios, examens blancs et contenus de L4EverApp sont strictement réservés à l’usage personnel de l’étudiant inscrit et ne peuvent être redistribués sans autorisation écrite.' }
                    ]
                },
                privacy: {
                    intro: 'Chez Languages4Ever, nous protégeons votre vie privée et sécurisons les données personnelles partagées lors de votre inscription, de l’évaluation de niveau ou de vos achats :',
                    clauses: [
                        { title: 'Données collectées', text: 'Nous demandons uniquement votre nom, votre e-mail et votre numéro WhatsApp/téléphone pour gérer les inscriptions, les horaires, les résultats de l’évaluation et la livraison numérique.' },
                        { title: 'Utilisation des données', text: 'Vos informations servent exclusivement à la gestion académique, au support étudiant et aux communications liées au service. Nous ne vendons ni ne cédons jamais vos données à des tiers.' },
                        { title: 'Paiements sécurisés', text: 'Les paiements en ligne sont traités par des prestataires externes certifiés. Languages4Ever ne stocke jamais vos numéros de carte ni vos codes de sécurité.' },
                        { title: 'Droits de l’utilisateur', text: 'Vous pouvez demander la modification ou la suppression de vos données à tout moment en écrivant à support@languages4ever.com ou via notre WhatsApp officiel.' }
                    ]
                }
            },
            cart: {
                title: 'Votre Panier Académique',
                stepSubtitle1: 'Étape 1 sur 2 · Vérifiez vos ressources',
                stepSubtitle2: 'Étape 2 sur 2 · Vos coordonnées et moyen de paiement',
                stepSubtitle3: 'Statut de votre commande',
                stepPill1: '1. Panier',
                stepPill2: '2. Données et Paiement',
                emptyTitle: 'Votre panier est vide',
                emptyDesc: 'Découvrez nos guides, examens blancs officiels, tutorats 1-à-1 et accès à L4EverApp.',
                goToStore: 'Aller à la Boutique',
                subtotal: 'Total estimé :',
                clear: 'Vider le panier',
                continueToCheckout: 'Passer au paiement',
                backToCart: 'Retour au panier',
                orderSummary: 'Récapitulatif ({count})',
                itemSingular: 'article',
                itemPlural: 'articles',
                deliverySectionTitle: 'Coordonnées de livraison et reçu',
                buyerName: 'Nom complet',
                buyerNamePlaceholder: 'Ex. Marie Laurent',
                buyerEmail: 'Adresse e-mail',
                buyerEmailPlaceholder: 'vous@exemple.com',
                buyerEmailHint: 'Nous enverrons ici vos fichiers numériques, accès et reçu.',
                buyerPhone: 'Téléphone / WhatsApp',
                phoneOptionalTag: '(Optionnel)',
                phoneRecommendedTag: '(Recommandé pour planifier votre tutorat)',
                buyerPhonePlaceholder: '+33 6 00 00 00 00',
                paymentMethod: 'Moyen de paiement',
                gatewayPrimaryBadge: 'Principal',
                gatewayCardTitle: 'Carte de Crédit ou Débit',
                gatewayCardDesc: 'Traité en toute sécurité par n1co · Visa et Mastercard locales et internationales',
                gatewaySecondaryBadge: 'International',
                gatewayPaypalTitle: 'PayPal',
                gatewayPaypalDesc: 'Payez avec votre compte PayPal ou carte depuis n’importe quel pays',
                acceptTermsPrefix: 'J’accepte les ',
                termsLink: 'Conditions Générales',
                andWord: ' et la ',
                privacyLink: 'Politique de Confidentialité',
                payCardBtn: 'Payer {amount} par Carte',
                payPaypalBtn: 'Payer {amount} avec PayPal',
                securityNote: 'Transaction chiffrée · Nous ne stockons jamais vos données bancaires',
                processing: 'Connexion à la passerelle...',
                verifyingTitle: 'Vérification du paiement...',
                verifyingDesc: 'Nous confirmons votre transaction auprès de la passerelle. Cela ne prendra que quelques secondes.',
                statusSuccessTitle: 'Paiement confirmé !',
                statusSuccessDesc: 'Votre commande est enregistrée et vos fichiers numériques, accès et reçu seront envoyés à votre adresse e-mail.',
                statusPendingTitle: 'Paiement en cours de vérification',
                statusPendingDesc: 'Votre banque confirme encore l’opération. Si le débit a eu lieu, vous recevrez l’e-mail sous peu ou pouvez nous contacter sur WhatsApp avec votre numéro de commande.',
                statusCancelledTitle: 'Paiement annulé',
                statusCancelledDesc: 'Aucun montant n’a été débité. Vos articles restent enregistrés dans votre panier.',
                statusErrorTitle: 'Impossible de finaliser le paiement',
                statusErrorDesc: 'Un problème est survenu lors de la connexion au serveur de paiement. Veuillez réessayer.',
                orderNumber: 'Numéro de commande :',
                statusMethodLabel: 'Moyen :',
                statusTotalLabel: 'Total :',
                statusEmailLabel: 'Livraison à :',
                doneBtn: 'Terminé',
                retryBtn: 'Réessayer',
                close: 'Fermer le panier',
                removeItem: 'Supprimer l’article',
                invalidName: 'Veuillez saisir votre nom complet.',
                invalidEmail: 'Veuillez saisir une adresse e-mail valide pour recevoir votre achat.',
                invalidLegal: 'Vous devez accepter les Conditions Générales et la Politique de Confidentialité.',
                invalidForm: 'Veuillez remplir les champs obligatoires et accepter les Conditions et la Politique de Confidentialité.',
                networkError: 'Erreur de connexion au serveur de paiement. Veuillez réessayer.'
            },
            form: {
                fullName: 'Nom complet *',
                emailOptional: 'Adresse e-mail (Optionnel)',
                whatsappPhone: 'WhatsApp / Téléphone *',
                countryOther: 'Autre',
                customPrefixPlaceholder: 'Indicatif (ex. +33)',
                courseInterest: 'Cours ou Service Souhaité *',
                goalOptional: 'Quel est votre objectif ou votre question ? (Optionnel)',
                groupPromo: 'Profiter de la réduction de groupe de 20 %.',
                groupSize: 'Combien de personnes au total ?',
                acceptTerms: 'J’accepte les Conditions Générales *',
                acceptPrivacy: 'J’ai lu et j’accepte la Politique de Confidentialité *',
                submit: 'Envoyer la Demande',
                successTitle: 'Demande reçue avec succès !',
                successDesc: 'Nous vous contacterons par WhatsApp ou par e-mail dans les plus brefs délais.',
                sendAnother: 'Envoyer une autre demande'
            }
        }
    };
})();
