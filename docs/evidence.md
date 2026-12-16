# Evidencia de cada afirmación del portafolio

Regla: todo texto de `src/data/profile.ts` debe tener aquí su fuente. Sin fuente, no se publica. Rutas relativas a `/mnt/datos/proyectos/`.

| Afirmación | Fuente | Estado |
|---|---|---|
| Nombre, rol base, correo, LinkedIn, stack declarado | README de github.com/RKOrtega94/RKOrtega94 | autodeclarado (badges); sin evidencia en repos para Kafka, Kubernetes, Jenkins, TeamCity, AWS, MongoDB, MySQL, PHP |
| Monolito modular, 21 módulos, esquema por módulo | `monolith/README.md`, `monolith/modules/` | verificado |
| Motor tributario, licencias, multiempresa | `monolith/modules/{taxengine,licensing,organization}` | verificado (existencia de módulos) |
| Facturación SRI | `monolith/docs/DEPLOYMENT.md:226` | firma contra ambiente de **pruebas** del SRI hasta certificar: no afirmar producción |
| App Flutter billing | `billing/lib/features/` (customers, products, documents...) | verificado |
| Factuware: KMP, firma XAdES-BES, envío al SRI, sin servidor, Android/escritorio, iOS en preparación | `kmp_omnicore/RESUMEN-APP.md`, `kmp_omnicore/settings.gradle.kts` (`rootProject.name = "Factuware"`) | verificado (descripción del propio repo) |
| kmp-signer: PKCS#12, X.509, CMS, RFC 3161, sin dependencias | `kmp-signer/README.md` | verificado |
| Firmaware Android/escritorio, iOS en preparación | `firmaware-kt/README.md` | iOS requiere macOS (no compilado aquí) |
| Validación de firmas web y móvil | `omniweb/src/app/features/signer/presentation/pages/public-validate`, `signer/lib/features/signature_verification` | verificado |
| Salonware: agenda, clientes, caja, roles, planes | `salonware/README.md`, recorrido real (`salonware-manual/`) | verificado |
| Agente contable: RAG, fuentes, NO VERIFICADO | `andesware-contable-agentic/README.md` | verificado |
| Cálculos por código, modelos locales o nube | `andesware-contable-llm/README.md` | verificado |
| gRPC + librerías publicadas | `lib-commons-grpc/README.md`, `lib-commons-http/README.md` | verificado |
| Blue/green, rollback, e2e | `deploy/README.md` | verificado (entorno local) |
| CI/CD reutilizable | `devops-templates/README.md` | verificado |
| Proyectos open source | API pública de GitHub, RKOrtega94 | verificado |
| Servicio: migración de servicios | `monolith/README.md` (servicios Spring Boot consolidados, separables), `invoicing-local-stack/README.md` (repos extraídos del monorepo `invoicing-ms`) | verificado |
| Servicio: desarrollo web | `omniweb` (Angular), `salonware` (React/Inertia), este repo (Astro), e2e en `deploy/e2e` | verificado |
| Servicio: desarrollo móvil | `signer`, `billing` (Flutter); `kmp_omnicore` = Factuware (KMP/Compose); `firmaware-kt` (KMP/Compose: `androidApp`, 31 archivos `androidMain`, `iosApp/iOSApp.swift`); `kmp-signer` (artefactos Android e iOS arm64) | verificado; Swift solo como punto de entrada iOS |
| Servicio: arquitectura | `omniweb/CLAUDE.md` (Clean/DDD), `monolith`, `lib-commons-grpc`, `deploy/README.md` | verificado |
| Servicio: análisis de sistemas | `docs/features/` + `docs/SDD.md` en monolith, omniweb, andesware-contable-agentic | verificado |
| Servicio: agentes de IA | `andesware-contable-agentic`, `spring-sdd-kit` | verificado |
| Banners y capturas de Salonware (`src/assets/apps/salonware/`) | capturas reales con Playwright de `https://e2e-salon.salonware.localhost` (datos de demostración), generador `banners.cjs` | verificado |
| Stack de Salonware (íconos Simple Icons 16.41.0, `src/assets/icons/`) | `salonware/Cargo.toml` (laravel-rust con postgres y redis), `salonware/package.json` (React, Inertia, TypeScript, Tailwind, Vite), realm Keycloak `salon` | verificado |
| IA: marcos de trabajo (kits SDD multiagente, roles, dos compuertas, variantes Java/Rust/Python) | `spring-sdd-kit/README.md`, `rust-sdd-kit`, `py-sdd-starter-kit` | verificado |
| IA: agente contable (RAG, NO VERIFICADO, cálculos por código, Ollama/Claude) | `andesware-contable-agentic/pyproject.toml`, `README.md` | verificado |
| IA: asistente en la app (permisos del usuario, nunca borra, confirmación, auditoría con hash, PII enmascarada, Spring AI, SSE) | `monolith/docs/AGENT.md` §1-2, `monolith/gradle/libs.versions.toml` (spring-ai 2.0.2) | verificado; emisión solo en ambiente de **pruebas** del SRI |
| IA: servidor MCP Streamable HTTP con JWT Keycloak | `andesware-contable-agentic` rama `dev`: `src/agent/infrastructure/inbound/mcp/{app,auth}.py` | verificado en rama `dev` (no en `main`) |
| IA: cliente MCP (allowlist, token de servicio, tolerancia a fallos) | `monolith/docs/AGENT.md` §2.6, `modules/agent/infrastructure/.../mcp/`, mcp-java-sdk 2.2.0 | verificado; apagado por defecto |
| Proyecto: este portafolio (Astro 7, es/en, detección de idioma, sitemap por idioma, evidencia por afirmación, despliegue a GitHub Pages) | este repo (`rkortega_dev`): `package.json` (`astro ^7.5.1`), `astro.config.mjs` (i18n es/en, `@astrojs/sitemap`), `src/layouts/Base.astro` (script de idioma del navegador), `docs/evidence.md` + `CLAUDE.md` (regla sin fuente no se publica), `.github/workflows/deploy.yml` (push a `main`) | verificado |
| Hero: más de 5 años, sistemas distribuidos Java/Spring Boot, microservicios, Kafka, DDD, CQRS, DevOps, IA con SDD | LinkedIn «Acerca de» (captura enviada por el usuario, 2026-12-14) | autodeclarado |
| Disponibilidad: arquitectura backend, liderazgo técnico o DevOps, remoto o Quito | LinkedIn «Acerca de», sección «Busco» (misma captura) | autodeclarado |
| Experiencia laboral, educación, años | n/a | **falta**: LinkedIn no accesible |
