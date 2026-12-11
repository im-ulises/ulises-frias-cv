import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

type Copy = [string,string];
type CaseStudy = {id:string;name:string;category:Copy;status:Copy;challenge:Copy;role:Copy;solution:Copy;stack:string[];flow:Copy[];evidence:Copy;lesson:Copy;related:string};
export const caseStudies: CaseStudy[] = [
  {
    "id": "bosur",
    "name": "BOSUR Operations",
    "category": [
      "Enterprise deployment",
      "Implementación empresarial"
    ],
    "status": [
      "Accepted in staging · implementation ongoing",
      "Aceptado en staging · implementación en curso"
    ],
    "challenge": [
      "Industrial operations need standardized, auditable workflows instead of isolated digital forms.",
      "Las operaciones industriales requieren flujos estandarizados y auditables, no formularios digitales aislados."
    ],
    "role": [
      "Customer discovery, commercial scoping, workflow mapping, product definition and AI-assisted implementation coordination.",
      "Discovery con cliente, alcance comercial, mapeo de procesos, definición de producto y coordinación de implementación asistida por IA."
    ],
    "solution": [
      "Versioned process templates generate daily tasks; workers capture evidence and deterministic signals surface operational exceptions.",
      "Plantillas versionadas generan tareas diarias; los operadores registran evidencia y señales deterministas identifican excepciones."
    ],
    "stack": [
      "Next.js / React",
      "Python / FastAPI",
      "Alembic",
      "HTTPS staging"
    ],
    "flow": [
      [
        "Tablet UI",
        "Interfaz tablet"
      ],
      [
        "Process API",
        "API de procesos"
      ],
      [
        "Versioned workflows",
        "Flujos versionados"
      ],
      [
        "Evidence & alerts",
        "Evidencia y alertas"
      ]
    ],
    "evidence": [
      "M1 and M2 have documented functional acceptance in staging. Physical tablet validation, field pilot and production acceptance remain separate gates. The AI layer is planned, not a deployed feature.",
      "M1 y M2 tienen aceptación funcional documentada en staging. La validación física, piloto y aceptación de producción son etapas distintas. La capa de IA está planeada, no desplegada."
    ],
    "lesson": [
      "Use an engine rather than duplicating forms; keep acceptance criteria explicit and separate software verification from regulatory compliance.",
      "Utilizar un motor en vez de duplicar formatos; distinguir criterios de aceptación técnica de cumplimiento normativo."
    ],
    "related": "/work/project/bosur"
  },
  {
    "id": "crobi-marketing",
    "name": "Crobi Marketing",
    "category": [
      "Applied AI product",
      "Producto de IA aplicada"
    ],
    "status": [
      "Private pilot · iterative development",
      "Piloto privado · desarrollo iterativo"
    ],
    "challenge": [
      "Small businesses need marketing recommendations grounded in their own identity, context and goals.",
      "Las pymes requieren recomendaciones de marketing fundamentadas en su identidad, contexto y objetivos."
    ],
    "role": [
      "Product strategy, pilot discovery, onboarding design and AI-assisted engineering coordination.",
      "Estrategia de producto, discovery de piloto, diseño de onboarding y coordinación de ingeniería asistida por IA."
    ],
    "solution": [
      "Brand identity, persistent memory and hybrid retrieval provide context for a marketing assistant before research and strategy are generated.",
      "Identidad de marca, memoria persistente y recuperación híbrida contextualizan al asistente antes de generar investigación y estrategia."
    ],
    "stack": [
      "AI agents",
      "Hybrid retrieval",
      "Brand memory",
      "API integrations"
    ],
    "flow": [
      [
        "Brand onboarding",
        "Onboarding de marca"
      ],
      [
        "Memory & retrieval",
        "Memoria y recuperación"
      ],
      [
        "Marketing assistant",
        "Asistente de marketing"
      ],
      [
        "Research & strategy",
        "Investigación y estrategia"
      ]
    ],
    "evidence": [
      "Private pilot and technical iteration; no verified paid adoption, autonomous publication or customer growth metrics are claimed.",
      "Piloto privado e iteración técnica; no se afirma adopción pagada, publicación autónoma ni métricas de crecimiento verificadas."
    ],
    "lesson": [
      "Treat brand context as a durable product capability; validate workflow usefulness before promising automation.",
      "Tratar el contexto de marca como capacidad persistente; validar utilidad antes de prometer automatización."
    ],
    "related": "/work/project/ai-marketing"
  },
  {
    "id": "crobi-chief",
    "name": "Crobi Chief & Crobi OS",
    "category": [
      "Agent governance & security",
      "Gobernanza y seguridad de agentes"
    ],
    "status": [
      "Independent R&D · prototypes",
      "I+D independiente · prototipos"
    ],
    "challenge": [
      "Agent systems need reliable authorization and traceability beyond model-generated instructions.",
      "Los sistemas agénticos necesitan autorización y trazabilidad más allá de instrucciones generadas por modelos."
    ],
    "role": [
      "System direction, architecture and workflow design, prioritization and AI-assisted prototype development.",
      "Dirección del sistema, diseño de arquitectura y flujos, priorización y desarrollo asistido por IA de prototipos."
    ],
    "solution": [
      "Separate model reasoning from permission enforcement. The control plane governs tool authority, delegated permissions, approvals, execution records and runtime adapters. Related governance prototypes explore cryptographic identity and audit chains.",
      "Separar el razonamiento del modelo de la autorización. El plano de control gobierna herramientas, delegación, aprobaciones, registros y adaptadores. Prototipos relacionados exploran identidad criptográfica y cadenas de auditoría."
    ],
    "stack": [
      "Agent runtimes",
      "MCP",
      "Policy enforcement",
      "Persistent memory"
    ],
    "flow": [
      [
        "Human objective",
        "Objetivo humano"
      ],
      [
        "Control plane",
        "Plano de control"
      ],
      [
        "Runtime adapter",
        "Adaptador de ejecución"
      ],
      [
        "Tools & evidence",
        "Herramientas y evidencia"
      ]
    ],
    "evidence": [
      "Architecture and prototypes documented in private repositories; no independent compliance certification or enterprise production scale is claimed.",
      "Arquitectura y prototipos documentados en repositorios privados; no se afirma certificación de cumplimiento ni escala empresarial en producción."
    ],
    "lesson": [
      "Tool visibility is not authorization; preserve explicit authority boundaries and durable evidence across runtimes.",
      "Ver una herramienta no implica autorización; mantener límites explícitos y evidencia persistente entre runtimes."
    ],
    "related": "/work/project/agent-control-plane"
  },
  {
    "id": "forge-link",
    "name": "Forge Link & Forge Chat",
    "category": [
      "AI infrastructure",
      "Infraestructura de IA"
    ],
    "status": [
      "Private infrastructure · autonomy roadmap open",
      "Infraestructura privada · autonomía en desarrollo"
    ],
    "challenge": [
      "Coordinate software engineering tasks and heterogeneous compute without exposing local machines directly to inbound internet connections.",
      "Coordinar tareas de ingeniería y cómputo heterogéneo sin exponer equipos locales directamente a conexiones entrantes de internet."
    ],
    "role": [
      "Architecture direction, workflow design, deployment planning and AI-assisted implementation.",
      "Dirección de arquitectura, diseño de flujos, planeación de despliegue e implementación asistida por IA."
    ],
    "solution": [
      "A controller queues jobs for authenticated workers on a VPS and local hardware. It tracks execution and results; long-running missions with checkpoints and independent review are an evolving extension.",
      "Un controlador encola trabajos para workers autenticados en VPS y hardware local. Registra ejecución y resultados; las misiones largas con checkpoints y revisión independiente siguen evolucionando."
    ],
    "stack": [
      "Python",
      "HTTP",
      "SQLite",
      "Linux / Windows",
      "CPU / GPU"
    ],
    "flow": [
      [
        "Job request",
        "Solicitud de trabajo"
      ],
      [
        "Controller & queue",
        "Controlador y cola"
      ],
      [
        "VPS / local workers",
        "Workers VPS / locales"
      ],
      [
        "Result & review",
        "Resultado y revisión"
      ]
    ],
    "evidence": [
      "Worker and job coordination are documented; the autonomous mission roadmap remains open. Full unattended delivery is not presented as completed.",
      "Coordinación de workers y trabajos documentada; el roadmap de misiones autónomas permanece abierto. No se presenta como terminada la entrega desatendida."
    ],
    "lesson": [
      "Separate compute placement from workload requirements and preserve independent review for agent-driven changes.",
      "Separar ubicación del cómputo de requisitos del trabajo y preservar revisión independiente de cambios agénticos."
    ],
    "related": "/work/project/forge"
  },
  {
    "id": "forma-university",
    "name": "Forma University",
    "category": [
      "Cloud & MCP integration",
      "Integración cloud y MCP"
    ],
    "status": [
      "Private workspace · release candidate",
      "Espacio privado · candidato de lanzamiento"
    ],
    "challenge": [
      "Keep personal learning plans, progress and tutor context synchronized across devices and accessible to an authorized AI assistant.",
      "Sincronizar planes de aprendizaje, progreso y contexto del tutor entre dispositivos y permitir acceso a un asistente autorizado."
    ],
    "role": [
      "Product design, MCP integration, cloud architecture and AI-assisted implementation.",
      "Diseño de producto, integración MCP, arquitectura cloud e implementación asistida por IA."
    ],
    "solution": [
      "React and Cloudflare Pages Functions use a D1 database as the canonical workspace. Owner-authorized MCP exposes learning operations; a Pyodide worker supports Python practice.",
      "React y Cloudflare Pages Functions utilizan D1 como espacio canónico. MCP autorizado por el propietario expone operaciones educativas; Pyodide permite practicar Python."
    ],
    "stack": [
      "React / Vite",
      "Cloudflare Pages",
      "D1",
      "MCP / OAuth",
      "Pyodide"
    ],
    "flow": [
      [
        "Web / AI assistant",
        "Web / asistente IA"
      ],
      [
        "Authorized API",
        "API autorizada"
      ],
      [
        "D1 workspace",
        "Espacio D1"
      ],
      [
        "Learning evidence",
        "Evidencia de aprendizaje"
      ]
    ],
    "evidence": [
      "A private learning workspace and MCP integration are documented. The expanded 51-tool catalog is a release contract, not a verified live tool count.",
      "Existe documentación del espacio privado y su integración MCP. El catálogo ampliado de 51 herramientas es un contrato de lanzamiento, no una cifra verificada en vivo."
    ],
    "lesson": [
      "Separate migration and recovery gates from feature delivery; keep one authoritative datastore.",
      "Separar migraciones y recuperación de la entrega de funciones; mantener una fuente de datos autoritativa."
    ],
    "related": ""
  },
  {
    "id": "cie",
    "name": "Creative Intelligence Engine",
    "category": [
      "Applied AI pipeline",
      "Pipeline de IA aplicada"
    ],
    "status": [
      "Internal prototype · pilot use case",
      "Prototipo interno · caso piloto"
    ],
    "challenge": [
      "Turn fragmented advertising research into structured inputs for creative strategy.",
      "Convertir investigación publicitaria dispersa en insumos estructurados para estrategia creativa."
    ],
    "role": [
      "Creative strategy, pipeline definition and AI-assisted prototyping.",
      "Estrategia creativa, definición del pipeline y prototipado asistido por IA."
    ],
    "solution": [
      "A research pipeline classifies hooks, examines saturation and gaps, generates angles and briefs, and persists artifacts by run ID.",
      "Un pipeline clasifica hooks, analiza saturación y oportunidades, genera enfoques y briefs y conserva artefactos por ID de ejecución."
    ],
    "stack": [
      "Python / FastAPI",
      "PostgreSQL",
      "Claude",
      "Meta Ad Library",
      "Notion"
    ],
    "flow": [
      [
        "Ad research",
        "Investigación"
      ],
      [
        "Classification",
        "Clasificación"
      ],
      [
        "Gap analysis",
        "Análisis de oportunidades"
      ],
      [
        "Brief generation",
        "Generación de briefs"
      ]
    ],
    "evidence": [
      "Pipeline documented with optional live integrations and a mock fallback; no verified campaign lift is claimed.",
      "Pipeline documentado con integraciones opcionales y fallback simulado; no se afirma incremento de rendimiento de campañas."
    ],
    "lesson": [
      "Preserve provenance and distinguish live data from fallback data.",
      "Conservar procedencia y distinguir datos reales de simulados."
    ],
    "related": ""
  },
  {
    "id": "dev-factory",
    "name": "Dev Factory",
    "category": [
      "Developer infrastructure",
      "Infraestructura de desarrollo"
    ],
    "status": [
      "Engineering prototype",
      "Prototipo de ingeniería"
    ],
    "challenge": [
      "Make agent-driven software changes inspectable from specification to verification and proposed pull request.",
      "Hacer inspeccionables los cambios de software agénticos desde especificación hasta verificación y PR propuesto."
    ],
    "role": [
      "System design, prioritization and AI-assisted development coordination.",
      "Diseño de sistema, priorización y coordinación de desarrollo asistido por IA."
    ],
    "solution": [
      "Separate an operator console and control plane from execution workers, artifacts and validation. The documented architecture includes routing, checkpoints and cost telemetry.",
      "Separar consola y plano de control de workers, artefactos y validación. La arquitectura documentada incluye routing, checkpoints y telemetría de costos."
    ],
    "stack": [
      "TypeScript / Node.js",
      "Next.js",
      "Prisma / PostgreSQL",
      "Redis"
    ],
    "flow": [
      [
        "Task spec",
        "Especificación"
      ],
      [
        "Control plane",
        "Plano de control"
      ],
      [
        "Execution workers",
        "Workers"
      ],
      [
        "Verification & PR",
        "Verificación y PR"
      ]
    ],
    "evidence": [
      "Repository documents the pipeline and module layout; production operation and end-to-end performance were not independently verified.",
      "El repositorio documenta el pipeline y sus módulos; no se verificó operación productiva ni rendimiento integral."
    ],
    "lesson": [
      "Make agent-generated changes reviewable and keep execution separate from the operator interface.",
      "Hacer revisables los cambios agénticos y separar ejecución de la interfaz."
    ],
    "related": ""
  },
  {
    "id": "autonomous-os",
    "name": "Autonomous OS",
    "category": [
      "Operations software",
      "Software de operaciones"
    ],
    "status": [
      "In development",
      "En desarrollo"
    ],
    "challenge": [
      "Business projects and tasks need durable shared context before they can support reliable automation.",
      "Los proyectos y tareas requieren contexto compartido persistente antes de automatizarse de forma fiable."
    ],
    "role": [
      "Product direction, information architecture and AI-assisted development.",
      "Dirección de producto, arquitectura de información y desarrollo asistido por IA."
    ],
    "solution": [
      "A project and task management workspace intended to provide structured context for future agent integrations.",
      "Un espacio de gestión de proyectos y tareas pensado para aportar contexto estructurado a futuras integraciones agénticas."
    ],
    "stack": [
      "Project management",
      "Workflow design",
      "Agent integration planning"
    ],
    "flow": [
      [
        "Projects",
        "Proyectos"
      ],
      [
        "Tasks",
        "Tareas"
      ],
      [
        "Operational context",
        "Contexto operativo"
      ],
      [
        "Future automation",
        "Automatización futura"
      ]
    ],
    "evidence": [
      "Public repository exists; implementation details and production readiness need further verification.",
      "Existe un repositorio público; los detalles de implementación y preparación para producción requieren verificación adicional."
    ],
    "lesson": [
      "Establish persistent project and task workflows before adding autonomous actions.",
      "Establecer flujos persistentes de proyectos y tareas antes de añadir acciones autónomas."
    ],
    "related": ""
  },
  {
    "id": "evo-film-ai",
    "name": "EVO Film AI",
    "category": [
      "Creative AI integration",
      "Integración de IA creativa"
    ],
    "status": [
      "Early prototype",
      "Prototipo inicial"
    ],
    "challenge": [
      "Generative film production needs shot-level organization, reference roles and visibility into generation costs.",
      "La producción cinematográfica generativa necesita organización por toma, roles de referencias y visibilidad de costos."
    ],
    "role": [
      "Production workflow design, product direction and AI-assisted prototyping.",
      "Diseño de flujos de producción, dirección de producto y prototipado asistido por IA."
    ],
    "solution": [
      "A production-oriented interface models projects, shots, references and generation history, with a server-side reference-to-video integration.",
      "Una interfaz de producción modela proyectos, tomas, referencias e historial de generación, con integración reference-to-video del lado servidor."
    ],
    "stack": [
      "Next.js",
      "Supabase",
      "Video generation API"
    ],
    "flow": [
      [
        "Project / shot",
        "Proyecto / toma"
      ],
      [
        "References",
        "Referencias"
      ],
      [
        "Server integration",
        "Integración servidor"
      ],
      [
        "Generation record",
        "Registro de generación"
      ]
    ],
    "evidence": [
      "Initial integration and schema documented; complete production CRUD and polling are described as next steps.",
      "Integración inicial y esquema documentados; CRUD completo y polling figuran como próximos pasos."
    ],
    "lesson": [
      "Keep provider credentials server-side and model the production workflow before automating generation.",
      "Mantener credenciales del proveedor en servidor y modelar el flujo antes de automatizar generación."
    ],
    "related": ""
  },
  {
    "id": "forge-tools",
    "name": "Forge Tools",
    "category": [
      "Computational engineering",
      "Ingeniería computacional"
    ],
    "status": [
      "Local tested prototype",
      "Prototipo local probado"
    ],
    "challenge": [
      "Agent-generated engineering artifacts require deterministic validation, not just plausible model output.",
      "Los artefactos de ingeniería generados por agentes requieren validación determinista, no sólo resultados plausibles."
    ],
    "role": [
      "Product direction, engineering workflow design and AI-assisted implementation.",
      "Dirección de producto, diseño de flujos de ingeniería e implementación asistida por IA."
    ],
    "solution": [
      "A CAD plugin validates numerical parameters, produces STEP and STL files with CadQuery, checks geometry against independent volume calculations and records SHA-256 integrity hashes.",
      "Un plugin CAD valida parámetros, produce STEP y STL con CadQuery, compara geometría con cálculos de volumen independientes y registra hashes SHA-256."
    ],
    "stack": [
      "Python",
      "CadQuery",
      "STEP / STL",
      "SHA-256"
    ],
    "flow": [
      [
        "Validated dimensions",
        "Dimensiones validadas"
      ],
      [
        "CAD generation",
        "Generación CAD"
      ],
      [
        "Independent check",
        "Comprobación independiente"
      ],
      [
        "Artifact manifest",
        "Manifiesto de artefactos"
      ]
    ],
    "evidence": [
      "Executable local prototype documented as tested; not yet integrated into the agent control plane or deployed to workers.",
      "Prototipo local ejecutable documentado como probado; aún no integrado al plano de control ni desplegado en workers."
    ],
    "lesson": [
      "Distinguish file integrity from reproducibility; reconcile incomplete runs rather than silently overwriting artifacts.",
      "Distinguir integridad de archivos de reproducibilidad; reconciliar ejecuciones incompletas en vez de sobrescribir artefactos."
    ],
    "related": ""
  }
];

export function CaseStudies({es,pathname}:{es:boolean;pathname:string}) {
  const t = (copy:Copy) => copy[es?1:0];
  const index = pathname==='/case-studies';
  const item = caseStudies.find(c=>pathname==='/case-studies/'+c.id);
  return <section className="ed-section case-studies" aria-labelledby="case-title">
    <div className="ed-breadcrumb"><Link to="/">{es?'Inicio':'Home'}</Link><span>/</span><Link to="/case-studies">{es?'Casos de estudio':'Case studies'}</Link>{item&&<><span>/</span><span>{item.name}</span></>}</div>
    {index ? <>
      <header className="ed-page-heading case-heading"><span className="ed-kicker">{es?'PORTAFOLIO TÉCNICO · IMPLEMENTACIÓN DE IA':'TECHNICAL PORTFOLIO · AI DEPLOYMENT'}</span><h1 id="case-title">{es?'Casos de estudio':'Case studies'}<span>.</span></h1><p>{es?'De necesidades empresariales a sistemas de IA, software e infraestructura. Cada caso distingue la contribución personal, arquitectura, estado de entrega y evidencia disponible.':'From business needs to AI systems, software and infrastructure. Each case separates my contribution, architecture, delivery status and available evidence.'}</p><Link className="ed-secondary" to="/resume/deployment">{es?'CV de implementación de IA':'AI deployment résumé'} <ArrowUpRight size={15}/></Link></header>
      <div className="case-catalog">{caseStudies.map((c,i)=><article className="case-card" key={c.id}>
        <div className="case-card-meta"><span className="ed-kicker">{String(i+1).padStart(2,'0')} / {t(c.category)}</span><span className="case-status">{t(c.status)}</span></div>
        <h2><Link to={'/case-studies/'+c.id}>{c.name}<ArrowUpRight size={23}/></Link></h2><p>{t(c.challenge)}</p><p className="case-card-solution">{t(c.solution)}</p>
        <div className="case-stack">{c.stack.map(s=><span key={s}>{s}</span>)}</div>
        <Link className="ed-textlink" to={'/case-studies/'+c.id}>{es?'Ver caso de estudio':'Read case study'} <ArrowUpRight size={15}/></Link>
      </article>)}</div>
      <p className="case-disclaimer">{es?'Los estados reflejan la documentación disponible en diciembre de 2026. Los repositorios privados y materiales de clientes no se publican aquí; los prototipos no equivalen a despliegues de producción.':'Status reflects available documentation as of December 2026. Private repositories and customer materials are not published here; prototypes are not equivalent to production deployments.'}</p>
    </> : item ? <>
      <header className="ed-page-heading case-heading"><span className="ed-kicker">{t(item.category)}</span><h1 id="case-title">{item.name}<span>.</span></h1><p>{t(item.challenge)}</p><span className="case-status">{t(item.status)}</span></header>
      <div className="case-detail">
        <section><h2>{es?'Mi contribución':'My contribution'}</h2><p>{t(item.role)}</p></section>
        <section><h2>{es?'La solución':'The solution'}</h2><p>{t(item.solution)}</p></section>
        <section className="case-architecture"><h2>{es?'Arquitectura conceptual':'Conceptual architecture'}</h2><p>{es?'Vista simplificada del flujo, no un diagrama de infraestructura en vivo.':'Simplified system flow, not a live infrastructure diagram.'}</p><ol className="case-flow">{item.flow.map((step,i)=><li key={step[0]}><span className="case-flow-number">{String(i+1).padStart(2,'0')}</span><strong>{t(step)}</strong>{i<item.flow.length-1&&<ArrowRight className="case-flow-arrow" size={18} aria-hidden="true"/>}</li>)}</ol><div className="case-stack">{item.stack.map(s=><span key={s}>{s}</span>)}</div></section>
        <section><h2>{es?'Despliegue y evidencia':'Deployment & evidence'}</h2><p>{t(item.evidence)}</p></section>
        <section><h2>{es?'Decisión de ingeniería':'Engineering decision'}</h2><p>{t(item.lesson)}</p></section>
      </div>
      <nav className="case-detail-links" aria-label={es?'Más casos':'More case studies'}><Link className="ed-primary" to="/case-studies">{es?'Todos los casos':'All case studies'} <ArrowUpRight size={15}/></Link>{item.related&&<Link className="ed-secondary" to={item.related}>{es?'Ver proyecto relacionado':'Related project'} <ArrowUpRight size={15}/></Link>}<Link className="ed-secondary" to="/resume/deployment">{es?'Ver CV':'View résumé'} <ArrowUpRight size={15}/></Link></nav>
      <p className="case-disclaimer">{es?'Resumen público; no incluye datos privados de clientes, credenciales ni código propietario.':'Public summary; excludes private customer data, credentials and proprietary code.'}</p>
    </> : <><h1 id="case-title">{es?'Caso no encontrado':'Case study not found'}</h1><Link className="ed-secondary" to="/case-studies">{es?'Todos los casos':'All case studies'}</Link></>}
  </section>;
}
