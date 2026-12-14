# Evidencia de cada afirmación del portafolio

Regla: todo texto de `src/data/profile.ts` debe tener aquí su fuente. Sin fuente, no se publica. Rutas relativas a `/mnt/datos/proyectos/`.

| Afirmación | Fuente | Estado |
|---|---|---|
| Nombre, rol base, correo, LinkedIn, stack declarado | README de github.com/RKOrtega94/RKOrtega94 | autodeclarado (badges); sin evidencia en repos para Kafka, Kubernetes, Jenkins, TeamCity, AWS, MongoDB, MySQL, PHP |
| Monolito modular, 21 módulos, esquema por módulo | `monolith/README.md`, `monolith/modules/` | verificado |
| Motor tributario, licencias, multiempresa | `monolith/modules/{taxengine,licensing,organization}` | verificado (existencia de módulos) |
| Facturación SRI | `monolith/docs/DEPLOYMENT.md:226` | firma contra ambiente de **pruebas** del SRI hasta certificar: no afirmar producción |
| App Flutter billing | `billing/lib/features/` (customers, products, documents...) | verificado |
| kmp-signer: PKCS#12, X.509, CMS, RFC 3161, sin dependencias | `kmp-signer/README.md` | verificado |
| Firmaware Android/iOS/escritorio | `firmaware-kt/README.md` | targets declarados; iOS requiere macOS (no compilado aquí) |
| Validación de firmas web y móvil | `omniweb/src/app/features/signer/presentation/pages/public-validate`, `signer/lib/features/signature_verification` | verificado |
| Salonware: agenda, clientes, caja, roles, planes | `salonware/README.md`, recorrido real (`salonware-manual/`) | verificado |
| Agente contable: RAG, fuentes, NO VERIFICADO | `andesware-contable-agentic/README.md` | verificado |
| Cálculos por código, modelos locales o nube | `andesware-contable-llm/README.md` | verificado |
| gRPC + librerías publicadas | `lib-commons-grpc/README.md`, `lib-commons-http/README.md` | verificado |
| Blue/green, rollback, e2e | `deploy/README.md` | verificado (entorno local) |
| CI/CD reutilizable | `devops-templates/README.md` | verificado |
| Proyectos open source | API pública de GitHub, RKOrtega94 | verificado |
| Experiencia laboral, educación, años | n/a | **falta**: LinkedIn no accesible |
