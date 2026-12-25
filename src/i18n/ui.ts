// Locales and interface strings. Content (services, solutions...) lives in src/data/profile{,.en}.ts.
import * as es from '../data/profile';
import * as en from '../data/profile.en';

export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const getLang = (locale: string | undefined): Lang => (locale === 'en' ? 'en' : defaultLang);
export const content = { es, en };
export const whatsappHref = (lang: Lang) =>
  `https://wa.me/${content[lang].profile.links.whatsapp}?text=${encodeURIComponent(ui[lang].whatsappText)}`;
export const homePath = (lang: Lang) => (lang === defaultLang ? '/' : `/${lang}/`);

export const ui = {
  es: {
    skip: 'Saltar al contenido',
    navLabel: 'Principal',
    menu: 'Menú',
    headerCta: 'Hablemos',
    viewDetail: 'Ver detalle',
    needSomething: '¿Necesitas algo así?',
    nav: { casos: 'Casos', servicios: 'Servicios', experiencia: 'Experiencia', empezamos: 'Cómo empezamos', contacto: 'Contacto' },
    results: 'Resultados',
    before: 'Antes',
    after: 'Después',
    offerHeads: { mode: 'Modalidad', who: 'Para quién', get: 'Qué obtienes' },
    switchTo: 'Ver en español',
    status: 'Disponible para proyectos, refuerzo de equipo o un rol de arquitectura backend',
    ctaPrimary: 'Hablemos',
    ctaSecondary: 'Ver casos',
    techs: 'Tecnologías',
    close: 'Cerrar',
    offerTitle: 'Qué puedo hacer',
    aiTitle: 'Inteligencia artificial',
    aiIntro: 'Desde un método para desarrollar con agentes de IA hasta la IA dentro de una aplicación.',
    solutionsIntro: 'Sistemas que diseñé y construí.',
    appShots: (n: string) => `Capturas: ${n}`,
    diagram: (n: string) => `Diagrama: ${n}`,
    diagramScroll: (n: string) => `Diagrama: ${n}, desplazable`,
    mobileApps: 'Apps móviles',
    connectsTo: 'Se conecta con',
    detailDiagram: (part?: number) => (part ? `Diagrama detallado, parte ${part}.` : 'Diagrama detallado.'),
    stack: 'Stack',
    mailSubjects: { project: 'Consulta de proyecto', team: 'Refuerzo de equipo', general: 'Contacto desde el portafolio' },
    projects: 'Open source',
    current: 'Actual',
    startSteps: [
      { title: 'Me escribes', detail: 'Por WhatsApp o correo, y me cuentas el problema.' },
      { title: 'Hablamos 30 minutos', detail: 'Sin costo, para entender el alcance.' },
      { title: 'Recibes una propuesta', detail: 'Por escrito: qué se hace, en cuánto tiempo y cuánto cuesta.' },
    ],
    downloadCv: (kb: number) => `Descargar CV (PDF, ${kb} KB)`,
    downloadCvShort: 'Descargar CV (PDF)',
    contactLead: '¿Un proyecto, una colaboración o una oportunidad? Escríbeme.',
    contactCta: 'Escribir un correo',
    form: {
      name: 'Nombre', email: 'Correo', message: 'Mensaje', send: 'Enviar mensaje', required: 'Todos los campos son obligatorios.',
      sending: 'Enviando…', success: 'Mensaje enviado. Te responderé pronto.', error: 'No se pudo enviar el mensaje.', errorMail: 'Escríbeme por correo',
      privacy: 'Tu mensaje llega a mi correo (vía Web3Forms).',
    },
    whatsappLabel: 'Escribir por WhatsApp',
    viewCode: 'Ver código',
    newTab: '(se abre en una pestaña nueva)',
    whatsappText: 'Hola Robinson, vi tu portafolio y quiero conversar sobre…',
    knowsAbout: ['Facturación electrónica (SRI, Ecuador)', 'Firma electrónica', 'Arquitectura de software', 'Kotlin Multiplatform', 'Spring Boot', 'Agentes de IA'],
    ogLocale: 'es_EC',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main',
    menu: 'Menu',
    headerCta: "Let's talk",
    viewDetail: 'View details',
    needSomething: 'Need something like this?',
    nav: { casos: 'Cases', servicios: 'Services', experiencia: 'Experience', empezamos: 'How we start', contacto: 'Contact' },
    results: 'Results',
    before: 'Before',
    after: 'After',
    offerHeads: { mode: 'Format', who: 'Who it is for', get: 'What you get' },
    switchTo: 'View in English',
    status: 'Available for projects, team reinforcement or a backend architecture role',
    ctaPrimary: "Let's talk",
    ctaSecondary: 'See cases',
    techs: 'Technologies',
    close: 'Close',
    offerTitle: 'What I can do',
    aiTitle: 'Artificial intelligence',
    aiIntro: 'From a method for building with AI agents to AI inside an application.',
    solutionsIntro: 'Systems I designed and built.',
    appShots: (n: string) => `${n} screenshots`,
    diagram: (n: string) => `Diagram: ${n}`,
    diagramScroll: (n: string) => `Diagram: ${n}, scrollable`,
    mobileApps: 'Mobile apps',
    connectsTo: 'Connects to',
    detailDiagram: (part?: number) => (part ? `Detailed diagram, part ${part}.` : 'Detailed diagram.'),
    stack: 'Stack',
    mailSubjects: { project: 'Project inquiry', team: 'Team reinforcement', general: 'Contact from portfolio' },
    projects: 'Open source',
    current: 'Current',
    startSteps: [
      { title: 'You write to me', detail: 'On WhatsApp or by email, and tell me the problem.' },
      { title: 'We talk for 30 minutes', detail: 'Free of charge, to understand the scope.' },
      { title: 'You get a proposal', detail: 'In writing: what gets done, how long it takes and what it costs.' },
    ],
    downloadCv: (kb: number) => `Download CV (PDF, ${kb} KB, in Spanish)`,
    downloadCvShort: 'Download CV (PDF, in Spanish)',
    contactLead: 'A project, a collaboration or an opportunity? Write to me.',
    contactCta: 'Send an email',
    form: {
      name: 'Name', email: 'Email', message: 'Message', send: 'Send message', required: 'All fields are required.',
      sending: 'Sending…', success: 'Message sent. I will reply soon.', error: 'The message could not be sent.', errorMail: 'Write to me by email',
      privacy: 'Your message reaches my email (via Web3Forms).',
    },
    whatsappLabel: 'Write on WhatsApp',
    viewCode: 'View code',
    newTab: '(opens in a new tab)',
    whatsappText: 'Hi Robinson, I saw your portfolio and would like to talk about…',
    knowsAbout: ['Electronic invoicing (SRI, Ecuador)', 'Electronic signatures', 'Software architecture', 'Kotlin Multiplatform', 'Spring Boot', 'AI agents'],
    ogLocale: 'en_US',
  },
} as const;

// Numbered sections (nav + headers): same ids as the <section>s, n = position without gaps.
const sectionIds = ['casos', 'servicios', 'experiencia', 'empezamos', 'contacto'] as const;
export type SectionId = (typeof sectionIds)[number];
export const sections = (lang: Lang) =>
  sectionIds
    .filter((id) => id !== 'experiencia' || content[lang].experience.length > 0)
    .map((id, i) => ({ n: i + 1, id, label: ui[lang].nav[id] }));
