// Single source of portfolio content. Sources: GitHub profile README and public repos of RKOrtega94.
// shortcut: experience/education are empty until the LinkedIn data is provided (LinkedIn blocks automated reads).

export const profile = {
  name: 'Robinson Ortega',
  handle: 'RKOrtega',
  role: 'Arquitecto de software · Full Stack',
  summary:
    'Más de 5 años llevando sistemas distribuidos con Java y Spring Boot de «funciona» a «se puede mantener»: microservicios, eventos con Kafka, DDD, CQRS y despliegues automatizados. Hoy también construyo con IA, pero con método: primero la especificación, después el código.',
  links: {
    github: 'https://github.com/RKOrtega94',
    linkedin: 'https://www.linkedin.com/in/rkortega/',
    email: 'rkortega94@gmail.com',
  },
};

// Services offered; each backed by a row in docs/evidence.md.
export const services = [
  { title: 'Migración de servicios', text: 'De microservicios a monolito modular o al revés, por módulo y sin reescribir el negocio.' },
  { title: 'Desarrollo web', text: 'Aplicaciones y sitios con Angular, React y Astro, accesibles y probadas de punta a punta.' },
  { title: 'Desarrollo móvil', text: 'Apps nativas con Kotlin Multiplatform y Compose, como Factuware y Firmaware, para Android y escritorio (iOS en preparación). También multiplataforma con Flutter.' },
  { title: 'Arquitectura de software', text: 'Monolitos modulares, Clean/DDD, contratos gRPC, seguridad centralizada y despliegue blue/green.' },
  { title: 'Análisis de sistemas', text: 'Requisitos, especificación y plan antes del código (Spec-Driven Development), con trazabilidad hasta las pruebas.' },
  { title: 'Implementación de agentes de IA', text: 'Agentes con RAG y respuestas verificables, y flujos multiagente para equipos de desarrollo.' },
];

// Solutions derived from the andeswareec repositories (private): capabilities only, no code or links.
export const ai = [
  {
    title: 'Marcos de trabajo para desarrollar con IA',
    text: 'Kits multiagente de Spec-Driven Development para Claude Code: SPEC, PLAN, TASKS, implementación y validación, con roles separados.',
    points: [
      'Orquestador, implementador, explorador de solo lectura, revisor que nunca edita y QA bajo demanda.',
      'Dos compuertas antes de escribir código: aprobar SPEC y PLAN, y autorizar la implementación.',
      'Variantes para Java/Spring Boot, Rust y Python.',
    ],
    stack: ['Claude Code', 'Go', 'SDD'],
  },
  {
    title: 'Generación de agentes',
    text: 'Agentes que responden con fuentes y dicen cuando no saben, en dominios donde un error cuesta dinero.',
    points: [
      'Agente contable para Ecuador: RAG sobre una base de conocimiento verificada, con "NO VERIFICADO" cuando no hay respaldo.',
      'Cálculos tributarios hechos por código, no por el modelo; corre con modelos locales o en la nube.',
    ],
    stack: ['Python', 'FastAPI', 'pgvector', 'Ollama', 'Claude'],
  },
  {
    title: 'Integración de IA en aplicaciones',
    text: 'Con Spring AI: un asistente dentro de la app de facturación que entiende instrucciones en lenguaje natural, consulta datos y prepara comprobantes.',
    points: [
      'Actúa solo con los permisos de quien pregunta, nunca borra y toda modificación espera confirmación.',
      'Auditoría sin el texto del usuario: solo su hash, y datos personales enmascarados ante el modelo.',
    ],
    stack: ['Spring AI', 'Spring Boot', 'SSE', 'PostgreSQL'],
  },
  {
    title: 'Servidores y clientes MCP',
    text: 'Model Context Protocol para conectar agentes con conocimiento y herramientas propias, de forma controlada.',
    points: [
      'Servidor MCP (Streamable HTTP) que expone la base de conocimiento contable y calculadoras, protegido con JWT de Keycloak.',
      'Cliente MCP en el monolito con lista de herramientas permitidas, token de servicio y tolerancia a fallos: si el MCP cae, el agente sigue.',
    ],
    stack: ['MCP', 'Python', 'Java MCP SDK', 'Keycloak'],
  },
];

export const solutions = [
  {
    id: 'facturacion',
    title: 'Facturación electrónica SRI',
    problem: 'Emitir comprobantes electrónicos válidos ante el SRI y controlar ventas, inventario y cobros en un solo sistema.',
    built: [
      'Monolito modular Spring Boot: facturación, catálogo, inventario, bodegas, pedidos, pagos y notificaciones.',
      'Motor tributario, licenciamiento por plan y multiempresa con un esquema PostgreSQL por módulo.',
      'Back-office Angular y Factuware: app Kotlin Multiplatform que firma (XAdES-BES) y envía los comprobantes al SRI desde el propio dispositivo, sin servidor.',
    ],
    stack: ['Spring Boot', 'PostgreSQL', 'Angular', 'Kotlin Multiplatform', 'Keycloak'],
  },
  {
    id: 'firma',
    title: 'Firma electrónica de documentos',
    problem: 'Firmar y validar PDF con certificados reconocidos sin enviar los documentos a terceros.',
    built: [
      'Librería Kotlin Multiplatform propia: PKCS#12, X.509, CMS/PKCS#7 y sellado de tiempo RFC 3161, sin dependencias externas.',
      'Firmaware: app Kotlin Multiplatform para Android y escritorio (iOS en preparación) con biblioteca cifrada, escaneo, tokens PKCS#11 y firma manuscrita.',
      'Validación de firmas en web y móvil.',
    ],
    stack: ['Kotlin Multiplatform', 'Compose', 'Flutter', 'PKI'],
  },
  {
    id: 'saas',
    title: 'SaaS para negocios de servicios',
    problem: 'Salones, barberías y spas que llevan agenda, clientes y caja en cuadernos o chats.',
    built: [
      'Salonware: agenda por profesional y sucursal, historial de clientes y caja con apertura, cobro y cierre.',
      'Roles (titular, administrador, recepción, profesional), invitación por enlace y planes Básico, Profesional y Cadena.',
    ],
    stack: ['Rust', 'React', 'Inertia', 'Keycloak'],
  },
  {
    id: 'ia',
    title: 'IA aplicada con respuestas verificables',
    problem: 'Usar IA en dominios donde una respuesta inventada cuesta dinero, como la contabilidad y los tributos.',
    built: [
      'Agente contable para Ecuador: RAG sobre una base de conocimiento verificada, con fuentes y "NO VERIFICADO" cuando no hay respaldo.',
      'Cálculos de facturas, retenciones y renta hechos por código, no por el modelo; funciona con modelos locales o en la nube.',
    ],
    stack: ['Python', 'FastAPI', 'pgvector', 'Claude', 'Ollama'],
  },
  {
    id: 'arquitectura',
    title: 'Arquitectura, modernización y DevOps',
    problem: 'Sistemas que crecieron sin orden: microservicios difíciles de operar o monolitos imposibles de cambiar.',
    built: [
      'Consolidación de servicios Spring Boot en un monolito modular de 21 módulos, cada uno separable de nuevo como servicio.',
      'Contratos gRPC y librerías compartidas publicadas, gateway y seguridad centralizada.',
      'Despliegue blue/green con rollback, workflows CI/CD reutilizables y pruebas e2e.',
    ],
    stack: ['Spring Cloud', 'gRPC', 'Docker', 'GitHub Actions', 'nginx'],
  },
  {
    id: 'portafolio',
    title: 'Este portafolio',
    problem: 'Mostrar el trabajo con afirmaciones comprobables, sin métricas ni estados inventados.',
    built: [
      'Sitio estático en Astro 7 en español e inglés, con detección del idioma del navegador y sitemap por idioma.',
      'Cada afirmación tiene su fuente registrada en un documento de evidencia; sin fuente, no se publica.',
      'Despliegue automático a GitHub Pages con GitHub Actions en cada push a main.',
    ],
    stack: ['Astro', 'TypeScript', 'GitHub Actions', 'GitHub Pages'],
  },
];

// Store-style banners in src/assets/apps/<id>/ (feature.png + shot-N.png), generated from real captures of each app.
// Brand names and colors from Simple Icons 16.41.0 (icons in src/assets/icons/<slug>.svg).
export const brands: Record<string, { name: string; hex: string }> = {
  rust: { name: 'Rust', hex: '#000000' },
  postgresql: { name: 'PostgreSQL', hex: '#4169E1' },
  redis: { name: 'Redis', hex: '#FF4438' },
  react: { name: 'React', hex: '#61DAFB' },
  inertia: { name: 'Inertia', hex: '#9553E9' },
  typescript: { name: 'TypeScript', hex: '#3178C6' },
  tailwindcss: { name: 'Tailwind CSS', hex: '#06B6D4' },
  vite: { name: 'Vite', hex: '#9135FF' },
  keycloak: { name: 'Keycloak', hex: '#4D4D4D' },
  kotlin: { name: 'Kotlin', hex: '#7F52FF' },
  jetpackcompose: { name: 'Compose Multiplatform', hex: '#4285F4' },
  android: { name: 'Android', hex: '#3DDC84' },
  firebase: { name: 'Firebase', hex: '#DD2C00' },
  sqlite: { name: 'SQLite', hex: '#003B57' },
  ktor: { name: 'Ktor', hex: '#087CFA' },
  flutter: { name: 'Flutter', hex: '#02569B' },
  dart: { name: 'Dart', hex: '#0175C2' },
};

export const apps = [
  {
    id: 'salonware',
    name: 'Salonware',
    platforms: 'Web, adaptada a móvil',
    tagline: 'Agenda, clientes y caja para salones de belleza, barberías y spas.',
    // Verified in salonware/Cargo.toml (laravel-rust, postgres, redis), package.json and the Keycloak realm "salon".
    stack: ['rust', 'postgresql', 'redis', 'react', 'inertia', 'typescript', 'tailwindcss', 'vite', 'keycloak'],
    shots: ['Tu agenda del día, por profesional', 'Tu salón de un vistazo', 'Caja por sucursal', 'Clientes con historial', 'Equipo y horarios'],
  },
];

export const stack: Record<string, string[]> = {
  Backend: ['Java', 'Kotlin', 'Rust', 'Python', 'Spring Boot', 'Spring Security', 'Spring AI', 'FastAPI', 'Keycloak', 'Node.js', 'PHP', 'gRPC', 'Apache Kafka', 'Gradle'],
  'Frontend y móvil': ['TypeScript', 'JavaScript', 'Angular', 'React', 'Astro', 'Flutter', 'Dart', 'Kotlin Multiplatform'],
  'Bases de datos': ['PostgreSQL', 'pgvector', 'MySQL', 'MongoDB', 'Redis'],
  'Cloud y DevOps': ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins', 'TeamCity'],
};

export const projects = [
  {
    name: 'spring-sdd-kit',
    description: 'Kit multiagente de Spec-Driven Development para Claude Code, Java/Spring Boot primero.',
    tags: ['Go', 'Claude Code', 'SDD'],
    url: 'https://github.com/RKOrtega94/spring-sdd-kit',
  },
  {
    name: 'rust-sdd-kit',
    description: 'Kit multiagente de Spec-Driven Development para Claude Code, Rust primero.',
    tags: ['Rust', 'Claude Code', 'SDD'],
    url: 'https://github.com/RKOrtega94/rust-sdd-kit',
  },
  {
    name: 'py-sdd-starter-kit',
    description: 'Starter kit de Python con arquitectura hexagonal y SDD para desarrollo asistido por IA.',
    tags: ['Python', 'Hexagonal', 'SDD'],
    url: 'https://github.com/RKOrtega94/py-sdd-starter-kit',
  },
  {
    name: 'authorization-service',
    description: 'Servicio de autorización con Spring Authorization Server.',
    tags: ['Kotlin', 'Spring Security', 'OAuth2'],
    url: 'https://github.com/RKOrtega94/authorization-service',
  },
];

export interface Job {
  company: string;
  title: string;
  period: string;
  description: string;
}
export const experience: Job[] = [];
