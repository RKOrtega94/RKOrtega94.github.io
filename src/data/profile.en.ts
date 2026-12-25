// English content, kept in parallel with profile.ts (same exports and order). Every claim is sourced in docs/evidence.md.
import * as es from './profile';

export const profile = {
  ...es.profile,
  role: 'Software architect · Full Stack',
  summary:
    '5+ years turning systems that grew without a plan into ones that are easy to maintain and change. I work with Java, Spring Boot and microservices, with automated deployments. I integrate AI into your company securely and transparently.',
};

export const services = [
  { title: 'Migration', text: 'I move a system from many small services to a single one organized in modules, or the other way around, step by step and without rewriting the business rules.' },
  { title: 'Web', text: 'Websites and web apps with Angular, React and Astro, accessible and tested from start to finish.' },
  { title: 'Mobile', text: 'Native apps for Android and desktop with Kotlin Multiplatform and Compose, such as the invoicing and document signing apps (iOS in progress). Also apps for several platforms with Flutter.' },
  { title: 'Architecture', text: 'How to organize a system so it can grow without turning into a problem: clear modules (Clean, DDD), services that talk through contracts (gRPC), security in one place and blue/green deployment (two copies, one live and one standby).' },
  { title: 'Analysis', text: 'First write down what to build and how, then the code: requirements, spec and plan, with each requirement linked to its test (Spec-Driven Development).' },
  { title: 'AI agents', text: 'AI agents that answer with their sources (RAG: they look things up in a knowledge base before answering) and teams of agents that help build software.' },
];

export const aiStatus = 'Connection to other tools (MCP): in development.';

export const ai = [
  {
    title: 'A method for building software with AI',
    text: 'Kits for Claude Code where several AI agents work in steps: spec (SPEC), plan (PLAN), tasks (TASKS), code and validation, each with its own role.',
    points: [
      'Five roles: orchestrator (coordinates), implementer (writes), explorer (read-only), reviewer (reviews, never edits) and QA (on demand).',
      'No code is written until a person approves the spec and plan and authorizes the implementation.',
      'Versions for Java/Spring Boot, Rust and Python.',
    ],
    stack: es.ai[0].stack,
  },
  {
    title: 'Accounting agent',
    text: 'Agents that answer with sources and say "I don\'t know" when they have no backing, for topics where a mistake costs money.',
    points: [
      'Accounting agent for Ecuador: it searches a verified knowledge base (RAG) and answers "NOT VERIFIED" when it finds no backing.',
      'Tax calculations are done by code, not by the AI model; works with local or cloud AI models.',
    ],
    stack: es.ai[1].stack,
  },
  {
    title: 'AI inside an application',
    text: 'An assistant inside the invoicing app: it understands plain-language instructions, looks up data and drafts documents (built with Spring AI).',
    points: [
      'It can only do what the person asking is allowed to do, it never deletes, and every change waits for confirmation.',
      'The audit log keeps only a fingerprint (hash) of what the user typed, not the text, and personal data is masked before it reaches the model.',
    ],
    stack: es.ai[2].stack,
  },
  {
    title: 'Connecting agents to data and tools (MCP)',
    text: 'MCP (Model Context Protocol) is a standard that lets an agent use your own knowledge and tools in a controlled way.',
    points: [
      'MCP server, in development, that offers the accounting knowledge base and calculators to agents, protected with an access token (Keycloak JWT).',
      'MCP client inside the main system: it only uses tools from an allowed list, identifies itself with a service token and, if the MCP server goes down, the agent keeps working.',
    ],
    stack: es.ai[3].stack,
  },
];

const solutionText: Record<string, Pick<es.Solution, 'title' | 'status' | 'problem' | 'summary' | 'built' | 'diagramAlt' | 'detailAlt' | 'cardNote' | 'note' | 'metric'>> = {
  facturacion: {
    status: 'In development. The invoicing app in daily use; the Monolith issues in the SRI test environment.',
    title: 'Electronic invoicing and signing platform',
    problem: 'Issue electronic invoices following a tax authority\'s rules (for example, the SRI in Ecuador), sign and validate documents, and manage sales, inventory and payments.',
    summary: 'A website, a server-based system, an accounting agent and mobile apps to invoice and sign.',
    cardNote: 'The mobile apps do not connect to the Monolith.',
    note: 'The mobile apps do not connect to the Monolith.',
    diagramAlt: 'Overview. The web application calls the Monolith, which connects to the SRI (test environment) and to certificate validation. The Monolith connects to the Accounting agent over MCP. The invoicing app connects to the SRI and to certificate validation; the signing app, to certificate validation. The mobile apps do not connect to the Monolith.',
    detailAlt: [
      'With a server: the web application, built in Angular, calls the Spring Boot Monolith over REST with JWT. The web application signs in with Keycloak and the Monolith validates the token. The Monolith uses PostgreSQL with one schema per module and encrypts certificates and secrets with Vault. Inside the Monolith, Invoicing uses Signing (XAdES) and there is the Assistant. Invoicing calls the SRI over SOAP in the test environment and Signing queries certificate validation (OCSP / CRL). The web application chat reaches the Assistant and the Assistant connects to the MCP server of the Accounting agent. The Accounting agent (Python, FastAPI) does RAG with pgvector.',
      'On the device, with no server of its own: the invoicing app (Kotlin Multiplatform, signing library and SRI client) calls the SRI over SOAP and queries certificate validation (OCSP / CRL). The signing app (Kotlin Multiplatform, signing library) queries certificate validation (OCSP / CRL). The mobile apps do not connect to the Monolith.',
    ],
  },
  saas: {
    status: 'In development. Demo with test data.',
    title: 'Web app for service businesses',
    problem: 'Businesses such as salons, barbershops and spas that keep their schedule, clients and cash in notebooks or chats.',
    summary: 'Schedule, clients and cash register for salons, barbershops and spas, instead of notebooks or chats.',
    built: [
      'Salonware: schedule per professional and branch, client history, and a cash register with opening, payments and closing.',
      'Roles (owner, admin, front desk, professional), invitation by link, and Basic, Professional and Chain plans.',
    ],
  },
  arquitectura: {
    status: 'Tested locally; not yet deployed to production.',
    title: 'Architecture, modernization and DevOps',
    metric: { value: '19 modules', label: 'in one system; each can be split out as a service' },
    problem: 'Systems that grew without order: too many small services that are hard to run, or a single system so tangled nobody dares change it.',
    summary: 'Brings order to systems that grew without it: many small services or one tangled system.',
    built: [
      'Several Spring Boot services merged into one system of 19 modules; each module can be split back out as a service.',
      'Services talk through defined contracts (gRPC), with published shared libraries, a single entry point (gateway) and centralized security.',
      'Blue/green deployment (two copies, one live and one standby) with rollback, reusable CI/CD workflows and end-to-end tests.',
    ],
    diagramAlt: 'Architecture: a single entry point (gateway) leads to three Spring Boot services (A, B and C) that talk to each other over gRPC, and to centralized security. Separately, deployment: nginx in front of two copies, blue and green (systemd services), with rollback from green to blue. Not connected to the above, CI/CD with GitHub Actions builds a jar and a Docker image.',
  },
};
// keyed by part name (Spanish)
const partText: Record<string, Pick<es.Part, 'role' | 'does' | 'status' | 'connects'> & { name?: string }> = {
  'Aplicación web': { name: 'Web application', role: 'Access from the browser', status: 'In development',
    does: "The platform's front end, with public PDF signing and validation.",
    connects: 'Monolith over REST + JWT; Keycloak for sign-in. Chat with the Assistant.' },
  Monolito: { name: 'Monolith', role: 'Server-based core', status: 'Issues in the SRI test environment',
    does: 'Invoicing, signing of tax documents (XAdES) and of PDFs, and an assistant.',
    connects: 'Keycloak, PostgreSQL (one schema per module), Vault (encrypts certificates and secrets), the SRI over SOAP, certificate validation (OCSP / CRL) and timestamping. Accounting agent over MCP.' },
  'Agente contable': { name: 'Accounting agent', role: 'Accounting questions', status: 'In development',
    does: 'Answers with RAG; calculations are done by code.',
    connects: 'Offers an MCP server to the Monolith.' },
  'Aplicación de facturación': { name: 'Invoicing app', role: 'Issues tax documents on the device', status: 'In daily use; Android and desktop, iOS in progress',
    does: 'Invoices from the device, with no server of its own.',
    connects: 'SRI over SOAP and certificate validation (OCSP / CRL); own signing library and SRI client. Does not connect to the Monolith.' },
  'Aplicación de firmas': { name: 'Signing app', role: 'Signs and validates PDFs on the device', status: "In the author's own use; Android and desktop, iOS in progress",
    does: 'Signs, validates and keeps PDF documents on your own computer or phone, without uploading them to a server.',
    connects: 'Shares the signing library with the invoicing app; certificate validation (OCSP / CRL). Does not connect to the Monolith.' },
};
export const solutions: es.Solution[] = es.solutions.map((s) => ({
  ...s,
  ...solutionText[s.id],
  parts: s.parts?.map((p) => ({ ...p, ...partText[p.name] })),
}));

const appText: Record<string, { name?: string; featureAlt: string; shots: string[] }> = {
  salonware: {
    // The banner images themselves are in Spanish (real screenshots of the app).
    featureAlt: 'Salonware on desktop and mobile: schedule and home',
    shots: ['Your day, per professional', 'Your salon at a glance', 'Cash register per branch', 'Clients with history', 'Team and hours'],
  },
  web: {
    name: 'Web application',
    // The screenshots themselves are in Spanish.
    featureAlt: 'Web application in a browser window: administration panel',
    shots: ['Platform applications', 'Administration panel', 'Permissions per role', 'Electronic signature setup', 'PDF signing without signing in'],
  },
  invoicing: {
    name: 'Invoicing app',
    // The banner images themselves are in Spanish (real screenshots of the app).
    featureAlt: 'Invoicing app on a phone: home with invoiced sales',
    shots: ['Your sales at a glance', 'Invoice authorized by the SRI', 'The document as a PDF', 'Customers, products and stock'],
  },
};
export const apps = es.apps.map((a) => ({ ...a, ...appText[a.id] }));

export const stack: Record<string, string[]> = {
  Backend: es.stack.Backend,
  'Frontend and mobile': es.stack['Frontend y móvil'],
  Databases: es.stack['Bases de datos'],
  'Cloud and DevOps': es.stack['Cloud y DevOps'],
};

export const engage = [
  {
    kind: es.engage[0].kind,
    title: 'Project',
    who: 'For anyone who needs to build a new system or extend an existing one.',
    get: 'You get an MVP, a backend, an electronic invoicing system or AI inside your application.',
    cta: 'Tell me about your project',
  },
  {
    kind: es.engage[1].kind,
    title: 'Team reinforcement and tech leadership',
    who: 'For teams that need architecture experience for a period.',
    get: 'A senior architect joins your team: sets the structure, reviews decisions and supports the team.',
    cta: "Let's talk about your team",
  },
  {
    kind: es.engage[2].kind,
    title: 'Employment',
    who: 'For anyone hiring for a backend architecture or tech lead role.',
    get: 'Profile and background on LinkedIn.',
    cta: 'View LinkedIn',
  },
];

const projectText: Record<string, string> = {
  'spring-sdd-kit': 'Kit for several AI agents to build with Claude Code following a step-by-step method (Spec-Driven Development). Java/Spring Boot first.',
  'rust-sdd-kit': 'Kit for several AI agents to build with Claude Code following a step-by-step method (Spec-Driven Development). Rust first.',
  'py-sdd-starter-kit': 'Python starter template with hexagonal architecture (business logic kept apart from technology) and SDD, for AI-assisted development.',
  'authorization-service': 'Authorization service (who can access what) built on Spring Authorization Server.',
};
export const projects = es.projects.map((p) => ({ ...p, description: projectText[p.name] }));

// keyed by company (unique in the Spanish list)
const experienceText: Record<string, { company?: string; title: string; period: string; description: string; highlight?: string }> = {
  'Netby IT Consulting': { title: 'Development Specialist', period: 'Jul 2026 – present', description: 'I maintain and modernize legacy systems and build new applications with Java and Spring Boot.' },
  'Abitmedia S.A.': { title: 'Software Engineer', period: 'Apr 2024 – Jun 2026', description: 'I moved blocking processes to events with Apache Kafka: latency of critical services dropped from more than 2 minutes to 180 ms. CI/CD with Jenkins, no manual steps. I published Flutter apps on the App Store and Google Play.', highlight: 'from more than 2 minutes to 180 ms' },
  'SODIG S.A.': { title: 'Full-stack Developer', period: 'Nov 2023 – Mar 2024', description: 'Web platforms and mobile apps with Flutter. Identity validation (KYC) with biometric verification.' },
  'Prolipa': { title: 'Software Developer', period: 'Dec 2022 – Nov 2023', description: 'Web and mobile solutions; modernization of legacy systems.' },
  'Profesional independiente': { company: 'Independent', title: 'Software Consultant', period: 'Nov 2020 – present', description: 'I recovered transport systems already in production (Android, Angular, Node.js) and deployed them with Nginx and load balancing.' },
};
export const experience = es.experience.map((j) => ({ ...j, ...experienceText[j.company] }));

export const results = {
  title: 'Latency of critical services',
  before: { label: 'blocking processes', value: '+2 min' },
  after: { label: 'events', value: '180 ms' },
  cells: [
    { value: '19 modules', label: 'in one system' },
    { value: '1 codebase', label: 'Android and desktop' },
  ],
};
