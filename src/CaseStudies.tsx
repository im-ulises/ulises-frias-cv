import { BosurGallery } from './BosurGallery';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

type Copy = [string,string];
type CaseStudy = {id:string;name:string;category:Copy;status:Copy;challenge:Copy;role:Copy;solution:Copy;stack:string[];flow:Copy[];evidence:Copy;lesson:Copy;related:string;repo?:string};
export const caseStudies: CaseStudy[] = [
  {
    "id": "bosur",
    "name": "BOSUR Operations",
    "category": [
      "Enterprise workflow transformation",
      "Transformación de procesos empresariales"
    ],
    "status": [
      "Pilot testing · Tablet validated",
      "Pruebas piloto · Validado en tablet"
    ],
    "challenge": [
      "An industrial food-service operator relied on paper logbooks for cleaning, food reception, temperature checks and hygiene. The objective was not to copy forms into a screen, but to turn operating procedures into repeatable, traceable work.",
      "Un operador de comedores industriales utilizaba bitácoras en papel para limpieza, recepción de alimentos, temperaturas e higiene. El objetivo no era copiar formularios en una pantalla, sino convertir procedimientos operativos en trabajo repetible y trazable."
    ],
    "role": [
      "I led client discovery, commercial negotiation, workflow redesign and solution architecture. I directed AI-assisted software development, translating operational requirements into reusable data models, APIs and acceptance criteria.",
      "Lideré el diagnóstico con el cliente, negociación comercial, rediseño de procesos y arquitectura de solución. Dirigí el desarrollo de software asistido por IA, convirtiendo requisitos operativos en modelos reutilizables, APIs y criterios de aceptación."
    ],
    "solution": [
      "A tablet-first Next.js/React workspace connects to a modular Python/FastAPI backend and PostgreSQL. A shared, versioned process engine turns 33 paper logbook sources into configurable activities and fields rather than separate services. Operators follow guided captures; supervisors open work, review submissions and track exceptions. The implemented foundation includes site/role authorization, schedules, deterministic rules, immutable audit events, private image evidence, idempotent retries, and worker signatures for a selected workflow.",
      "Un espacio de trabajo tablet-first con Next.js/React se conecta a un backend modular Python/FastAPI y PostgreSQL. Un motor compartido y versionado transforma 33 fuentes de bitácoras en actividades y campos configurables, no servicios separados. Los operadores siguen capturas guiadas; supervisión abre trabajo, revisa envíos y sigue excepciones. La base implementada incluye autorización por sitio/rol, horarios, reglas deterministas, auditoría inmutable, evidencia fotográfica privada, reintentos idempotentes y firmas de trabajador en un flujo específico."
    ],
    "stack": [
      "Next.js / React",
      "Python 3.12 / FastAPI",
      "PostgreSQL / SQLAlchemy",
      "Alembic",
      "S3-compatible storage",
      "Railway",
      "GitHub Actions CI"
    ],
    "flow": [
      [
        "Paper procedures",
        "Procedimientos en papel"
      ],
      [
        "Versioned configuration",
        "Configuración versionada"
      ],
      [
        "FastAPI process engine",
        "Motor de procesos FastAPI"
      ],
      [
        "Tablet tasks & guided capture",
        "Tareas y captura guiada"
      ],
      [
        "PostgreSQL & private evidence",
        "PostgreSQL y evidencia privada"
      ],
      [
        "Supervisor review & audit",
        "Revisión y auditoría"
      ]
    ],
    "evidence": [
      "The platform has been validated on tablet and is currently in pilot testing. The documented catalogue covers 33 source logbooks, 202 configurable activities and 875 field definitions.",
      "La plataforma está validada en tablet y actualmente en pruebas piloto. El catálogo documentado abarca 33 bitácoras fuente, 202 actividades configurables y 875 definiciones de campos."
    ],
    "lesson": [
      "The next AI integration is a custom Model Context Protocol (MCP) server designed to connect BOSUR with Claude and ChatGPT. It will expose authorized operational context and tools through controlled APIs while keeping business rules, permissions and audit history in the application.",
      "La siguiente integración de IA es un servidor personalizado de Model Context Protocol (MCP) diseñado para conectar BOSUR con Claude y ChatGPT. Expondrá contexto operativo y herramientas autorizadas mediante APIs controladas, conservando las reglas de negocio, los permisos y la auditoría en la aplicación."
    ],
    "related": "/work/project/bosur"
  },
  {
    "id": "hospitality-ai",
    "name": "Hospitality & Wellness AI",
    "category": [
      "Conversational AI · Hospitality & wellness",
      "IA conversacional · Hospitalidad y bienestar"
    ],
    "status": [
      "In development",
      "En desarrollo"
    ],
    "challenge": [
      "Spas and boutique hotels rely on timely, personalized communication to turn inquiries into reservations and keep appointments organized. Repetitive calls, booking requests and confirmations can consume staff time and leave guests waiting.",
      "Los spas y hoteles boutique dependen de una comunicación oportuna y personalizada para convertir consultas en reservas y organizar citas. Las llamadas, solicitudes de reserva y confirmaciones repetitivas pueden consumir tiempo del personal y dejar esperando a los huéspedes."
    ],
    "role": [
      "Developing an AI-powered customer service and booking solution through EVO Studios, focused on defining hospitality use cases, conversational workflows and integration requirements.",
      "Desarrollo de una solución de atención y reservas con IA a través de EVO Studios, enfocada en definir casos de uso de hospitalidad, flujos conversacionales y requisitos de integración."
    ],
    "solution": [
      "A conversational AI assistant designed to handle incoming and outgoing calls, answer common guest questions, check availability, schedule appointments or reservations, send reminders and request confirmations. The intended workflow supports rescheduling, cancellations and escalation to staff when a request needs human attention.",
      "Un asistente de IA conversacional diseñado para gestionar llamadas entrantes y salientes, responder preguntas frecuentes, consultar disponibilidad, agendar citas o reservas, enviar recordatorios y solicitar confirmaciones. El flujo previsto contempla cambios de horario, cancelaciones y transferencia al personal cuando se necesita atención humana."
    ],
    "stack": [
      "Voice AI",
      "Conversational agents",
      "Booking integrations (planned)",
      "Reminders & confirmations (planned)"
    ],
    "flow": [
      [
        "Guest inquiry or call",
        "Consulta o llamada"
      ],
      [
        "Conversational AI",
        "IA conversacional"
      ],
      [
        "Availability & booking",
        "Disponibilidad y reservas"
      ],
      [
        "Reminders & confirmations",
        "Recordatorios y confirmaciones"
      ],
      [
        "Staff handoff",
        "Transferencia al personal"
      ]
    ],
    "evidence": [
      "Currently in development. The project targets spas and boutique hotels; booking, call and follow-up capabilities describe the intended scope. No live deployment or measured business outcomes are claimed.",
      "Actualmente en desarrollo. El proyecto se dirige a spas y hoteles boutique; las capacidades de reservas, llamadas y seguimiento describen el alcance previsto. No se afirma un despliegue en producción ni resultados empresariales medidos."
    ],
    "lesson": [
      "Design the assistant around the guest journey rather than isolated conversations. Booking availability and confirmations should come from authorized business systems, with clear escalation to staff and consent-based follow-up. Proposed success measures include booking completion, missed calls, confirmation rate and staff time saved.",
      "Diseñar el asistente alrededor de la experiencia del huésped, no de conversaciones aisladas. La disponibilidad y confirmación deben provenir de sistemas empresariales autorizados, con transferencia clara al personal y seguimiento con consentimiento. Las métricas propuestas incluyen reservas completadas, llamadas perdidas, tasa de confirmación y tiempo ahorrado al personal."
    ],
    "related": ""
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
    "id": "forge-link",
    "name": "Forge Link & Forge Chat",
    "category": [
      "AI infrastructure",
      "Infraestructura de IA"
    ],
    "status": [
      "Open source (sanitized public edition) · autonomy roadmap open",
      "Código abierto (edición pública saneada) · autonomía en desarrollo"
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
      "A sanitized public edition, forge-agents, is published on GitHub under the MIT licence: about 980 automated tests, continuous integration on Python 3.11 and 3.12, and written security limits. Most of the implementation was AI-assisted; the repository documents the process. Client material was removed and the original private repository remains the source of truth. The autonomous mission roadmap remains open, and full unattended delivery is not presented as completed.",
      "Edición pública saneada, forge-agents, publicada en GitHub con licencia MIT: unas 980 pruebas automatizadas, integración continua en Python 3.11 y 3.12 y límites de seguridad documentados. Gran parte de la implementación fue asistida por IA; el repositorio documenta el proceso. Se retiró todo material de clientes y el repositorio privado original sigue siendo la fuente de verdad. El roadmap de misiones autónomas permanece abierto y no se presenta como terminada la entrega desatendida."
    ],
    "lesson": [
      "Separate compute placement from workload requirements and preserve independent review for agent-driven changes.",
      "Separar ubicación del cómputo de requisitos del trabajo y preservar revisión independiente de cambios agénticos."
    ],
    "related": "/work/project/forge",
    "repo": "https://github.com/im-ulises/forge-agents"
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
  }
];

export function CaseStudies({es,pathname}:{es:boolean;pathname:string}) {
  const t = (copy:Copy) => copy[es?1:0];
  const item = caseStudies.find(c=>pathname==='/case-studies/'+c.id);
  return <section className="ed-section case-studies" aria-labelledby="case-title">
    <div className="ed-breadcrumb"><Link to="/">{es?'Inicio':'Home'}</Link><span>/</span><Link to="/#case-studies">{es?'Casos de estudio':'Case studies'}</Link>{item&&<><span>/</span><span>{item.name}</span></>}</div>
    {item ? <>
      <header className="ed-page-heading case-heading"><span className="ed-kicker">{t(item.category)}</span><h1 id="case-title">{item.name}<span>.</span></h1><p>{t(item.challenge)}</p><span className="case-status">{t(item.status)}</span></header>
      {item.id==='bosur'&&<div className="sun-bosur-metrics" aria-label={es?'Alcance técnico documentado':'Documented engineering scope'}>{[['33',es?'Bitácoras fuente':'Source logbooks'],['202',es?'Actividades configuradas':'Configured activities'],['875',es?'Definiciones de campos':'Field definitions'],['20',es?'Migraciones de esquema':'Schema migrations']].map(([n,label])=><article key={label}><strong>{n}</strong><span>{label}</span></article>)}</div>}
      {item.id==='bosur'&&<BosurGallery es={es}/>}
      <div className="case-detail">
        <section><h2>{es?'Mi contribución':'My contribution'}</h2><p>{t(item.role)}</p></section>
        <section><h2>{es?'La solución':'The solution'}</h2><p>{t(item.solution)}</p></section>
        <section className="case-architecture"><h2>{es?'Arquitectura conceptual':'Conceptual architecture'}</h2><p>{es?'Vista simplificada del flujo, no un diagrama de infraestructura en vivo.':'Simplified system flow, not a live infrastructure diagram.'}</p><ol className="case-flow">{item.flow.map((step,i)=><li key={step[0]}><span className="case-flow-number">{String(i+1).padStart(2,'0')}</span><strong>{t(step)}</strong>{i<item.flow.length-1&&<ArrowRight className="case-flow-arrow" size={18} aria-hidden="true"/>}</li>)}</ol><div className="case-stack">{item.stack.map(s=><span key={s}>{s}</span>)}</div></section>
        <section><h2>{item.id==='bosur'?(es?'Estado de implementación':'Deployment status'):(es?'Despliegue y evidencia':'Deployment & evidence')}</h2><p>{t(item.evidence)}</p></section>
        <section><h2>{item.id==='bosur'?(es?'Siguiente fase: integración de IA':'Next phase: AI integration'):(es?'Decisión de ingeniería':'Engineering decision')}</h2><p>{t(item.lesson)}</p></section>
      </div>
      <section className="sun-evidence-note"><h2>{es?'Evidencia y validación':'Evidence & validation'}</h2><p>{es?'La evidencia corresponde al alcance documentado, no a una auditoría independiente ni a resultados de negocio medidos. No se publican repositorios privados ni materiales de clientes sin autorización.':'Evidence reflects documented scope, not an independent audit or measured business outcomes. Private repositories and customer materials are not published without authorization.'}</p></section>
      <nav className="case-detail-links" aria-label={es?'Más casos':'More case studies'}><Link className="ed-primary" to="/#case-studies">{es?'Todos los casos':'All case studies'} <ArrowUpRight size={15}/></Link><Link className="ed-secondary" to="/resume/deployment">{es?'Ver CV':'View résumé'} <ArrowUpRight size={15}/></Link>{item.repo&&<a className="ed-secondary" href={item.repo} target="_blank" rel="noopener noreferrer">{es?'Ver código en GitHub':'View code on GitHub'} <ArrowUpRight size={15}/></a>}</nav>
      <p className="case-disclaimer">{es?'Resumen público; no incluye datos privados de clientes, credenciales ni código propietario.':'Public summary; excludes private customer data, credentials and proprietary code.'}</p>
    </> : <><h1 id="case-title">{es?'Caso no encontrado':'Case study not found'}</h1><Link className="ed-secondary" to="/#case-studies">{es?'Todos los casos':'All case studies'}</Link></>}
  </section>;
}
