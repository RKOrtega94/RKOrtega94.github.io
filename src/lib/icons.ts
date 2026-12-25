// Official marks from Simple Icons 16.41.0 (src/assets/icons). gRPC uses the CNCF gRPC symbol (grpc.svg, Apache-2.0); AWS comes from Devicon (MIT). A name without a mark returns undefined.
const slugs: Record<string, string> = {
  Java: 'openjdk', Go: 'go', Ollama: 'ollama', Claude: 'claude', 'Claude Code': 'claude', MCP: 'modelcontextprotocol', Inertia: 'inertia', nginx: 'nginx', 'Spring Cloud': 'spring', Kotlin: 'kotlin', Rust: 'rust', Python: 'python', 'Spring Boot': 'springboot', 'Spring Security': 'springsecurity',
  'Spring AI': 'spring', FastAPI: 'fastapi', Keycloak: 'keycloak', 'Node.js': 'nodedotjs', PHP: 'php', Laravel: 'laravel', 'Apache Kafka': 'apachekafka', gRPC: 'grpc', AWS: 'amazonwebservices',
  Gradle: 'gradle', TypeScript: 'typescript', JavaScript: 'javascript', Angular: 'angular', React: 'react', Astro: 'astro',
  Flutter: 'flutter', Dart: 'dart', 'Kotlin Multiplatform': 'kotlin', PostgreSQL: 'postgresql', pgvector: 'postgresql', MySQL: 'mysql',
  MongoDB: 'mongodb', Redis: 'redis', Docker: 'docker', Kubernetes: 'kubernetes', 'GitHub Actions': 'githubactions',
  Vault: 'vault', Jenkins: 'jenkins', TeamCity: 'teamcity', WhatsApp: 'whatsapp',
};
type Icon = (props: Record<string, unknown>) => unknown;
const icons = import.meta.glob<{ default: Icon }>('../assets/icons/*.svg', { eager: true });
export const icon = (name: string): Icon | undefined => (slugs[name] ? icons[`../assets/icons/${slugs[name]}.svg`]?.default : undefined);
// Brand hex: Simple Icons 16.41.0 data/simple-icons.json; gRPC = CNCF color artwork base teal; AWS = Devicon/AWS orange. Contrast >= 3:1 on --surface (#131b2e) via `adjust`: 'text' = var(--text) for black marks, number = % of the hex kept in color-mix with white.
const brand: Record<string, string> = {
  openjdk: '000000', go: '00ADD8', ollama: '000000', claude: 'D97757', modelcontextprotocol: '000000', inertia: '9553E9', nginx: '009639', spring: '6DB33F', kotlin: '7F52FF', rust: '000000', python: '3776AB', springboot: '6DB33F', springsecurity: '6DB33F',
  fastapi: '009688', keycloak: '4D4D4D', nodedotjs: '5FA04E', php: '777BB4', laravel: 'FF2D20', apachekafka: '231F20', grpc: '00B0AC', amazonwebservices: 'FF9900', gradle: '02303A', typescript: '3178C6', javascript: 'F7DF1E', angular: '0F0F11', react: '61DAFB', astro: 'BC52EE',
  flutter: '02569B', dart: '0175C2', postgresql: '4169E1', mysql: '4479A1', mongodb: '47A248', redis: 'FF4438', docker: '6172FF', kubernetes: '326CE5', githubactions: '2088FF', vault: 'FFEC6E', jenkins: 'D24939', teamcity: '000000', whatsapp: '25D366',
};
const adjust: Record<string, 'text' | number> = { openjdk: 'text', ollama: 'text', modelcontextprotocol: 'text', rust: 'text', apachekafka: 'text', angular: 'text', teamcity: 'text', whatsapp: 'text', keycloak: 85, gradle: 71, flutter: 88 };
export const color = (name: string): string => {
  const slug = slugs[name], hex = brand[slug], a = adjust[slug];
  return !hex ? 'var(--text)' : a === 'text' ? 'var(--text)' : typeof a === 'number' ? `color-mix(in srgb, #${hex} ${a}%, white)` : `#${hex}`;
};
