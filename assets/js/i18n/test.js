(function () {
    window.L4E_I18N = window.L4E_I18N || { common: {}, pages: {} };
    window.L4E_I18N.pages = window.L4E_I18N.pages || {};
    window.L4E_I18N.pages.test = {
    "es": {
        "titles": {
            "test": "L4E - Evaluación de Nivel"
        },
        "subtitles": {
            "test": "Evaluación de Nivel"
        },
        "meta": {
            "description": "Realiza nuestra evaluación de nivel adaptativa gratuita en inglés, francés o español (A1 a C1) y descubre tu nivel MCER en 5 a 8 minutos."
        },
        "whatsapp": {
            "testMessage": "Hola Languages4Ever, me gustaría recibir orientación sobre la Evaluación de Nivel y sus programas de idiomas."
        },
        "sections": {
            "evaluation": "Evaluación",
            "howItWorks": "Cómo Funciona",
            "cefrScale": "Escala MCER",
            "info": "Info General"
        },
        "hero": {
            "badge": "Diagnóstico Gratis Adaptativo & Progresivo",
            "title": "Descubre tu <span class=\"gradient-text\">nivel real</span><br>en 5 a 8 minutos",
            "subtitle": "Nuestra evaluación mide gramática, vocabulario, uso en contexto y comprensión lectora en <strong>4 etapas cortas</strong> (hasta 20 preguntas). Se adapta a tus respuestas para darte un resultado certero sin hacerte perder tiempo en preguntas demasiado difíciles."
        },
        "intro": {
            "title": "Elige el idioma que deseas evaluar",
            "subtitle": "No necesitas registrarte para ver tu diagnóstico y desglose por habilidades.",
            "languages": {
                "english": {
                    "name": "Inglés",
                    "desc": "Niveles A1 a C1 • Gramática, vocabulario y lectura"
                },
                "french": {
                    "name": "Francés",
                    "desc": "Niveles A1 a C1 • Estructuras, uso diario y lectura"
                },
                "spanish": {
                    "name": "Español (ELE)",
                    "desc": "Niveles A1 a C1 • Para estudiantes extranjeros"
                }
            },
            "nameLabel": "Tu nombre y apellido",
            "namePlaceholder": "Ej. Jason Smith",
            "startBtn": "Comenzar Evaluación de Nivel",
            "errors": {
                "empty": "Por favor, ingresa tu nombre y apellido para comenzar.",
                "invalidChars": "Solo se permiten letras y espacios (sin números ni caracteres especiales).",
                "fullName": "Por favor, ingresa tanto tu nombre como tu apellido (ej. Jason Smith)."
            },
            "tips": {
                "adaptive": "<strong>Adaptativa:</strong> si una etapa resulta muy compleja, la evaluación cierra antes para evitar frustración.",
                "noGuessing": "<strong>No adivines:</strong> usa el botón <em>«No estoy seguro»</em> para obtener un resultado verdaderamente fiel.",
                "fullReport": "<strong>Reporte completo:</strong> recibirás tu nivel MCER, análisis por áreas y recomendación de curso."
            }
        },
        "quiz": {
            "stages": [
                "Etapa 1 de 4: Fundamentos (A1–A2)",
                "Etapa 2 de 4: Comunicación Cotidiana (A2–B1)",
                "Etapa 3 de 4: Dominio Intermedio Alto (B1–B2)",
                "Etapa 4 de 4: Dominio Profesional y Académico (B2–C1)"
            ],
            "progress": "Pregunta {current} de {total}",
            "levelRef": "Nivel de referencia: {level}",
            "skills": {
                "grammar": "Gramática",
                "vocabulary": "Vocabulario",
                "context": "Uso en Contexto",
                "reading": "Comprensión Lectora"
            },
            "unsureBtn": "No estoy seguro",
            "exitBtn": "Salir",
            "nextBtn": "Siguiente",
            "finishBtn": "Ver Resultado"
        },
        "earlyStop": {
            "title": "¡Ya tenemos un diagnóstico muy claro!",
            "text": "Para evitar que las siguientes etapas resulten innecesariamente difíciles o largas, ya podemos calcular tu nivel exacto con las respuestas que nos diste.",
            "viewResultBtn": "Ver Mi Resultado Ahora",
            "continueBtn": "Prefiero continuar las demás etapas"
        },
        "result": {
            "greetingWithName": "Diagnóstico de {language} para {name}",
            "greetingDefault": "Diagnóstico de {language} Completado",
            "weightedAccuracy": "Precisión ponderada:",
            "correctAnswers": "Aciertos:",
            "duration": "Tiempo:",
            "skillsTitle": "Desglose por Área Evaluada",
            "notEvaluated": "No evaluada",
            "suggestedRoute": "Ruta Sugerida",
            "viewProgramBtn": "Ver Programa",
            "enrollCta": "Inscribirme a {course}",
            "repeatBtn": "Repetir",
            "changeLangBtn": "Evaluar otro idioma",
            "toggleReviewShow": "Ver revisión de mis respuestas",
            "toggleReviewHide": "Ocultar revisión de mis respuestas",
            "reviewQuestionMeta": "Pregunta {index} • {skill} ({level})",
            "yourAnswer": "Tu respuesta:",
            "correctAnswer": "Respuesta correcta:",
            "statusCorrect": "Correcta",
            "statusSkipped": "Omitida",
            "statusImprove": "Por reforzar",
            "skippedLabel": "Omitida",
            "whatsappTemplate": "¡Hola Languages4Ever! Acabo de completar la Evaluación de Nivel.\n\n{nameLine}• Idioma: {language}\n• Nivel estimado: {level} ({levelTitle})\n• Precisión ponderada: {weightedPct}% ({correct}/{total} aciertos)\n• Ruta sugerida: {course}\n\nDeseo coordinar mi breve validación oral gratuita e información de horarios.",
            "whatsappNameLine": "• Nombre: {name}\n",
            "levels": {
                "A1": {
                    "title": "Nivel Acceso (A1)",
                    "desc": "Reconoces estructuras básicas y vocabulario muy frecuente. Es el punto ideal para construir bases ordenadas y perder el miedo a hablar."
                },
                "A2": {
                    "title": "Nivel Plataforma (A2)",
                    "desc": "Comprendes situaciones cotidianas y frases simples, aunque aún necesitas reforzar tiempos verbales y ampliar vocabulario para conversar con fluidez."
                },
                "B1": {
                    "title": "Nivel Umbral (B1)",
                    "desc": "Te comunicas con claridad en temas familiares y laborales. El siguiente paso es ganar mayor espontaneidad y dominar estructuras complejas."
                },
                "B2": {
                    "title": "Nivel Avanzado (B2)",
                    "desc": "Posees un dominio sólido para trabajar, estudiar y argumentar en el idioma con buena precisión gramatical y comprensión lectora."
                },
                "C1": {
                    "title": "Nivel Dominio Operativo Eficaz (C1)",
                    "desc": "Manejas el idioma con alto grado de precisión, matices léxicos y comprensión profunda de textos complejos."
                }
            },
            "courses": {
                "english": {
                    "A1": {
                        "name": "Inglés Estándar A1–A2",
                        "desc": "Comienza desde bases sólidas con práctica hablada desde la primera clase y apoyo guiado en L4EverApp.",
                        "queryValue": "english-standard-a1-a2"
                    },
                    "A2": {
                        "name": "Inglés Estándar A2 hacia B1",
                        "desc": "Consolida tiempos verbales y gana soltura para sostener conversaciones cotidianas sin traducir mentalmente.",
                        "queryValue": "english-standard-a2-b1"
                    },
                    "B1": {
                        "name": "Inglés Estándar Intermedio (B1–B2)",
                        "desc": "Expande tu fluidez, precisión gramatical y vocabulario laboral para entrevistas y entornos profesionales.",
                        "queryValue": "english-standard-b1-b2"
                    },
                    "B2": {
                        "name": "Inglés Avanzado (B2–C1) o Certificación TOEFL / IELTS",
                        "desc": "Perfecciona matices, pronunciación y redacción ejecutiva o prepárate para TOEFL / IELTS.",
                        "queryValue": "english-advanced-b2-c1"
                    },
                    "C1": {
                        "name": "Inglés Profesional C1 y Especialización",
                        "desc": "Mantén un nivel ejecutivo sobresaliente con inglés técnico, debates avanzados o certificación internacional.",
                        "queryValue": "english-professional-c1"
                    }
                },
                "french": {
                    "A1": {
                        "name": "Francés Estándar A1–A2",
                        "desc": "Aprende fonética francesa, estructuras esenciales y comunicación cotidiana desde cero con apoyo en L4EverApp.",
                        "queryValue": "french-standard-a1-a2"
                    },
                    "A2": {
                        "name": "Francés Estándar A2 hacia B1",
                        "desc": "Fortalece tu comprensión auditiva y construye relatos en pasado y futuro con confianza.",
                        "queryValue": "french-standard-a2-b1"
                    },
                    "B1": {
                        "name": "Francés Estándar Intermedio (B1–B2)",
                        "desc": "Alcanza independencia comunicativa ideal para preparación DELF B1/B2 y proyectos en Canadá o Europa.",
                        "queryValue": "french-standard-b1-b2"
                    },
                    "B2": {
                        "name": "Francés Avanzado y Preparación TCF / DELF B2",
                        "desc": "Refina tu argumentación oral y escrita para metas migratorias, profesionales o universitarias.",
                        "queryValue": "french-advanced-b2-c1"
                    },
                    "C1": {
                        "name": "Francés Profesional C1 / DALF",
                        "desc": "Domina registros formales, matices estilísticos y análisis de discursos complejos.",
                        "queryValue": "french-professional-c1"
                    }
                },
                "spanish": {
                    "A1": {
                        "name": "Español Estándar A1–A2 (ELE)",
                        "desc": "Construye vocabulario esencial y conversación práctica con apoyo guiado en niveles iniciales.",
                        "queryValue": "spanish-standard-a1-a2"
                    },
                    "A2": {
                        "name": "Español Estándar A2 hacia B1 (ELE)",
                        "desc": "Afianza los pasados, pronombres y situaciones diarias para comunicarte con mayor soltura.",
                        "queryValue": "spanish-standard-a2-b1"
                    },
                    "B1": {
                        "name": "Español Estándar Intermedio (B1–B2)",
                        "desc": "Domina el subjuntivo en contexto real, conversaciones fluidas y español profesional.",
                        "queryValue": "spanish-standard-b1-b2"
                    },
                    "B2": {
                        "name": "Español Avanzado y Preparación DELE B2",
                        "desc": "Perfecciona matices culturales, expresiones idiomáticas y redacción laboral.",
                        "queryValue": "spanish-advanced-b2-c1"
                    },
                    "C1": {
                        "name": "Español Profesional C1 / DELE C1",
                        "desc": "Pulido estilístico, argumentación avanzada y dominio profesional completo.",
                        "queryValue": "spanish-professional-c1"
                    }
                }
            }
        },
        "howItWorks": {
            "badge": "Diseño Pedagógico",
            "title": "Precisa, pero sin agotarte",
            "subtitle": "Combinamos tres criterios para que el diagnóstico sea confiable y ágil:",
            "cards": {
                "staged": {
                    "title": "Dificultad Escalonada",
                    "desc": "Cada etapa sube de complejidad (A1–A2, A2–B1, B1–B2 y B2–C1) y pondera las respuestas según su nivel de exigencia."
                },
                "noFrustration": {
                    "title": "Sin Frustración ni Adivinanzas",
                    "desc": "Puedes omitir cualquier ítem que no domines y el sistema te propone cerrar antes si ya determinó tu banda real."
                },
                "fullReport": {
                    "title": "Reporte Completo",
                    "desc": "Al terminar, recibes tu nivel MCER, el desglose por habilidades y la ruta sugerida para seguir avanzando."
                }
            }
        },
        "cefr": {
            "badge": "Estándar Internacional",
            "title": "¿Qué significa cada nivel MCER?",
            "subtitle": "El Marco Común Europeo de Referencia (MCER) es el estándar internacional que divide el dominio de un idioma en 6 niveles progresivos: desde A1 (Acceso) hasta C2 (Maestría).",
            "levels": {
                "a1": {
                    "tag": "A1 – USUARIO PRINCIPIANTE",
                    "name": "Acceso",
                    "tagline": "Primer contacto con el idioma",
                    "items": [
                        "Presentarte y saludar",
                        "Frases cotidianas muy simples",
                        "Vocabulario básico (números, familia, rutina)",
                        "Preguntas y respuestas sencillas"
                    ]
                },
                "a2": {
                    "tag": "A2 – USUARIO ELEMENTAL",
                    "name": "Plataforma",
                    "tagline": "Comunicación en situaciones diarias",
                    "items": [
                        "Conversaciones simples de compras y viajes",
                        "Hablar de tu pasado y planes futuros",
                        "Describir tu entorno, familia y trabajo",
                        "Entender mensajes cortos y claros"
                    ]
                },
                "b1": {
                    "tag": "B1 – USUARIO INDEPENDIENTE",
                    "name": "Umbral",
                    "tagline": "Desenvolvimiento cotidiano con confianza",
                    "items": [
                        "Expresar opiniones, gustos y planes",
                        "Desenvolverse en viajes y situaciones imprevistas",
                        "Redactar textos sencillos y coherentes",
                        "Entender los puntos principales de una charla"
                    ]
                },
                "b2": {
                    "tag": "B2 – USUARIO FLUIDO",
                    "name": "Avanzado",
                    "tagline": "Comunicación eficaz laboral y académica",
                    "items": [
                        "Participar en debates y entrevistas laborales",
                        "Comprender textos complejos y técnicos",
                        "Hablar con naturalidad y espontaneidad",
                        "Redactar informes y argumentos detallados"
                    ]
                },
                "c1": {
                    "tag": "C1 – USUARIO OPERATIVO",
                    "name": "Dominio Operativo Eficaz",
                    "tagline": "Nivel profesional, académico y ejecutivo",
                    "items": [
                        "Comunicarte con precisión y fluidez natural",
                        "Comprender textos largos, implícitos y exigentes",
                        "Presentaciones, negociaciones y redacción formal",
                        "Nivel requerido para universidades y multinacionales"
                    ]
                },
                "c2": {
                    "tag": "C2 – USUARIO NATIVO",
                    "name": "Maestría",
                    "tagline": "Nivel de referencia · No se imparte en cursos",
                    "items": [
                        "Comprensión total de matices culturales e históricos",
                        "Precisión estilística y literaria equiparable a un nativo",
                        "Se alcanza mediante inmersión prolongada y años de práctica"
                    ]
                }
            },
            "whyNoC2Title": "¿Por qué no enseñamos el nivel C2?",
            "whyNoC2Text": "Porque el C2 no se aprende en un salón de clases: representa un nivel de maestría nativa que se construye viviendo el idioma durante años. Nuestro objetivo real y honesto es llevarte hasta <strong>C1 (Dominio Operativo Eficaz)</strong>, el nivel más alto que exigen universidades, certificaciones internacionales y empresas globales."
        }
    },
    "en": {
        "titles": {
            "test": "L4E - Placement Test"
        },
        "subtitles": {
            "test": "Placement Test"
        },
        "meta": {
            "description": "Take our free adaptive placement test in English, French, or Spanish (A1 to C1) and discover your CEFR level in 5 to 8 minutes."
        },
        "whatsapp": {
            "testMessage": "Hello Languages4Ever, I would like guidance about the Placement Test and your language programs."
        },
        "sections": {
            "evaluation": "Placement Test",
            "howItWorks": "How It Works",
            "cefrScale": "CEFR Scale",
            "info": "General Info"
        },
        "hero": {
            "badge": "Free Adaptive & Progressive Diagnostic",
            "title": "Discover your <span class=\"gradient-text\">real level</span><br>in 5 to 8 minutes",
            "subtitle": "Our placement test evaluates grammar, vocabulary, contextual usage, and reading comprehension in <strong>4 short stages</strong> (up to 20 questions). It adapts to your answers to give you an accurate result without wasting time on overly difficult questions."
        },
        "intro": {
            "title": "Choose the language you want to evaluate",
            "subtitle": "No sign-up required to view your diagnostic and skill breakdown.",
            "languages": {
                "english": {
                    "name": "English",
                    "desc": "Levels A1 to C1 • Grammar, vocabulary, and reading"
                },
                "french": {
                    "name": "French",
                    "desc": "Levels A1 to C1 • Structures, everyday usage, and reading"
                },
                "spanish": {
                    "name": "Spanish (ELE)",
                    "desc": "Levels A1 to C1 • For international learners"
                }
            },
            "nameLabel": "Your first and last name",
            "namePlaceholder": "e.g. Jason Smith",
            "startBtn": "Start Placement Test",
            "errors": {
                "empty": "Please enter your first and last name to begin.",
                "invalidChars": "Only letters and spaces are allowed (no numbers or special characters).",
                "fullName": "Please enter both your first and last name (e.g. Jason Smith)."
            },
            "tips": {
                "adaptive": "<strong>Adaptive:</strong> if a stage feels too challenging, the assessment wraps up early to avoid frustration.",
                "noGuessing": "<strong>Don't guess:</strong> use the <em>\"Not sure\"</em> button to get a truly accurate diagnostic.",
                "fullReport": "<strong>Full report:</strong> receive your CEFR level, area breakdown, and course recommendation."
            }
        },
        "quiz": {
            "stages": [
                "Stage 1 of 4: Foundations (A1–A2)",
                "Stage 2 of 4: Everyday Communication (A2–B1)",
                "Stage 3 of 4: Upper-Intermediate Mastery (B1–B2)",
                "Stage 4 of 4: Professional & Academic Mastery (B2–C1)"
            ],
            "progress": "Question {current} of {total}",
            "levelRef": "Reference level: {level}",
            "skills": {
                "grammar": "Grammar",
                "vocabulary": "Vocabulary",
                "context": "Usage in Context",
                "reading": "Reading Comprehension"
            },
            "unsureBtn": "Not sure",
            "exitBtn": "Exit",
            "nextBtn": "Next",
            "finishBtn": "View Result"
        },
        "earlyStop": {
            "title": "We already have a very clear diagnostic!",
            "text": "To keep the remaining stages from feeling unnecessarily long or difficult, we can already calculate your exact level from the answers you provided.",
            "viewResultBtn": "View My Result Now",
            "continueBtn": "I prefer to continue the remaining stages"
        },
        "result": {
            "greetingWithName": "{language} Diagnostic for {name}",
            "greetingDefault": "{language} Diagnostic Completed",
            "weightedAccuracy": "Weighted accuracy:",
            "correctAnswers": "Correct:",
            "duration": "Time:",
            "skillsTitle": "Breakdown by Evaluated Area",
            "notEvaluated": "Not evaluated",
            "suggestedRoute": "Suggested Path",
            "viewProgramBtn": "View Program",
            "enrollCta": "Enroll in {course}",
            "repeatBtn": "Retake",
            "changeLangBtn": "Evaluate another language",
            "toggleReviewShow": "Review my answers",
            "toggleReviewHide": "Hide answer review",
            "reviewQuestionMeta": "Question {index} • {skill} ({level})",
            "yourAnswer": "Your answer:",
            "correctAnswer": "Correct answer:",
            "statusCorrect": "Correct",
            "statusSkipped": "Skipped",
            "statusImprove": "Needs review",
            "skippedLabel": "Skipped",
            "whatsappTemplate": "Hello Languages4Ever! I just completed the Placement Test.\n\n{nameLine}• Language: {language}\n• Estimated level: {level} ({levelTitle})\n• Weighted accuracy: {weightedPct}% ({correct}/{total} correct)\n• Suggested path: {course}\n\nI would like to schedule my brief free oral check and receive schedule information.",
            "whatsappNameLine": "• Name: {name}\n",
            "levels": {
                "A1": {
                    "title": "Breakthrough Level (A1)",
                    "desc": "You recognize basic structures and high-frequency vocabulary. This is the ideal starting point to build solid foundations and gain confidence speaking."
                },
                "A2": {
                    "title": "Waystage Level (A2)",
                    "desc": "You understand everyday situations and simple sentences, though reinforcing verb tenses and expanding vocabulary will help you converse more smoothly."
                },
                "B1": {
                    "title": "Threshold Level (B1)",
                    "desc": "You communicate clearly on familiar and workplace topics. The next step is gaining greater spontaneity and mastering more complex structures."
                },
                "B2": {
                    "title": "Vantage Level (B2)",
                    "desc": "You have a strong command for working, studying, and presenting arguments with good grammatical precision and reading comprehension."
                },
                "C1": {
                    "title": "Effective Operational Proficiency (C1)",
                    "desc": "You handle the language with high accuracy, lexical nuance, and deep comprehension of demanding, complex texts."
                }
            },
            "courses": {
                "english": {
                    "A1": {
                        "name": "Standard English A1–A2",
                        "desc": "Start with solid foundations, spoken practice from day one, and guided support inside L4EverApp.",
                        "queryValue": "english-standard-a1-a2"
                    },
                    "A2": {
                        "name": "Standard English A2 to B1",
                        "desc": "Consolidate verb tenses and build fluency to hold everyday conversations without translating in your head.",
                        "queryValue": "english-standard-a2-b1"
                    },
                    "B1": {
                        "name": "Standard Intermediate English (B1–B2)",
                        "desc": "Expand your fluency, grammatical accuracy, and workplace vocabulary for interviews and professional environments.",
                        "queryValue": "english-standard-b1-b2"
                    },
                    "B2": {
                        "name": "Advanced English (B2–C1) or TOEFL / IELTS Prep",
                        "desc": "Refine nuance, pronunciation, and executive writing, or prepare for TOEFL / IELTS certification.",
                        "queryValue": "english-advanced-b2-c1"
                    },
                    "C1": {
                        "name": "Professional English C1 & Specialization",
                        "desc": "Maintain an outstanding executive level with technical English, advanced debates, or international certification.",
                        "queryValue": "english-professional-c1"
                    }
                },
                "french": {
                    "A1": {
                        "name": "Standard French A1–A2",
                        "desc": "Learn French phonetics, essential structures, and everyday communication from scratch with L4EverApp support.",
                        "queryValue": "french-standard-a1-a2"
                    },
                    "A2": {
                        "name": "Standard French A2 to B1",
                        "desc": "Strengthen listening comprehension and talk confidently about past experiences and future plans.",
                        "queryValue": "french-standard-a2-b1"
                    },
                    "B1": {
                        "name": "Standard Intermediate French (B1–B2)",
                        "desc": "Reach communicative independence ideal for DELF B1/B2 preparation and projects in Canada or Europe.",
                        "queryValue": "french-standard-b1-b2"
                    },
                    "B2": {
                        "name": "Advanced French & TCF / DELF B2 Prep",
                        "desc": "Refine oral and written argumentation for immigration, professional, or university goals.",
                        "queryValue": "french-advanced-b2-c1"
                    },
                    "C1": {
                        "name": "Professional French C1 / DALF",
                        "desc": "Master formal registers, stylistic nuance, and analysis of complex discourse.",
                        "queryValue": "french-professional-c1"
                    }
                },
                "spanish": {
                    "A1": {
                        "name": "Standard Spanish A1–A2 (ELE)",
                        "desc": "Build core vocabulary and practical conversation with guided support for beginner stages.",
                        "queryValue": "spanish-standard-a1-a2"
                    },
                    "A2": {
                        "name": "Standard Spanish A2 to B1 (ELE)",
                        "desc": "Solidify past tenses, pronouns, and everyday situations to communicate with greater ease.",
                        "queryValue": "spanish-standard-a2-b1"
                    },
                    "B1": {
                        "name": "Standard Intermediate Spanish (B1–B2)",
                        "desc": "Master the subjunctive in real context, fluent conversations, and professional Spanish.",
                        "queryValue": "spanish-standard-b1-b2"
                    },
                    "B2": {
                        "name": "Advanced Spanish & DELE B2 Prep",
                        "desc": "Polish cultural nuances, idiomatic expressions, and workplace writing.",
                        "queryValue": "spanish-advanced-b2-c1"
                    },
                    "C1": {
                        "name": "Professional Spanish C1 / DELE C1",
                        "desc": "Stylistic refinement, advanced argumentation, and full professional mastery.",
                        "queryValue": "spanish-professional-c1"
                    }
                }
            }
        },
        "howItWorks": {
            "badge": "Pedagogical Design",
            "title": "Accurate, without exhausting you",
            "subtitle": "We combine three criteria to keep your diagnostic reliable and agile:",
            "cards": {
                "staged": {
                    "title": "Progressive Difficulty",
                    "desc": "Each stage increases in complexity (A1–A2, A2–B1, B1–B2, and B2–C1) and weights answers according to their difficulty level."
                },
                "noFrustration": {
                    "title": "No Frustration or Guessing",
                    "desc": "You can skip any item you are unsure about, and the system offers an early finish once your real band is clear."
                },
                "fullReport": {
                    "title": "Complete Report",
                    "desc": "At the end, you receive your CEFR level, a skill-by-skill breakdown, and a suggested learning path to keep progressing."
                }
            }
        },
        "cefr": {
            "badge": "International Standard",
            "title": "What does each CEFR level mean?",
            "subtitle": "The Common European Framework of Reference (CEFR) is the international standard that divides language proficiency into 6 progressive levels: from A1 (Breakthrough) to C2 (Mastery).",
            "levels": {
                "a1": {
                    "tag": "A1 – BEGINNER USER",
                    "name": "Breakthrough",
                    "tagline": "First contact with the language",
                    "items": [
                        "Introduce yourself and greet others",
                        "Very simple everyday phrases",
                        "Basic vocabulary (numbers, family, routine)",
                        "Simple questions and answers"
                    ]
                },
                "a2": {
                    "tag": "A2 – ELEMENTARY USER",
                    "name": "Waystage",
                    "tagline": "Communication in everyday situations",
                    "items": [
                        "Simple conversations for shopping and travel",
                        "Talk about your past and future plans",
                        "Describe your surroundings, family, and work",
                        "Understand short, clear messages"
                    ]
                },
                "b1": {
                    "tag": "B1 – INDEPENDENT USER",
                    "name": "Threshold",
                    "tagline": "Confident everyday interaction",
                    "items": [
                        "Express opinions, preferences, and plans",
                        "Handle travel and unexpected situations",
                        "Write clear, connected texts",
                        "Understand the main points of a talk"
                    ]
                },
                "b2": {
                    "tag": "B2 – FLUENT USER",
                    "name": "Vantage",
                    "tagline": "Effective workplace and academic communication",
                    "items": [
                        "Take part in debates and job interviews",
                        "Understand complex and technical texts",
                        "Speak naturally and spontaneously",
                        "Write detailed reports and arguments"
                    ]
                },
                "c1": {
                    "tag": "C1 – OPERATIONAL USER",
                    "name": "Effective Operational Proficiency",
                    "tagline": "Professional, academic, and executive level",
                    "items": [
                        "Communicate with precision and natural fluency",
                        "Understand long, implicit, and demanding texts",
                        "Presentations, negotiations, and formal writing",
                        "Level required by universities and multinationals"
                    ]
                },
                "c2": {
                    "tag": "C2 – NATIVE-LIKE USER",
                    "name": "Mastery",
                    "tagline": "Reference benchmark · Not taught in courses",
                    "items": [
                        "Full grasp of cultural and historical nuances",
                        "Stylistic and literary precision comparable to a native speaker",
                        "Achieved through prolonged immersion and years of lived practice"
                    ]
                }
            },
            "whyNoC2Title": "Why don't we teach level C2?",
            "whyNoC2Text": "Because C2 is not learned in a classroom: it represents native-like mastery built by living the language over many years. Our real, honest goal is to guide you all the way to <strong>C1 (Effective Operational Proficiency)</strong>, the highest level required by universities, international certifications, and global companies."
        }
    },
    "fr": {
        "titles": {
            "test": "L4E - Évaluation de Niveau"
        },
        "subtitles": {
            "test": "Évaluation de Niveau"
        },
        "meta": {
            "description": "Passez notre évaluation de niveau adaptative gratuite en anglais, français ou espagnol (A1 à C1) et découvrez votre niveau CECR en 5 à 8 minutes."
        },
        "whatsapp": {
            "testMessage": "Bonjour Languages4Ever, je souhaite recevoir des informations sur l’Évaluation de Niveau et vos programmes de langues."
        },
        "sections": {
            "evaluation": "Évaluation",
            "howItWorks": "Fonctionnement",
            "cefrScale": "Échelle CECR",
            "info": "Infos Générales"
        },
        "hero": {
            "badge": "Diagnostic Gratuit Adaptatif & Progressif",
            "title": "Découvrez votre <span class=\"gradient-text\">niveau réel</span><br>en 5 à 8 minutes",
            "subtitle": "Notre évaluation mesure la grammaire, le vocabulaire, l’usage en contexte et la compréhension écrite en <strong>4 étapes courtes</strong> (jusqu’à 20 questions). Elle s’adapte à vos réponses pour un résultat fiable sans vous faire perdre de temps sur des questions trop complexes."
        },
        "intro": {
            "title": "Choisissez la langue que vous souhaitez évaluer",
            "subtitle": "Aucune inscription requise pour consulter votre diagnostic et votre bilan par compétences.",
            "languages": {
                "english": {
                    "name": "Anglais",
                    "desc": "Niveaux A1 à C1 • Grammaire, vocabulaire et lecture"
                },
                "french": {
                    "name": "Français",
                    "desc": "Niveaux A1 à C1 • Structures, usage quotidien et lecture"
                },
                "spanish": {
                    "name": "Espagnol (ELE)",
                    "desc": "Niveaux A1 à C1 • Pour apprenants internationaux"
                }
            },
            "nameLabel": "Votre prénom et nom",
            "namePlaceholder": "Ex. Jason Smith",
            "startBtn": "Commencer l’Évaluation de Niveau",
            "errors": {
                "empty": "Veuillez saisir votre prénom et votre nom pour commencer.",
                "invalidChars": "Seules les lettres et les espaces sont autorisés (sans chiffres ni caractères spéciaux).",
                "fullName": "Veuillez saisir votre prénom et votre nom (ex. Jason Smith)."
            },
            "tips": {
                "adaptive": "<strong>Adaptative :</strong> si une étape devient trop complexe, l’évaluation se conclut plus tôt pour éviter toute frustration.",
                "noGuessing": "<strong>Ne devinez pas :</strong> utilisez le bouton <em>« Je ne suis pas sûr »</em> pour un diagnostic réellement fidèle.",
                "fullReport": "<strong>Bilan complet :</strong> recevez votre niveau CECR, l’analyse par domaine et la recommandation de parcours."
            }
        },
        "quiz": {
            "stages": [
                "Étape 1 sur 4 : Bases (A1–A2)",
                "Étape 2 sur 4 : Communication Quotidienne (A2–B1)",
                "Étape 3 sur 4 : Maîtrise Intermédiaire Supérieure (B1–B2)",
                "Étape 4 sur 4 : Maîtrise Professionnelle et Académique (B2–C1)"
            ],
            "progress": "Question {current} sur {total}",
            "levelRef": "Niveau de référence : {level}",
            "skills": {
                "grammar": "Grammaire",
                "vocabulary": "Vocabulaire",
                "context": "Usage en Contexte",
                "reading": "Compréhension Écrite"
            },
            "unsureBtn": "Je ne suis pas sûr",
            "exitBtn": "Quitter",
            "nextBtn": "Suivant",
            "finishBtn": "Voir le Résultat"
        },
        "earlyStop": {
            "title": "Nous avons déjà un diagnostic très clair !",
            "text": "Pour éviter que les étapes suivantes ne soient inutilement longues ou difficiles, nous pouvons déjà calculer votre niveau exact à partir de vos réponses.",
            "viewResultBtn": "Voir Mon Résultat Maintenant",
            "continueBtn": "Je préfère continuer les autres étapes"
        },
        "result": {
            "greetingWithName": "Diagnostic de {language} pour {name}",
            "greetingDefault": "Diagnostic de {language} Terminé",
            "weightedAccuracy": "Précision pondérée :",
            "correctAnswers": "Bonnes réponses :",
            "duration": "Temps :",
            "skillsTitle": "Détail par Domaine Évalué",
            "notEvaluated": "Non évalué",
            "suggestedRoute": "Parcours Suggéré",
            "viewProgramBtn": "Voir le Programme",
            "enrollCta": "M’inscrire à {course}",
            "repeatBtn": "Recommencer",
            "changeLangBtn": "Évaluer une autre langue",
            "toggleReviewShow": "Voir la correction de mes réponses",
            "toggleReviewHide": "Masquer la correction de mes réponses",
            "reviewQuestionMeta": "Question {index} • {skill} ({level})",
            "yourAnswer": "Votre réponse :",
            "correctAnswer": "Bonne réponse :",
            "statusCorrect": "Correcte",
            "statusSkipped": "Passée",
            "statusImprove": "À renforcer",
            "skippedLabel": "Passée",
            "whatsappTemplate": "Bonjour Languages4Ever ! Je viens de terminer l’Évaluation de Niveau.\n\n{nameLine}• Langue : {language}\n• Niveau estimé : {level} ({levelTitle})\n• Précision pondérée : {weightedPct} % ({correct}/{total} bonnes réponses)\n• Parcours suggéré : {course}\n\nJe souhaite planifier ma courte validation orale gratuite et recevoir les horaires disponibles.",
            "whatsappNameLine": "• Nom : {name}\n",
            "levels": {
                "A1": {
                    "title": "Niveau Introductif (A1)",
                    "desc": "Vous reconnaissez les structures de base et le vocabulaire très fréquent. C’est le point de départ idéal pour bâtir des bases solides et oser parler."
                },
                "A2": {
                    "title": "Niveau Intermédiaire Élémentaire (A2)",
                    "desc": "Vous comprenez des situations courantes et des phrases simples, mais consolider les temps verbaux et enrichir votre vocabulaire fluidifiera vos échanges."
                },
                "B1": {
                    "title": "Niveau Seuil (B1)",
                    "desc": "Vous communiquez clairement sur des sujets familiers et professionnels. La prochaine étape consiste à gagner en spontanéité et à maîtriser des structures complexes."
                },
                "B2": {
                    "title": "Niveau Avancé (B2)",
                    "desc": "Vous disposez d’une solide maîtrise pour travailler, étudier et argumenter avec une bonne précision grammaticale et une compréhension écrite fiable."
                },
                "C1": {
                    "title": "Niveau Autonome (C1)",
                    "desc": "Vous maniez la langue avec une grande précision, des nuances lexicales fines et une compréhension approfondie de textes complexes."
                }
            },
            "courses": {
                "english": {
                    "A1": {
                        "name": "Anglais Standard A1–A2",
                        "desc": "Démarrez sur des bases solides avec de la pratique orale dès la première séance et un accompagnement guidé sur L4EverApp.",
                        "queryValue": "english-standard-a1-a2"
                    },
                    "A2": {
                        "name": "Anglais Standard A2 vers B1",
                        "desc": "Consolidez les temps verbaux et gagnez en aisance pour tenir des conversations quotidiennes sans traduire mentalement.",
                        "queryValue": "english-standard-a2-b1"
                    },
                    "B1": {
                        "name": "Anglais Standard Intermédiaire (B1–B2)",
                        "desc": "Développez votre fluidité, votre précision grammaticale et votre vocabulaire professionnel pour les entretiens et le travail.",
                        "queryValue": "english-standard-b1-b2"
                    },
                    "B2": {
                        "name": "Anglais Avancé (B2–C1) ou Préparation TOEFL / IELTS",
                        "desc": "Affinez vos nuances, votre prononciation et votre rédaction professionnelle, ou préparez le TOEFL / IELTS.",
                        "queryValue": "english-advanced-b2-c1"
                    },
                    "C1": {
                        "name": "Anglais Professionnel C1 et Spécialisation",
                        "desc": "Maintenez un niveau exécutif d’excellence avec l’anglais technique, des débats avancés ou une certification internationale.",
                        "queryValue": "english-professional-c1"
                    }
                },
                "french": {
                    "A1": {
                        "name": "Français Standard A1–A2",
                        "desc": "Apprenez la phonétique française, les structures essentielles et la communication quotidienne dès zéro avec L4EverApp.",
                        "queryValue": "french-standard-a1-a2"
                    },
                    "A2": {
                        "name": "Français Standard A2 vers B1",
                        "desc": "Renforcez votre compréhension orale et racontez le passé comme vos projets futurs avec assurance.",
                        "queryValue": "french-standard-a2-b1"
                    },
                    "B1": {
                        "name": "Français Standard Intermédiaire (B1–B2)",
                        "desc": "Atteignez une autonomie idéale pour la préparation DELF B1/B2 et vos projets au Canada ou en Europe.",
                        "queryValue": "french-standard-b1-b2"
                    },
                    "B2": {
                        "name": "Français Avancé et Préparation TCF / DELF B2",
                        "desc": "Affinez votre argumentation orale et écrite pour vos objectifs d’immigration, professionnels ou universitaires.",
                        "queryValue": "french-advanced-b2-c1"
                    },
                    "C1": {
                        "name": "Français Professionnel C1 / DALF",
                        "desc": "Maîtrisez les registres formels, les nuances stylistiques et l’analyse de discours complexes.",
                        "queryValue": "french-professional-c1"
                    }
                },
                "spanish": {
                    "A1": {
                        "name": "Espagnol Standard A1–A2 (ELE)",
                        "desc": "Acquérez le vocabulaire essentiel et la conversation pratique avec un suivi guidé pour débutants.",
                        "queryValue": "spanish-standard-a1-a2"
                    },
                    "A2": {
                        "name": "Espagnol Standard A2 vers B1 (ELE)",
                        "desc": "Consolidez les temps du passé, les pronoms et les situations du quotidien pour vous exprimer avec plus d’aisance.",
                        "queryValue": "spanish-standard-a2-b1"
                    },
                    "B1": {
                        "name": "Espagnol Standard Intermédiaire (B1–B2)",
                        "desc": "Maîtrisez le subjonctif en contexte réel, les échanges fluides et l’espagnol professionnel.",
                        "queryValue": "spanish-standard-b1-b2"
                    },
                    "B2": {
                        "name": "Espagnol Avancé et Préparation DELE B2",
                        "desc": "Perfectionnez les nuances culturelles, les expressions idiomatiques et la rédaction professionnelle.",
                        "queryValue": "spanish-advanced-b2-c1"
                    },
                    "C1": {
                        "name": "Espagnol Professionnel C1 / DELE C1",
                        "desc": "Finition stylistique, argumentation avancée et maîtrise professionnelle complète.",
                        "queryValue": "spanish-professional-c1"
                    }
                }
            }
        },
        "howItWorks": {
            "badge": "Conception Pédagogique",
            "title": "Précise, sans vous épuiser",
            "subtitle": "Nous combinons trois critères pour un diagnostic à la fois fiable et fluide :",
            "cards": {
                "staged": {
                    "title": "Difficulté Progressive",
                    "desc": "Chaque étape monte en complexité (A1–A2, A2–B1, B1–B2 et B2–C1) et pondère les réponses selon leur niveau d’exigence."
                },
                "noFrustration": {
                    "title": "Sans Frustration ni Hasard",
                    "desc": "Vous pouvez passer toute question incertaine et le système vous propose de conclure plus tôt dès que votre niveau réel est établi."
                },
                "fullReport": {
                    "title": "Bilan Complet",
                    "desc": "À la fin, vous obtenez votre niveau CECR, le détail par compétences et le parcours conseillé pour continuer à progresser."
                }
            }
        },
        "cefr": {
            "badge": "Référentiel International",
            "title": "Que signifie chaque niveau CECR ?",
            "subtitle": "Le Cadre Européen Commun de Référence (CECR) est la norme internationale qui divise la maîtrise d’une langue en 6 niveaux progressifs : de A1 (Découverte) à C2 (Maîtrise).",
            "levels": {
                "a1": {
                    "tag": "A1 – UTILISATEUR DÉBUTANT",
                    "name": "Introductif / Découverte",
                    "tagline": "Premier contact avec la langue",
                    "items": [
                        "Vous présenter et saluer",
                        "Phrases quotidiennes très simples",
                        "Vocabulaire de base (chiffres, famille, routine)",
                        "Questions et réponses élémentaires"
                    ]
                },
                "a2": {
                    "tag": "A2 – UTILISATEUR ÉLÉMENTAIRE",
                    "name": "Intermédiaire / Usuel",
                    "tagline": "Communication dans les situations courantes",
                    "items": [
                        "Conversations simples pour les achats et les voyages",
                        "Parler de votre passé et de vos projets",
                        "Décrire votre environnement, votre famille et votre travail",
                        "Comprendre des messages courts et clairs"
                    ]
                },
                "b1": {
                    "tag": "B1 – UTILISATEUR INDÉPENDANT",
                    "name": "Seuil",
                    "tagline": "Aisance quotidienne en toute confiance",
                    "items": [
                        "Exprimer vos opinions, vos goûts et vos projets",
                        "Faire face aux voyages et aux imprévus",
                        "Rédiger des textes simples et cohérents",
                        "Comprendre les points essentiels d’une discussion"
                    ]
                },
                "b2": {
                    "tag": "B2 – UTILISATEUR FLUIDE",
                    "name": "Avancé / Indépendant",
                    "tagline": "Communication efficace au travail et à l’université",
                    "items": [
                        "Participer à des débats et entretiens d’embauche",
                        "Comprendre des textes complexes et techniques",
                        "Parler avec naturel et spontanéité",
                        "Rédiger des rapports et arguments détaillés"
                    ]
                },
                "c1": {
                    "tag": "C1 – UTILISATEUR OPÉRATIONNEL",
                    "name": "Autonome",
                    "tagline": "Niveau professionnel, académique et exécutif",
                    "items": [
                        "Communiquer avec précision et fluidité naturelle",
                        "Comprendre des textes longs, implicites et exigeants",
                        "Présentations, négociations et rédaction formelle",
                        "Niveau requis par les universités et multinationales"
                    ]
                },
                "c2": {
                    "tag": "C2 – UTILISATEUR NATIF",
                    "name": "Maîtrise",
                    "tagline": "Niveau de référence · Non enseigné en cours",
                    "items": [
                        "Compréhension totale des nuances culturelles et historiques",
                        "Précision stylistique et littéraire comparable à un natif",
                        "S’acquiert par une immersion prolongée et des années de pratique"
                    ]
                }
            },
            "whyNoC2Title": "Pourquoi n’enseignons-nous pas le niveau C2 ?",
            "whyNoC2Text": "Parce que le C2 ne s’apprend pas en salle de classe : il représente une maîtrise native qui se construit en vivant la langue pendant des années. Notre objectif réel et honnête est de vous mener jusqu’au <strong>C1 (Niveau Autonome)</strong>, le niveau le plus élevé exigé par les universités, les certifications internationales et les entreprises mondiales."
        }
    }
};
})();
