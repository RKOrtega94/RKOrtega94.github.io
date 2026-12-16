// English content, kept in parallel with profile.ts (same exports and order). Every claim is sourced in docs/evidence.md.
import * as es from './profile';

export const profile = {
  ...es.profile,
  role: 'Software architect · Full Stack',
  summary:
    '5+ years taking distributed systems built with Java and Spring Boot from "it works" to "it can be maintained": microservices, events with Kafka, DDD, CQRS and automated deployments. Now I also build with AI, but with a method: the spec first, then the code.',
};

export const services = [
  { title: 'Service migration', text: 'From microservices to a modular monolith or the other way around, module by module, without rewriting the business.' },
  { title: 'Web development', text: 'Apps and sites with Angular, React and Astro, accessible and tested end to end.' },
  { title: 'Mobile development', text: 'Native apps with Kotlin Multiplatform and Compose, such as Factuware and Firmaware, for Android and desktop (iOS in progress). Cross-platform with Flutter too.' },
  { title: 'Software architecture', text: 'Modular monoliths, Clean/DDD, gRPC contracts, centralized security and blue/green deployment.' },
  { title: 'Systems analysis', text: 'Requirements, specification and plan before the code (Spec-Driven Development), traceable down to the tests.' },
  { title: 'AI agent implementation', text: 'Agents with RAG and verifiable answers, and multi-agent workflows for development teams.' },
];

export const ai = [
  {
    title: 'Frameworks for building with AI',
    text: 'Multi-agent Spec-Driven Development kits for Claude Code: SPEC, PLAN, TASKS, implementation and validation, with separate roles.',
    points: [
      'Orchestrator, implementer, read-only explorer, a reviewer that never edits, and QA on demand.',
      'Two gates before any code is written: approve SPEC and PLAN, then authorize the implementation.',
      'Variants for Java/Spring Boot, Rust and Python.',
    ],
    stack: es.ai[0].stack,
  },
  {
    title: 'Building agents',
    text: 'Agents that answer with sources and say when they do not know, in domains where a mistake costs money.',
    points: [
      'Accounting agent for Ecuador: RAG over a verified knowledge base, marking "NOT VERIFIED" when there is no backing.',
      'Tax calculations done by code, not by the model; runs on local or cloud models.',
    ],
    stack: es.ai[1].stack,
  },
  {
    title: 'AI inside applications',
    text: 'With Spring AI: an assistant inside the invoicing app that understands natural-language instructions, queries data and drafts documents.',
    points: [
      'Acts only with the permissions of whoever asks, never deletes, and every change waits for confirmation.',
      'Auditing without the user text: only its hash, and personal data masked before it reaches the model.',
    ],
    stack: es.ai[2].stack,
  },
  {
    title: 'MCP servers and clients',
    text: 'Model Context Protocol to connect agents to your own knowledge and tools, under control.',
    points: [
      'MCP server (Streamable HTTP) exposing the accounting knowledge base and calculators, protected with Keycloak JWT.',
      'MCP client in the monolith with an allowlist of tools, a service token and fault tolerance: if the MCP goes down, the agent keeps working.',
    ],
    stack: es.ai[3].stack,
  },
];

const solutionText: Record<string, { title: string; problem: string; built: string[] }> = {
  facturacion: {
    title: 'SRI electronic invoicing',
    problem: 'Issue electronic documents valid for Ecuador\'s tax authority (SRI) and manage sales, inventory and payments in one system.',
    built: [
      'Spring Boot modular monolith: invoicing, catalog, inventory, warehouses, orders, payments and notifications.',
      'Tax engine, plan-based licensing and multi-company with one PostgreSQL schema per module.',
      'Angular back office and Factuware: a Kotlin Multiplatform app that signs (XAdES-BES) and sends documents to the SRI from the device itself, with no server.',
    ],
  },
  firma: {
    title: 'Electronic document signing',
    problem: 'Sign and validate PDFs with recognized certificates without sending the documents to third parties.',
    built: [
      'In-house Kotlin Multiplatform library: PKCS#12, X.509, CMS/PKCS#7 and RFC 3161 timestamping, with no external dependencies.',
      'Firmaware: a Kotlin Multiplatform app for Android and desktop (iOS in progress) with an encrypted library, scanning, PKCS#11 tokens and handwritten signatures.',
      'Signature validation on web and mobile.',
    ],
  },
  saas: {
    title: 'SaaS for service businesses',
    problem: 'Salons, barbershops and spas that keep their schedule, clients and cash in notebooks or chats.',
    built: [
      'Salonware: schedule per professional and branch, client history, and a cash register with opening, payments and closing.',
      'Roles (owner, admin, front desk, professional), invitation by link, and Basic, Professional and Chain plans.',
    ],
  },
  ia: {
    title: 'Applied AI with verifiable answers',
    problem: 'Using AI in domains where a made-up answer costs money, such as accounting and taxes.',
    built: [
      'Accounting agent for Ecuador: RAG over a verified knowledge base, with sources and "NOT VERIFIED" when there is no backing.',
      'Invoice, withholding and income tax calculations done by code, not by the model; works with local or cloud models.',
    ],
  },
  arquitectura: {
    title: 'Architecture, modernization and DevOps',
    problem: 'Systems that grew without order: microservices that are hard to operate or monoliths impossible to change.',
    built: [
      'Consolidation of Spring Boot services into a 21-module modular monolith, each module separable again as a service.',
      'gRPC contracts and published shared libraries, gateway and centralized security.',
      'Blue/green deployment with rollback, reusable CI/CD workflows and e2e tests.',
    ],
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

export const brands = es.brands;

const appText: Record<string, { platforms: string; tagline: string; shots: string[] }> = {
  salonware: {
    platforms: 'Web, mobile-friendly',
    tagline: 'Schedule, clients and cash register for beauty salons, barbershops and spas.',
    // The banner images themselves are in Spanish (real screenshots of the app).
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

const projectText: Record<string, string> = {
  'spring-sdd-kit': 'Multi-agent Spec-Driven Development kit for Claude Code, Java/Spring Boot first.',
  'rust-sdd-kit': 'Multi-agent Spec-Driven Development kit for Claude Code, Rust first.',
  'py-sdd-starter-kit': 'Python starter kit with hexagonal architecture and SDD for AI-assisted development.',
  'authorization-service': 'Authorization service built on Spring Authorization Server.',
};
export const projects = es.projects.map((p) => ({ ...p, description: projectText[p.name] }));

export const experience = es.experience;
