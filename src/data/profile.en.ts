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
  { title: 'Mobile', text: 'Native apps for Android and desktop with Kotlin Multiplatform and Compose, such as Factuware and Firmaware (iOS in progress). Also apps for several platforms with Flutter.' },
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
    title: 'Agents that cite their sources',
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

const solutionText: Record<string, Pick<es.Solution, 'title' | 'status' | 'problem' | 'summary' | 'built' | 'diagramAlt'>> = {
  facturacion: {
    status: 'In testing: issuing runs against the SRI test environment.',
    title: 'Electronic invoicing and signing',
    problem: 'Issue electronic invoices following a tax authority\'s rules (for example, the SRI in Ecuador) and manage sales, inventory and payments in one system. Also sign and validate PDFs with recognized certificates without sending the documents to third parties.',
    summary: 'Issues electronic receipts (for example, Ecuador\'s SRI), manages sales, inventory and payments, and signs PDFs with recognized certificates.',
    built: [
      'One system organized in modules (modular monolith, Spring Boot): invoicing, catalog, inventory, warehouses, orders, payments and notifications.',
      'Tax module, plan-based licensing and several companies in the same system, with each module\'s data kept separate in PostgreSQL.',
      'Angular admin panel and Factuware, an app (Kotlin Multiplatform) that signs documents with a digital certificate (XAdES-BES) and sends them to the SRI from the device itself, with no server.',
      'In-house library (Kotlin Multiplatform) that reads digital certificates, signs, and adds a timestamp proving when the signing happened, with no external dependencies. Standards: PKCS#12, X.509, CMS/PKCS#7, RFC 3161.',
      'Firmaware, an app for Android and desktop (iOS in progress): encrypted library, document scanning, signing tokens (PKCS#11) and handwritten signatures.',
      'Signature validation on web and mobile.',
      'Firmaware: Android and desktop; iOS in progress.',
    ],
    diagramAlt: 'Invoicing: the Angular panel calls the Spring Boot monolith, which stores in PostgreSQL with one schema per module. The monolith issues receipts to the SRI (in testing). Separately, the Factuware app signs with XAdES-BES and sends to the SRI from the device, with no server of its own.',
  },
  saas: {
    status: 'Demo with sample data.',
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
    problem: 'Systems that grew without order: too many small services that are hard to run, or a single system so tangled nobody dares change it.',
    summary: 'Brings order to systems that grew without it: many small services or one tangled system.',
    built: [
      'Several Spring Boot services merged into one system of 21 modules; each module can be split back out as a service.',
      'Services talk through defined contracts (gRPC), with published shared libraries, a single entry point (gateway) and centralized security.',
      'Blue/green deployment (two copies, one live and one standby) with rollback, reusable CI/CD workflows and end-to-end tests.',
    ],
    diagramAlt: 'Architecture: a single entry point (gateway) leads to three Spring Boot services (A, B and C) that talk to each other over gRPC, and to centralized security. Separately, deployment: nginx in front of two copies, blue and green (systemd services), with rollback from green to blue. Not connected to the above, CI/CD with GitHub Actions builds a jar and a Docker image.',
  },
  portafolio: {
    title: 'This portfolio',
    problem: 'Showing the work with verifiable claims, no made-up metrics or status.',
    built: [
      'Static site in Astro 7 in Spanish and English, with browser language detection and a per-language sitemap.',
      'Every claim has its source recorded in an evidence document; no source, no claim.',
      'Automatic deployment to GitHub Pages with GitHub Actions on every push to main.',
    ],
  },
};
export const solutions = es.solutions.map((s) => ({ ...s, ...solutionText[s.id] }));

const appText: Record<string, { featureAlt: string; shots: string[] }> = {
  salonware: {
    // The banner images themselves are in Spanish (real screenshots of the app).
    featureAlt: 'Salonware on desktop and mobile: schedule and home',
    shots: ['Your day, per professional', 'Your salon at a glance', 'Cash register per branch', 'Clients with history', 'Team and hours'],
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

export const experience = es.experience;
