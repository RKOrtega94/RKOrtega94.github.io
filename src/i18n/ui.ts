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
    nav: { servicios: 'Servicios', ia: 'IA', soluciones: 'Soluciones', apps: 'Apps', stack: 'Stack', proyectos: 'Open source', contacto: 'Contacto' },
    switchTo: 'Ver en español',
    status: 'Disponible para arquitectura backend, liderazgo técnico o DevOps · remoto o Quito',
    ctaPrimary: 'Ver soluciones',
    ctaSecondary: 'Contactar',
    moons: 'Tecnologías principales',
    techs: 'Tecnologías',
    services: 'Servicios',
    aiTitle: 'Inteligencia artificial',
    aiIntro: 'Del marco de trabajo para desarrollar con agentes a la IA dentro de tus aplicaciones.',
    solutions: 'Soluciones',
    solutionsIntro: 'Lo que puedo resolver para tu negocio, con productos que ya construí.',
    apps: 'Apps',
    appStack: (n: string) => `Stack de ${n}`,
    appShots: (n: string) => `Capturas de ${n}`,
    stack: 'Stack',
    projects: 'Open source',
    experience: 'Experiencia',
    contact: 'Contacto',
    contactLead: '¿Un proyecto, una colaboración o una oportunidad? Escríbeme.',
    knowsAbout: ['Facturación electrónica SRI', 'Firma electrónica', 'Arquitectura de software', 'Kotlin Multiplatform', 'Spring Boot', 'Agentes de IA'],
    ogLocale: 'es_EC',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main',
    menu: 'Menu',
    nav: { servicios: 'Services', ia: 'AI', soluciones: 'Solutions', apps: 'Apps', stack: 'Stack', proyectos: 'Open source', contacto: 'Contact' },
    switchTo: 'View in English',
    status: 'Available for backend architecture, tech lead or DevOps roles · remote or Quito',
    ctaPrimary: 'See solutions',
    ctaSecondary: 'Get in touch',
    moons: 'Core technologies',
    techs: 'Technologies',
    services: 'Services',
    aiTitle: 'Artificial intelligence',
    aiIntro: 'From the framework for building with agents to AI inside your applications.',
    solutions: 'Solutions',
    solutionsIntro: 'What I can solve for your business, with products I have already built.',
    apps: 'Apps',
    appStack: (n: string) => `${n} stack`,
    appShots: (n: string) => `${n} screenshots`,
    stack: 'Stack',
    projects: 'Open source',
    experience: 'Experience',
    contact: 'Contact',
    contactLead: 'A project, a collaboration or an opportunity? Write to me.',
    knowsAbout: ['SRI electronic invoicing (Ecuador)', 'Electronic signatures', 'Software architecture', 'Kotlin Multiplatform', 'Spring Boot', 'AI agents'],
    ogLocale: 'en_US',
  },
} as const;
