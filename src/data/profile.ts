// Single source of portfolio content. Sources: GitHub profile README and public repos of RKOrtega94.
// shortcut: education stays unpublished until the owner provides it.

export const profile = {
  name: 'Robinson Ortega',
  handle: 'RKOrtega',
  role: 'Arquitecto de software · Full Stack',
  summary:
    'Más de 5 años ordenando sistemas que crecieron sin plan, para que sean fáciles de mantener y de cambiar. Trabajo con Java, Spring Boot y microservicios, con despliegues automáticos. Integro IA en tu empresa de forma segura y transparente.',
  links: {
    github: 'https://github.com/RKOrtega94',
    linkedin: 'https://www.linkedin.com/in/rkortega/',
    email: 'rkortega94@gmail.com',
    whatsapp: '593983213769',
  },
};

// Services offered; each backed by a row in docs/evidence.md.
export const services = [
  { title: 'Migración', text: 'Paso un sistema de muchos servicios pequeños a uno solo ordenado por módulos, o al revés, por partes y sin reescribir las reglas del negocio.' },
  { title: 'Web', text: 'Sitios y aplicaciones web con Angular, React y Astro, accesibles y probados de punta a punta.' },
  { title: 'Móvil', text: 'Apps nativas para Android y escritorio con Kotlin Multiplatform y Compose, como las de facturación y de firma de documentos (iOS en preparación). También apps para varias plataformas con Flutter.' },
  { title: 'Arquitectura', text: 'Cómo organizar un sistema para que crezca sin volverse un problema: módulos claros (Clean, DDD), servicios que se comunican con contratos (gRPC), seguridad en un solo lugar y despliegue blue/green (dos copias, una activa y otra de relevo).' },
  { title: 'Análisis', text: 'Primero se escribe qué hay que hacer y cómo, después el código: requisitos, especificación y plan, con cada requisito enlazado a su prueba (Spec-Driven Development).' },
  { title: 'Agentes de IA', text: 'Agentes de IA que responden con sus fuentes (RAG: buscan en una base de conocimiento antes de responder) y equipos de agentes que ayudan a desarrollar software.' },
];

// MCP status of the AI card (docs/evidence.md: servidor MCP en rama dev, cliente MCP apagado por defecto).
export const aiStatus = 'Conexión con otras herramientas (MCP): en desarrollo.';

// Solutions derived from the andeswareec repositories (private): capabilities only, no code or links.
export const ai = [
  {
    title: 'Un método para desarrollar software con IA',
    text: 'Kits para Claude Code donde varios agentes de IA trabajan por pasos: especificación (SPEC), plan (PLAN), tareas (TASKS), código y validación, cada uno con su rol.',
    points: [
      'Cinco roles: orquestador (coordina), implementador (escribe), explorador (solo lee), revisor (revisa y nunca edita) y QA (cuando se pide).',
      'No se escribe código hasta que una persona aprueba la especificación y el plan, y autoriza la implementación.',
      'Versiones para Java/Spring Boot, Rust y Python.',
    ],
    stack: ['Claude Code', 'Go'],
  },
  {
    title: 'Agente contable',
    text: 'Agentes que responden con fuentes y dicen «no sé» cuando no tienen respaldo, para temas donde un error cuesta dinero.',
    points: [
      'Agente contable para Ecuador: busca en una base de conocimiento verificada (RAG) y responde «NO VERIFICADO» si no encuentra respaldo.',
      'Los cálculos tributarios los hace código, no el modelo de IA; funciona con modelos locales o en la nube.',
    ],
    stack: ['Python', 'FastAPI', 'pgvector', 'Ollama', 'Claude'],
  },
  {
    title: 'IA dentro de una aplicación',
    text: 'Un asistente dentro de la app de facturación: entiende instrucciones escritas con palabras comunes, consulta datos y prepara comprobantes (hecho con Spring AI).',
    points: [
      'Solo puede hacer lo que puede hacer la persona que le pregunta, nunca borra y cada cambio espera su confirmación.',
      'El registro de auditoría guarda solo una huella (hash) de lo que escribió el usuario, no el texto, y los datos personales se ocultan antes de llegar al modelo.',
    ],
    stack: ['Spring AI', 'Spring Boot', 'PostgreSQL'],
  },
  {
    title: 'Conectar agentes a datos y herramientas (MCP)',
    text: 'MCP (Model Context Protocol) es un estándar para que un agente use conocimiento y herramientas propias, de forma controlada.',
    points: [
      'Servidor MCP, en desarrollo, que ofrece la base de conocimiento contable y calculadoras a los agentes, protegido con un token de acceso (JWT de Keycloak).',
      'Cliente MCP dentro del sistema principal: solo usa las herramientas de una lista permitida, se identifica con un token de servicio y, si el servidor MCP cae, el agente sigue funcionando.',
    ],
    stack: ['MCP', 'Python', 'Java', 'Keycloak'],
  },
];

export interface BuiltGroup { label: string; items: string[] }
// A piece of a case made of several projects. `mobile` groups it under "mobile apps" on the card.
export interface Part { name: string; role: string; does: string; status: string; connects: string; stack: string[]; mobile?: true }
// With `parts` the card shows them instead of metric/stack; `diagramAlt` describes the overview, `detailAlt` the two halves of the detailed diagram.
export interface Solution { id: string; status: string; title: string; problem: string; summary: string; built?: string[] | BuiltGroup[]; parts?: Part[]; stack: string[]; diagramAlt?: string; detailAlt?: [string, string]; cardNote?: string; note?: string; metric?: { value: string; label: string } }

export const solutions: Solution[] = [
  {
    id: 'facturacion',
    status: 'En desarrollo. La aplicación de facturación en uso diario; el Monolito emite en el ambiente de pruebas del SRI.',
    title: 'Plataforma de facturación y firma electrónica',
    problem: 'Emitir facturas y otros comprobantes electrónicos según las reglas de la autoridad tributaria (por ejemplo, el SRI en Ecuador), firmar y validar documentos, y controlar ventas, inventario y cobros.',
    summary: 'Una web, un sistema con servidor, un agente contable y apps móviles para facturar y firmar.',
    parts: [
      { name: 'Aplicación web', role: 'Acceso desde el navegador', status: 'En desarrollo',
        does: 'La interfaz de la plataforma, con firma y validación pública de PDF.',
        connects: 'Monolito por REST + JWT; Keycloak para el inicio de sesión. Chat con el Asistente.',
        stack: ['Angular', 'Keycloak'] },
      { name: 'Monolito', role: 'Núcleo con servidor', status: 'Emite en el ambiente de pruebas del SRI',
        does: 'Facturación, firma de comprobantes (XAdES) y de PDF, y un asistente.',
        connects: 'Keycloak, PostgreSQL (un esquema por módulo), Vault (cifra certificados y secretos), el SRI por SOAP, validación de certificados (OCSP / CRL) y sello de tiempo. Agente contable por MCP.',
        stack: ['Spring Boot', 'PostgreSQL', 'Keycloak', 'Vault'] },
      { name: 'Agente contable', role: 'Consultas contables', status: 'En desarrollo',
        does: 'Responde con RAG; los cálculos los hace el código.',
        connects: 'Ofrece un servidor MCP al Monolito.',
        stack: ['Python', 'FastAPI', 'pgvector'] },
      { name: 'Aplicación de facturación', role: 'Emite comprobantes en el dispositivo', status: 'En uso diario; Android y escritorio, iOS en preparación', mobile: true,
        does: 'Factura desde el dispositivo, sin servidor propio.',
        connects: 'SRI por SOAP y validación de certificados (OCSP / CRL); biblioteca de firma y cliente del SRI propios. No se conecta al Monolito.',
        stack: ['Kotlin Multiplatform'] },
      { name: 'Aplicación de firmas', role: 'Firma y valida PDF en el dispositivo', status: 'En uso propio; Android y escritorio, iOS en preparación', mobile: true,
        does: 'Firma, valida y guarda documentos PDF en el propio equipo, sin subirlos a un servidor.',
        connects: 'Comparte la biblioteca de firma con la aplicación de facturación; validación de certificados (OCSP / CRL). No se conecta al Monolito.',
        stack: ['Kotlin Multiplatform'] },
    ],
    stack: [],
    cardNote: 'Las apps móviles no se conectan al Monolito.',
    note: 'Las apps móviles no se conectan al Monolito.',
    diagramAlt: 'Vista general. La aplicación web llama al Monolito, que se conecta con el SRI (ambiente de pruebas) y con la validación de certificados. El Monolito se conecta con el Agente contable por MCP. La aplicación de facturación se conecta con el SRI y con la validación de certificados; la de firmas, con la validación de certificados. Las apps móviles no se conectan al Monolito.',
    detailAlt: [
      'Con servidor: la aplicación web, hecha en Angular, llama al Monolito en Spring Boot por REST y JWT. La aplicación web inicia sesión en Keycloak y el Monolito valida el token. El Monolito usa PostgreSQL con un esquema por módulo y cifra certificados y secretos con Vault. Dentro del Monolito, Facturación usa Firma (XAdES) y está el Asistente. Facturación llama al SRI por SOAP en ambiente de pruebas y Firma consulta la validación de certificados (OCSP / CRL). El chat de la aplicación web llega al Asistente y el Asistente se conecta con el Servidor MCP del Agente contable. El Agente contable (Python, FastAPI) hace RAG con pgvector.',
      'En el dispositivo, sin servidor propio: la aplicación de facturación (Kotlin Multiplatform, biblioteca de firma y cliente del SRI) llama al SRI por SOAP y consulta la validación de certificados (OCSP / CRL). La aplicación de firmas (Kotlin Multiplatform, biblioteca de firma) consulta la validación de certificados (OCSP / CRL). Las apps móviles no se conectan al Monolito.',
    ],
  },
  {
    id: 'saas',
    status: 'En desarrollo. Demostración con datos de prueba.',
    title: 'Aplicación web para negocios de servicios',
    problem: 'Negocios como salones, barberías y spas que llevan agenda, clientes y caja en cuadernos o chats.',
    summary: 'Agenda, clientes y caja para salones, barberías y spas, en lugar de cuadernos o chats.',
    built: [
      'Salonware: agenda por profesional y sucursal, historial de clientes y caja con apertura, cobro y cierre.',
      'Roles (titular, administrador, recepción, profesional), invitación por enlace y planes Básico, Profesional y Cadena.',
    ],
    stack: ['Rust', 'React', 'Inertia', 'Keycloak'],
  },
  {
    id: 'arquitectura',
    status: 'Probado en local; aún sin despliegue en producción.',
    title: 'Arquitectura, modernización y DevOps',
    metric: { value: '19 módulos', label: 'en un solo sistema; cada uno se puede separar como servicio' },
    problem: 'Sistemas que crecieron sin orden: demasiados servicios pequeños difíciles de operar, o un sistema único tan enredado que nadie se atreve a cambiarlo.',
    summary: 'Ordena sistemas que crecieron sin orden: muchos servicios pequeños o un sistema único enredado.',
    built: [
      'Varios servicios Spring Boot reunidos en un solo sistema de 19 módulos; cada módulo se puede volver a separar como servicio.',
      'Los servicios se comunican con contratos definidos (gRPC), con librerías compartidas publicadas, una entrada única (gateway) y seguridad centralizada.',
      'Despliegue blue/green (dos copias, una activa y otra de relevo) con vuelta atrás (rollback), flujos de CI/CD reutilizables y pruebas de punta a punta.',
    ],
    stack: ['Spring Cloud', 'gRPC', 'Docker', 'GitHub Actions', 'nginx'],
    diagramAlt: 'Arquitectura: una entrada única (gateway) lleva a tres servicios Spring Boot (A, B y C) que se comunican entre sí por gRPC, y a una seguridad centralizada. Aparte, el despliegue: nginx delante de dos copias, blue y green (servicios systemd), con rollback de green a blue. Sin conexión con lo anterior, CI/CD con GitHub Actions genera un jar y una imagen Docker.',
  },
];
// Store-style banners in src/assets/apps/<id>/ (shot-N.png), generated from real captures of each app.
export const apps = [
  {
    id: 'salonware',
    name: 'Salonware',
    featureAlt: 'Salonware en escritorio y móvil: agenda e inicio',
    shots: ['Tu agenda del día, por profesional', 'Tu salón de un vistazo', 'Caja por sucursal', 'Clientes con historial', 'Equipo y horarios'],
  },
  {
    id: 'web',
    name: 'Aplicación web',
    featureAlt: 'Aplicación web en una ventana de navegador: panel de administración',
    shots: ['Aplicaciones de la plataforma', 'Panel de administración', 'Permisos por rol', 'Configuración de la firma electrónica', 'Firma de PDF sin iniciar sesión'],
  },
  {
    id: 'invoicing',
    name: 'Aplicación de facturación',
    featureAlt: 'Aplicación de facturación en el celular: inicio con ventas facturadas',
    shots: ['Tus ventas de un vistazo', 'Factura autorizada por el SRI', 'El comprobante en PDF', 'Clientes, productos y existencias'],
  },
];

export const stack: Record<string, string[]> = {
  Backend: ['Java', 'Kotlin', 'Rust', 'Python', 'Spring Boot', 'Spring Security', 'Spring AI', 'FastAPI', 'Keycloak', 'Node.js', 'gRPC', 'Gradle', 'PHP', 'Laravel', 'Apache Kafka'],
  'Frontend y móvil': ['TypeScript', 'JavaScript', 'Angular', 'React', 'Astro', 'Flutter', 'Dart', 'Kotlin Multiplatform'],
  'Bases de datos': ['PostgreSQL', 'pgvector', 'Redis', 'MySQL', 'MongoDB'],
  'Cloud y DevOps': ['Docker', 'GitHub Actions', 'AWS', 'Kubernetes', 'Jenkins', 'TeamCity'],
};

// Ways to work with me. `kind` picks the action in Engage.astro: project/team = mailto with subject, job = LinkedIn. Offer wording, not a track-record claim.
export const engage = [
  {
    kind: 'project' as const,
    title: 'Proyecto',
    who: 'Para quien necesita construir un sistema nuevo o ampliar uno existente.',
    get: 'Obtienes un MVP, un backend, un sistema de facturación electrónica o IA dentro de tu aplicación.',
    cta: 'Cuéntame tu proyecto',
  },
  {
    kind: 'team' as const,
    title: 'Refuerzo de equipo y liderazgo técnico',
    who: 'Para equipos que necesitan a alguien con experiencia en arquitectura durante un periodo.',
    get: 'Un arquitecto senior se suma a tu equipo: define la estructura, revisa decisiones y acompaña al equipo.',
    cta: 'Hablemos del equipo',
  },
  {
    kind: 'job' as const,
    title: 'Empleo',
    who: 'Para quien busca incorporar un rol de arquitectura backend o liderazgo técnico.',
    get: 'Perfil y trayectoria en LinkedIn.',
    cta: 'Ver LinkedIn',
  },
];

export const projects = [
  {
    name: 'spring-sdd-kit',
    description: 'Kit para que varios agentes de IA desarrollen con Claude Code siguiendo un método por pasos (Spec-Driven Development). Primero para Java/Spring Boot.',
    tags: ['Go', 'Claude Code', 'SDD'],
    url: 'https://github.com/RKOrtega94/spring-sdd-kit',
  },
  {
    name: 'rust-sdd-kit',
    description: 'Kit para que varios agentes de IA desarrollen con Claude Code siguiendo un método por pasos (Spec-Driven Development). Primero para Rust.',
    tags: ['Rust', 'Claude Code', 'SDD'],
    url: 'https://github.com/RKOrtega94/rust-sdd-kit',
  },
  {
    name: 'py-sdd-starter-kit',
    description: 'Plantilla de inicio en Python con arquitectura hexagonal (el negocio separado de la tecnología) y SDD, para desarrollar con ayuda de IA.',
    tags: ['Python', 'Hexagonal', 'SDD'],
    url: 'https://github.com/RKOrtega94/py-sdd-starter-kit',
  },
  {
    name: 'authorization-service',
    description: 'Servicio de autorización (quién puede acceder a qué) construido con Spring Authorization Server.',
    tags: ['Kotlin', 'Spring Security', 'OAuth2'],
    url: 'https://github.com/RKOrtega94/authorization-service',
  },
];

export interface Job {
  company: string;
  title: string;
  period: string;
  description: string;
  current?: boolean;
  highlight?: string;
  tags?: string[];
}
export const experience: Job[] = [
  { company: 'Netby IT Consulting', title: 'Especialista en desarrollo', period: 'jul. 2026 – actualidad', description: 'Mantengo y modernizo sistemas heredados y desarrollo aplicaciones nuevas con Java y Spring Boot.', current: true, tags: ['Java', 'Spring Boot'] },
  { company: 'Abitmedia S.A.', title: 'Software Engineer', period: 'abr. 2024 – jun. 2026', description: 'Pasé procesos bloqueantes a eventos con Apache Kafka: la latencia de servicios críticos bajó de más de 2 minutos a 180 ms. CI/CD con Jenkins, sin pasos manuales. Publiqué apps Flutter en App Store y Google Play.', highlight: 'de más de 2 minutos a 180 ms', tags: ['Apache Kafka', 'Jenkins', 'Flutter'] },
  { company: 'SODIG S.A.', title: 'Desarrollador full stack', period: 'nov. 2023 – mar. 2024', description: 'Plataformas web y apps móviles con Flutter. Validación de identidad (KYC) con verificación biométrica.', tags: ['Flutter'] },
  { company: 'Prolipa', title: 'Desarrollador de software', period: 'dic. 2022 – nov. 2023', description: 'Soluciones web y móviles; modernización de sistemas heredados.' },
  { company: 'Profesional independiente', title: 'Consultor de software', period: 'nov. 2020 – actualidad', description: 'Recuperé sistemas de transporte en producción (Android, Angular, Node.js) y los desplegué con Nginx y balanceo de carga.', current: true, tags: ['Android', 'Angular', 'Node.js', 'Nginx'] },
];

export const results = {
  title: 'Latencia de servicios críticos',
  before: { label: 'procesos bloqueantes', value: '+2 min' },
  after: { label: 'eventos', value: '180 ms' },
  cells: [
    { value: '19 módulos', label: 'en un solo sistema' },
    { value: '1 código', label: 'Android y escritorio' },
  ],
};
