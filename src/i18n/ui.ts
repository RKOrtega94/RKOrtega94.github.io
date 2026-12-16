// Locales and interface strings. Content (services, solutions...) lives in src/data/profile{,.en}.ts.
import * as es from '../data/profile';
import * as en from '../data/profile.en';

export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const getLang = (locale: string | undefined): Lang => (locale === 'en' ? 'en' : defaultLang);
export const content = { es, en };
export const homePath = (lang: Lang) => (lang === defaultLang ? '/' : `/${lang}/`);

export const ui = {
  es: {
    skip: 'Saltar al contenido',
    navLabel: 'Principal',
    menu: 'Menú',
    nav: { trabajar: 'Formas de trabajar', trabajo: 'Trabajo', stack: 'Stack', contacto: 'Contacto' },
    switchTo: 'Ver en español',
    status: 'Disponible para proyectos, refuerzo de equipo o un rol de arquitectura backend',
    ctaPrimary: 'Hablemos',
    ctaSecondary: 'Ver trabajo',
    moons: 'Tecnologías principales',
    moonBot: 'Agentes de IA',
    techs: 'Tecnologías',
    close: 'Cerrar',
    offerTitle: 'Qué puedo hacer',
    aiTitle: 'Inteligencia artificial',
    aiIntro: 'Desde un método para desarrollar con agentes de IA hasta la IA dentro de una aplicación.',
    solutions: 'Trabajo',
    solutionsIntro: 'Sistemas que diseñé y construí.',
    appShots: (n: string) => `Capturas de ${n}`,
    diagram: (n: string) => `Diagrama: ${n}`,
    diagramScroll: (n: string) => `Diagrama: ${n}, desplazable`,
    stack: 'Stack',
    engageTitle: 'Formas de trabajar conmigo',
    mailSubjects: { project: 'Consulta de proyecto', team: 'Refuerzo de equipo', general: 'Contacto desde el portafolio' },
    projects: 'Open source',
    experience: 'Experiencia',
    contact: 'Contacto',
    contactLead: '¿Un proyecto, una colaboración o una oportunidad? Escríbeme.',
    contactCta: 'Escribir un correo',
    knowsAbout: ['Facturación electrónica (SRI, Ecuador)', 'Firma electrónica', 'Arquitectura de software', 'Kotlin Multiplatform', 'Spring Boot', 'Agentes de IA'],
    ogLocale: 'es_EC',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main',
    menu: 'Menu',
    nav: { trabajar: 'Ways to work', trabajo: 'Work', stack: 'Stack', contacto: 'Contact' },
    switchTo: 'View in English',
    status: 'Available for projects, team reinforcement or a backend architecture role',
    ctaPrimary: "Let's talk",
    ctaSecondary: 'See my work',
    moons: 'Core technologies',
    moonBot: 'AI agents',
    techs: 'Technologies',
    close: 'Close',
    offerTitle: 'What I can do',
    aiTitle: 'Artificial intelligence',
    aiIntro: 'From a method for building with AI agents to AI inside an application.',
    solutions: 'Work',
    solutionsIntro: 'Systems I designed and built.',
    appShots: (n: string) => `${n} screenshots`,
    diagram: (n: string) => `Diagram: ${n}`,
    diagramScroll: (n: string) => `Diagram: ${n}, scrollable`,
    stack: 'Stack',
    engageTitle: 'Ways to work with me',
    mailSubjects: { project: 'Project inquiry', team: 'Team reinforcement', general: 'Contact from portfolio' },
    projects: 'Open source',
    experience: 'Experience',
    contact: 'Contact',
    contactLead: 'A project, a collaboration or an opportunity? Write to me.',
    contactCta: 'Send an email',
    knowsAbout: ['Electronic invoicing (SRI, Ecuador)', 'Electronic signatures', 'Software architecture', 'Kotlin Multiplatform', 'Spring Boot', 'AI agents'],
    ogLocale: 'en_US',
  },
} as const;
