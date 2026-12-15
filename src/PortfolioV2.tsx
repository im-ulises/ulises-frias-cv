import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowUpRight, Download, Film, Home, UserRound, LayoutGrid, Mail, FileText, MapPin, Moon, Sun } from 'lucide-react';
import { DeploymentApproach } from './DeploymentApproach';
import { ContactForm } from './ContactForm';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { experience, experienceEs, profile } from './data/profile';
import './portfolio-v2.css';
import { CaseStudies, caseStudies } from './CaseStudies';
import './case-studies.css';
import './sunroom-direction.css';

type Language = 'en' | 'es';
type Props = { language: Language; setLanguage: (language: Language) => void; resume?: ReactNode };
type Category = 'creative' | 'product' | 'ai';
type Copy = [string, string];
type Project = { id: string; name: Copy; label: Copy; tags: Category[]; year: string; summary: Copy; role: Copy; decisions: Copy; evidence: Copy; status: Copy; metric: Copy };
const projects: Project[] = [
  {id:'evo', name:['Evo Studios','Evo Studios'],label:['Co-founded business','Empresa cofundada'],tags:['creative','ai'],year:'2017–present',
    summary:['An advertising and production studio that expanded into applied AI, purpose-built enterprise systems for advertising, healthcare and entertainment clients, and AI education.','Una productora y agencia de publicidad que se expandió hacia la IA aplicada, sistemas empresariales a la medida para clientes de publicidad, salud y entretenimiento, y capacitación en IA.'],
    role:['Co-founder, creative and commercial direction, client relationships, project scoping and delivery.','Cofundador: dirección creativa y comercial, relación con clientes, alcance y entrega de proyectos.'],
    decisions:['Start with the client brief and production constraints; use AI where it improves the workflow, not as a substitute for creative judgment.','Partir del brief y las restricciones de producción; usar IA donde mejora el flujo, no como sustituto del criterio creativo.'],
    evidence:['200+ studio commercial productions since 2015. Selected AI-enabled workflows reduced from approximately one month to one day; comparable workflows previously required 5–10 people.','Más de 200 producciones comerciales del estudio desde 2015. Determinados flujos con IA pasaron de aproximadamente un mes a un día; antes requerían de 5 a 10 personas.'],
    status:['Ongoing client work','Trabajo con clientes en curso'],metric:['200+ studio productions · Up to 30× faster','200+ producciones del estudio · Hasta 30× más rápido']},
  {id:'bosur',name:['BOSUR','BOSUR'],label:['Enterprise software · AI-assisted delivery','Software empresarial · entrega asistida por IA'],tags:['product','ai'],year:'2026',
    summary:['Transforming paper-based food-service operations into guided, standardized and auditable workflows using a reusable software engine and AI-assisted development.','Transformar operaciones de comedores industriales en papel en flujos guiados, estandarizados y auditables mediante un motor reutilizable y desarrollo asistido por IA.'],
    role:['Led customer discovery, commercial negotiation, process redesign, architecture and AI-assisted implementation coordination.','Lideré el diagnóstico con el cliente, negociación comercial, rediseño de procesos, arquitectura y coordinación de implementación asistida por IA.'],
    decisions:['Use a single configurable process engine, FastAPI and PostgreSQL instead of building separate applications for each paper form; preserve historical versions, permissions and deterministic rules.','Usar un motor de procesos configurable, FastAPI y PostgreSQL en lugar de aplicaciones separadas por formato; conservar versiones históricas, permisos y reglas deterministas.'],
    evidence:['The M3 source catalogue maps 33 paper logbooks to 202 configurable activities and 875 field definitions. Validated on tablet and currently in pilot testing.','El catálogo de fuentes M3 mapea 33 bitácoras en papel a 202 actividades configurables y 875 definiciones de campos. Validado en tablet y actualmente en pruebas piloto.'],
    status:['Pilot testing · Tablet validated','Pruebas piloto · Validado en tablet'],metric:['33 source forms · 202 configured activities','33 formatos fuente · 202 actividades configuradas']},
  {id:'ai-marketing',name:['AI marketing platform','Plataforma de marketing con IA'],label:['Product · private pilot','Producto · piloto privado'],tags:['product','ai','creative'],year:'2026',
    summary:['A marketing operating workspace for small businesses. The goal is to give each brand an AI marketing director that understands its business, retains context and helps plan and coordinate its marketing work.','Un espacio de operación de marketing para pymes. El objetivo es dar a cada marca un director de marketing con IA que conozca el negocio, conserve su contexto y ayude a planear y coordinar el trabajo de marketing.'],
    role:['Product strategy, onboarding design, prioritization and AI-assisted development coordination.','Estrategia de producto, diseño de onboarding, priorización y coordinación de desarrollo asistido por IA.'],
    decisions:['Ground marketing recommendations in business and brand context; keep research, strategy and execution connected in a single product experience.','Fundamentar recomendaciones en el contexto del negocio y la marca; conectar investigación, estrategia y ejecución en una sola experiencia.'],
    evidence:['Private pilot and product iteration. No confirmed paid adoption or customer growth metrics are claimed.','Piloto privado e iteración de producto. No se afirma adopción pagada ni métricas de crecimiento de clientes.'],
    status:['Private pilot','Piloto privado'],metric:['Private pilot · product discovery','Piloto privado · discovery']},
  {id:'crobi',name:['AI agent control plane','Infraestructura de control para agentes de IA'],label:['Independent R&D · automation','I+D independiente · automatización'],tags:['ai','product'],year:'2026',
    summary:['A governed execution layer for AI agents: turns objectives into coordinated work while keeping tool authority, memory, permissions, approvals and execution evidence under explicit control. It also provides the agent runtime behind the marketing platform.','Una capa de ejecución gobernada para agentes de IA: convierte objetivos en trabajo coordinado, con control explícito de herramientas, memoria, permisos, aprobaciones y evidencia de ejecución. También proporciona el motor agéntico de la plataforma de marketing.'],
    role:['System direction, workflow design, prioritization and AI-assisted development of prototypes and integrations.','Dirección del sistema, diseño de flujos, priorización y desarrollo asistido por IA de prototipos e integraciones.'],
    decisions:['Use explicit permissions, approval boundaries and traceable execution; separate agent proposals from authorized actions.','Usar permisos explícitos, límites de aprobación y ejecución trazable; separar las propuestas de agentes de las acciones autorizadas.'],
    evidence:['Internal verification includes a selected set of nine representative execution failure scenarios and an authorized external tool action. This is scoped technical evidence, not certification for every deployment or commercial adoption.','La verificación interna incluye un conjunto seleccionado de nueve escenarios representativos de fallos de ejecución y una acción externa autorizada. Es evidencia técnica acotada, no una certificación de todos los despliegues ni adopción comercial.'],
    status:['Independent R&D · not a commercial deployment','I+D independiente · no es implementación comercial'],metric:['APIs · MCP · human oversight','APIs · MCP · control humano']},
  {id:'forge',name:['AI development orchestration','Orquestación de desarrollo con IA'],label:['Developer infrastructure · private R&D','Infraestructura de desarrollo · I+D privada'],tags:['ai','product'],year:'2026',
    summary:['A separate development orchestration project to coordinate AI coding agents and execution workers across computing environments, with a central view of missions, jobs and progress.','Un proyecto independiente de orquestación de desarrollo que coordina agentes de programación y ejecutores en distintos entornos de cómputo, con una vista central de misiones, trabajos y avance.'],
    role:['Product direction, workflow design, architecture decisions and coordination of AI-assisted development.','Dirección de producto, diseño de flujos, decisiones de arquitectura y coordinación de desarrollo asistido por IA.'],
    decisions:['Separate coordination from execution; maintain visible job state, review checkpoints and human control over consequential operations.','Separar coordinación de ejecución; mantener estados de trabajo visibles, puntos de revisión y control humano de operaciones con consecuencias.'],
    evidence:['Working private job dispatch and worker coordination; mission controls and a governed MCP integration are under development and review.','Despacho privado de trabajos y coordinación de ejecutores funcionales; controles de misiones e integración MCP gobernada en desarrollo y revisión.'],
    status:['Private development infrastructure · ongoing','Infraestructura privada de desarrollo · en curso'],metric:['Workers · job routing · mission coordination','Ejecutores · distribución de trabajos · coordinación de misiones']},
  {id:'big-media',name:['Big Media','Big Media'],label:['Client work · advertising and AI','Trabajo con cliente · publicidad e IA'],tags:['creative','ai'],year:'Ongoing',
    summary:['Applied creative AI and production workflows for a media and digital-out-of-home advertising business.','IA creativa aplicada y flujos de producción para una empresa de medios y publicidad exterior digital.'],
    role:['Translate commercial briefs into creative concepts, feasible production workflows and client deliverables through Evo Studios.','Traducir briefs comerciales en conceptos creativos, procesos de producción viables y entregables al cliente mediante Evo Studios.'],
    decisions:['Balance campaign objectives, brand requirements, AI capabilities and real production deadlines.','Equilibrar objetivos de campaña, requisitos de marca, capacidades de IA y fechas reales de producción.'],
    evidence:['Commercial creative delivery; campaign footage and approved case materials can document the work.','Entrega creativa comercial; el material de campañas y casos autorizados puede documentar el trabajo.'],
    status:['Ongoing client delivery','Entrega a cliente en curso'],metric:['Campaign strategy · production · applied AI','Estrategia de campaña · producción · IA aplicada']},
  {id:'voice-agent',name:['Bilingual AI Voice Agent','Agente de voz bilingüe'],label:['ElevenLabs · planned prototype','ElevenLabs · prototipo planeado'],tags:['ai','product'],year:'2026',summary:['A proposed bilingual voice assistant for dental clinic scheduling, common questions and human handoff using ElevenLabs Agents.','Propuesta de asistente de voz bilingüe para citas, preguntas frecuentes y transferencia a personal de clínicas dentales mediante ElevenLabs Agents.'],role:['Planned: design and build a working prototype, integrate a simulated scheduling workflow and evaluate English and Spanish conversations.','Planeado: diseñar y construir un prototipo funcional, integrar un flujo simulado de citas y evaluar conversaciones en inglés y español.'],decisions:['Use synthetic data, explicit handoff and no medical advice.','Usar datos ficticios, transferencia explícita y sin asesoría médica.'],evidence:['Prototype planned; no implementation, client adoption or results claimed yet.','Prototipo planeado; aún no se afirma implementación, adopción ni resultados.'],status:['Planned · not yet built','Planeado · aún no construido'],metric:['ElevenLabs Agents · planned demo','ElevenLabs Agents · demo planeada']},
  {id:'campus',name:['Cinematic AI','Cinematic AI'],label:['Education · AI adoption','Educación · adopción de IA'],tags:['ai','creative'],year:'2026',
    summary:['Making generative AI workflows accessible through two hands-on Cinematic AI workshops.','Hacer accesibles los flujos de IA generativa mediante dos talleres prácticos Cinematic AI.'],
    role:['Workshop design and practical AI enablement through Evo Studios.','Diseño de talleres y capacitación aplicada en IA mediante Evo Studios.'],
    decisions:['Focus on usable workflows and examples rather than abstract descriptions of technology.','Priorizar flujos utilizables y ejemplos en lugar de descripciones abstractas de tecnología.'],
    evidence:['Approximately 55 participants attended two workshops in Ciudad Juárez.','Aproximadamente 55 participantes asistieron a dos talleres en Ciudad Juárez.'],
    status:['Workshops delivered','Talleres impartidos'],metric:['Approximately 55 participants','aproximadamente 55 participantes']},
];

const groups: {id:string; title:Copy; description:Copy; items:string[]; track:string}[] = [
  {id:'ai-technology',title:['AI & Technology','IA y tecnología'],description:['AI agents, tool integrations, controlled execution and AI-assisted technical prototyping.','Agentes de IA, integraciones, ejecución controlada y prototipado técnico asistido por IA.'],items:['crobi','forge','voice-agent'],track:'deployment'},
  {id:'products',title:['Product & Business','Producto y negocio'],description:['From customer discovery and commercial deals to product strategy, private pilots and enterprise implementation.','Desde discovery y venta consultiva hasta estrategia de producto, pilotos privados e implementación empresarial.'],items:['bosur','ai-marketing'],track:'product'},
  {id:'creative-business',title:['Creative Technology','Tecnología creativa'],description:['Generative AI, cinematic production, advertising and customer-facing creative workflows.','IA generativa, producción cinematográfica, publicidad y flujos creativos para clientes.'],items:['evo','big-media','campus'],track:'creative'},
];
const scope: Record<string,{current:Copy[]; direction:Copy}> = {
  'ai-marketing':{current:[['Business research & brand onboarding','Investigación de negocio y onboarding de marca'],['Persistent brand identity and knowledge','Identidad y conocimiento persistentes de marca'],['Conversational strategy workspace','Espacio conversacional de estrategia']],direction:['Product vision: coordinate strategy, creative content, campaigns and marketing execution through specialized tools. These are product directions, not claims of completed publishing or campaign automation.','Visión de producto: coordinar estrategia, contenido creativo, campañas y ejecución de marketing mediante herramientas especializadas. Son direcciones de producto, no afirmaciones de publicación o automatización de campañas completadas.']},
  crobi:{current:[['Agent coordination & replaceable model runtimes','Coordinación de agentes y motores de modelos reemplazables'],['Tool permissions, approval boundaries and memory','Permisos de herramientas, límites de aprobación y memoria'],['Traceable execution and scoped reliability tests','Ejecución trazable y pruebas de fiabilidad acotadas']],direction:['Build reusable, governed execution infrastructure for agent-based applications.','Construir infraestructura de ejecución gobernada y reutilizable para aplicaciones con agentes.']},
  forge:{current:[['Central controller and connected execution workers','Controlador central y ejecutores conectados'],['Job queue, routing and execution state','Cola, distribución y estado de ejecución'],['Agent mission workflows; MCP controls in development','Flujos de misiones de agentes; controles MCP en desarrollo']],direction:['Coordinate specialized coding agents, review and execution while keeping human ownership of development decisions.','Coordinar agentes especializados de programación, revisión y ejecución conservando la responsabilidad humana de las decisiones de desarrollo.']},
  bosur:{current:[['Configurable, versioned process engine and 33-source catalogue','Motor de procesos configurable y versionado, catálogo de 33 fuentes'],['202 activities and 875 field definitions in the documented M3 catalogue','202 actividades y 875 definiciones de campos en el catálogo M3 documentado'],['Tablet-first capture, preparation steps, role-based review, private evidence and audit history','Captura tablet-first, preparación previa, revisión por roles, evidencia privada e historial de auditoría'],['FastAPI / PostgreSQL backend, 20 schema migrations','Backend FastAPI / PostgreSQL, 20 migraciones']],direction:['The next AI integration is a custom Model Context Protocol (MCP) server designed to connect BOSUR with Claude and ChatGPT through controlled APIs and permissions.','La siguiente integración de IA es un servidor personalizado de Model Context Protocol (MCP) diseñado para conectar BOSUR con Claude y ChatGPT mediante APIs y permisos controlados.']},
  evo:{current:[['Advertising & creative production','Publicidad y producción creativa'],['Customer discovery, sales and delivery','Discovery con clientes, venta y entrega'],['AI-powered services and education','Servicios con IA y educación']],direction:['Evolve a creative business into a practical technology and AI services business.','Evolucionar un negocio creativo hacia servicios de tecnología e IA aplicada.']},
  'big-media':{current:[['Commercial campaign briefs','Briefs de campañas comerciales'],['Creative direction & production','Dirección creativa y producción'],['AI-assisted delivery workflows','Flujos de entrega asistidos por IA']],direction:['Combine real production with generative AI where it supports campaign requirements.','Combinar producción real con IA generativa donde aporte a las necesidades de campaña.']},
  'voice-agent':{current:[['Use case defined; prototype planned','Caso de uso definido; prototipo planeado']],direction:['Build and test bilingual appointment scheduling, clinic FAQs and human handoff using synthetic data.','Construir y probar citas bilingües, preguntas frecuentes y transferencia a personal usando datos ficticios.']},
  campus:{current:[['Two in-person Cinematic AI workshops','Dos talleres presenciales Cinematic AI'],['Approximately 55 participants','Aproximadamente 55 participantes'],['Practical generative AI workflows','Flujos prácticos de IA generativa']],direction:['Help businesses understand and adopt AI through applied education.','Ayudar a empresas a comprender y adoptar IA mediante educación aplicada.']},
};
const projectPath = (id:string) => '/work/project/'+(id==='crobi'?'agent-control-plane':id);
const film = { src: import.meta.env.VITE_INTRO_VIDEO_URL as string | undefined, poster: import.meta.env.VITE_INTRO_VIDEO_POSTER as string | undefined, captions: import.meta.env.VITE_INTRO_VIDEO_CAPTIONS as string | undefined };

type MediaAsset = { id:string; title:Copy; description:Copy; src?:string; poster?:string; captions?:string };
const asset = (id:string,title:Copy,description:Copy,src?:string,poster?:string,captions?:string):MediaAsset => ({id,title,description,src,poster,captions});
const reel = asset('showreel',['Selected work showreel','Showreel de proyectos'],['Creative production, AI workflows and product development.','Producción creativa, flujos de IA y desarrollo de producto.'],import.meta.env.VITE_SHOWREEL_URL,import.meta.env.VITE_SHOWREEL_POSTER,import.meta.env.VITE_SHOWREEL_CAPTIONS);
const projectMedia:Record<string,MediaAsset[]> = {
  evo:[asset('evo-reel',['Creative AI & cinematic production','IA creativa y producción cinematográfica'],['Approved commercial work and AI-assisted production.','Trabajo comercial autorizado y producción asistida por IA.'],import.meta.env.VITE_EVO_VIDEO_URL,import.meta.env.VITE_EVO_VIDEO_POSTER,import.meta.env.VITE_EVO_VIDEO_CAPTIONS)],
  'ai-marketing':[asset('marketing-demo',['AI marketing product demo','Demo del producto de marketing con IA'],['Research, onboarding, brand context and strategy in the private pilot.','Investigación, onboarding, contexto de marca y estrategia del piloto privado.'],import.meta.env.VITE_CROBI_MARKETING_VIDEO_URL,import.meta.env.VITE_CROBI_MARKETING_VIDEO_POSTER,import.meta.env.VITE_CROBI_MARKETING_VIDEO_CAPTIONS)],
  forge:[asset('forge-demo',['Agent orchestration demo','Demo de orquestación de agentes'],['Private development infrastructure, job coordination and review checkpoints.','Infraestructura privada de desarrollo, coordinación de trabajos y puntos de revisión.'],import.meta.env.VITE_FORGE_VIDEO_URL,import.meta.env.VITE_FORGE_VIDEO_POSTER,import.meta.env.VITE_FORGE_VIDEO_CAPTIONS)],
  crobi:[asset('agent-demo',['Agent control plane walkthrough','Recorrido del control de agentes'],['Authorized execution and traceability.','Ejecución autorizada y trazabilidad.'],import.meta.env.VITE_AGENT_VIDEO_URL,import.meta.env.VITE_AGENT_VIDEO_POSTER,import.meta.env.VITE_AGENT_VIDEO_CAPTIONS)],
  bosur:[asset('bosur-demo',['Enterprise workflow case study','Caso de procesos empresariales'],['Approved, redacted workflow and implementation demonstration.','Demostración autorizada y anonimizada de procesos e implementación.'],import.meta.env.VITE_BOSUR_VIDEO_URL,import.meta.env.VITE_BOSUR_VIDEO_POSTER,import.meta.env.VITE_BOSUR_VIDEO_CAPTIONS)],
  'big-media':[asset('campaign-demo',['Commercial AI production','Producción comercial con IA'],['Approved campaign work and production process.','Trabajo de campaña autorizado y proceso de producción.'],import.meta.env.VITE_BIG_MEDIA_VIDEO_URL,import.meta.env.VITE_BIG_MEDIA_VIDEO_POSTER,import.meta.env.VITE_BIG_MEDIA_VIDEO_CAPTIONS)],
  campus:[asset('campus-demo',['Applied AI workshop','Taller de IA aplicada'],['Approved footage of practical AI education.','Material autorizado de formación práctica en IA.'],import.meta.env.VITE_CAMPUS_VIDEO_URL,import.meta.env.VITE_CAMPUS_VIDEO_POSTER,import.meta.env.VITE_CAMPUS_VIDEO_CAPTIONS)],
};
const featuredCases = [
  {id:'bosur',media:'bosur'},
  {id:'crobi-marketing',media:'ai-marketing'},
  {id:'forge-link',media:'forge'},
];
const clientCaseIds = ['evo','big-media','campus'];
function MediaPlayer({asset,es,preview=false}:{asset:MediaAsset;es:boolean;preview?:boolean}) {
  const [failed,setFailed] = useState(false);
  if(!asset.src&&!preview)return null;
  const index=es?1:0;
  return <figure className="ed-media-player">
    {asset.src&&!failed?<video controls playsInline preload="none" src={asset.src} poster={asset.poster} aria-label={asset.title[index]} onError={()=>setFailed(true)}>{asset.captions&&<track kind="captions" src={asset.captions} srcLang="en" label="English"/>}{es?'Tu navegador no admite video.':'Your browser does not support video.'}</video>:<div className="ed-media-placeholder"><Film size={30} aria-hidden="true"/><small>{failed?(es?'Video no disponible':'Video unavailable'):(es?'Vista previa · material pendiente':'Preview · footage pending')}</small><span>{asset.title[index]}</span></div>}
    <figcaption>{asset.description[index]}</figcaption>
  </figure>;
}

export default function PortfolioV2({language,setLanguage,resume}:Props) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    try { const saved = window.localStorage.getItem('ulises-theme'); if (saved === 'light' || saved === 'dark') return saved; } catch {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    try { window.localStorage.setItem('ulises-theme', theme); } catch {}
  }, [theme]);
  const es = language === 'es';
  const t = (c: Copy) => c[es ? 1 : 0];
  const location = useLocation();
  const pathname = location.pathname.replace(/\/$/, '') || '/';
  const mediaPreview = new URLSearchParams(location.search).get('media-preview') === '1';
  const group = groups.find(g=>pathname==='/work/'+g.id || (pathname==='/work/enterprise' && g.id==='products'));
  const project = projects.find(p=>pathname===projectPath(p.id));
  const projectGroup = project && groups.find(g=>g.items.includes(project.id));
  const home = pathname === '/';
  const workIndex = pathname === '/work';
  const isCases = pathname.startsWith('/case-studies/');
  const isResume = /^\/resume(?:\/|$)/.test(pathname);
  const unknown = !home && !project && !isResume && !isCases;
  const links = [
    {to:'/',label:es?'Inicio':'Home',Icon:Home,active:home&&!location.hash},
    {to:'/#about',label:es?'Acerca de':'About',Icon:UserRound,active:home&&location.hash==='#about'},
    {to:'/#case-studies',label:es?'Casos de estudio':'Case studies',Icon:LayoutGrid,active:isCases||!!project||(home&&location.hash==='#case-studies')},
    {to:'/resume/deployment',label:es?'CV':'Résumé',Icon:FileText,active:isResume},
    {to:'/#contact',label:es?'Contacto':'Contact',Icon:Mail,active:home&&location.hash==='#contact'},
  ];
  const portrait = '/ulises-portrait-ivory.webp';
  const history = es ? experienceEs : experience;
  // Preserve inbound links to the old index and category pages.
  if (workIndex || group || pathname==='/case-studies') return <Navigate to={'/'+location.search+'#case-studies'} replace/>;
  if (pathname==='/notes'||pathname==='/about') return <Navigate to={'/'+location.search+'#about'} replace/>;
  if (pathname==='/contact') return <Navigate to={'/'+location.search+'#contact'} replace/>;
  return <div className="editorial-site" id="top" data-theme={theme}>
    <header className="ed-header sun-top">
      <div className="sun-top-right"><button type="button" className="sun-theme-toggle" aria-pressed={theme==='dark'} aria-label={es?'Modo oscuro':'Dark mode'} title={theme==='dark'?(es?'Cambiar a modo claro':'Switch to light mode'):(es?'Cambiar a modo oscuro':'Switch to dark mode')} onClick={()=>setTheme(current=>current==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={18} aria-hidden="true"/>:<Moon size={18} aria-hidden="true"/>}</button><div className="ed-language" aria-label={es?'Idioma':'Language'}><button type="button" aria-pressed={!es} onClick={()=>setLanguage('en')}>EN</button><span>/</span><button type="button" aria-pressed={es} onClick={()=>setLanguage('es')}>ES</button></div></div>
    </header>
    <nav className="sun-dock" aria-label={es?'Navegación principal':'Main navigation'}>
      {links.map(({to,label,Icon,active})=><Link key={to} to={to} aria-current={active?'page':undefined} aria-label={label}><Icon size={19} aria-hidden="true"/><span className="sun-dock-label" aria-hidden="true">{label}</span></Link>)}
    </nav>
    <main className={"ed-main"+(isResume?" ed-main-resume":"")}>
      {isResume && resume}
      {isCases && <CaseStudies es={es} pathname={pathname}/>}
      {home && <section className="sun-hero" aria-labelledby="hero-title">
        <div className="sun-intro-card">
          <div className="sun-identity"><span className="sun-avatar">{portrait?<img src={portrait} alt=""/>:'UF'}</span><div><strong>Ulises Frías</strong><span>{es?'IA aplicada · Producto y negocio':'Applied AI · Product & Business Strategy'}</span></div><span className="sun-availability"><i/>{es?'Abierto a oportunidades globales':'Open to global opportunities'}</span></div>
          <div className="sun-hero-copy"><h1 id="hero-title">{es?'Convierto problemas de negocio en soluciones de IA.':'I turn business problems into practical AI systems.'}</h1><p>{es?'Cofundador de EVO Studios. Combino emprendimiento, estrategia de producto e ingeniería asistida por IA para identificar oportunidades, diseñar soluciones y liderar su implementación.':'Co-founder of EVO Studios. I combine entrepreneurship, product strategy and AI-assisted engineering to identify opportunities, design solutions and lead their implementation.'}</p></div>
          <div className="ed-hero-links"><Link to="/resume/deployment" className="ed-primary">{es?'Ver CV':'View résumé'} <ArrowUpRight size={17}/></Link><Link to="/#case-studies" className="ed-secondary">{es?'Explorar mi trabajo':'Explore my work'} <ArrowUpRight size={17}/></Link></div>
        </div>
        <div className={'sun-portrait-card'+(portrait?' has-portrait':'')}>
          {portrait&&<img className="sun-portrait" src={portrait} alt="Ulises Frías" loading="eager"/>}
          <span className="sun-location"><MapPin size={15}/> Ciudad Juárez, México</span>
        </div>
      </section>}
      {home&&<section className="sun-proof" aria-label={es?'Impacto seleccionado':'Selected impact'}>
        <article className="sun-metric"><span>{es?'Experiencia comercial':'Business experience'}</span><div className="sun-metric-value"><strong>{Math.max(0,new Date().getFullYear()-2015)}</strong> <span>{es?'años':'years'}</span></div><p>{es?'Ventas y clientes desde 2015':'Sales & client delivery since 2015'}</p></article>
        <article className="sun-metric"><span>{es?'Producción comercial':'Commercial production'}</span><div className="sun-metric-value"><strong>200+</strong></div><p>{es?'Producciones del estudio EVO':'Productions delivered by EVO Studios'}</p></article>
        <article className="sun-metric"><span>{es?'Transformación con IA':'AI transformation'}</span><div className="sun-metric-value"><strong>30×</strong></div><p>{es?'Hasta 30 veces más rápido en determinados flujos creativos':'Up to 30× faster in selected creative workflows'}</p></article>
        <article className="sun-metric"><span>{es?'Emprendimiento':'Entrepreneurship'}</span><div className="sun-metric-value"><strong>$20K</strong> <span>USD</span></div><p>{es?'Capital externo levantado en 2021':'External capital raised in 2021'}</p></article>
      </section>}
      {home && <section id="about" className="ed-section ed-about ed-home-about" aria-labelledby="about-title">
        <div className={'ed-about-grid'+(!film.src&&!mediaPreview?' ed-about-no-film':'')}>
          <div className="ed-about-copy">
            <h2 id="about-title">{es?'Acerca de mí':'About me'}<span>.</span></h2>
            <p className="ed-about-lead">{es?'Comencé en ventas y adquisición de clientes a los 15 años. Cofundé EVO Studios en 2017 y, después de años trabajando en publicidad y cine, amplié la empresa hacia la IA aplicada y el software empresarial.':'I started in sales and client acquisition at 15. I co-founded EVO Studios in 2017 and, after years in advertising and filmmaking, expanded the business into applied AI and enterprise software.'}</p>
            <p>{es?'Trabajo directamente con propietarios, directores de operaciones y equipos creativos en México y Estados Unidos. Mi enfoque combina diagnóstico en campo, negociación, arquitectura de soluciones y entrega. En BOSUR convertí una solicitud de digitalizar bitácoras en un proyecto empresarial contratado, después de un diagnóstico remunerado y visitas a dos plantas.':'I work directly with business owners, operations directors and creative teams in Mexico and the United States. My approach combines on-site discovery, negotiation, solution architecture and delivery. At BOSUR, I turned a paper-logbook digitization request into a contracted enterprise project after paid discovery and visits to two plants.'}</p>
            <p>{es?'La IA transformó nuestra propia forma de operar: determinados comerciales pasaron de un mes a un día, con flujos que antes requerían de cinco a diez personas y ahora puede ejecutar una sola. Con un equipo central de dos personas atendemos proyectos creativos y empresariales simultáneos.':'AI transformed our own operations: selected commercials went from about a month to a day, with workflows that previously required five to ten people now executable by one. Our two-person core team manages concurrent creative and enterprise projects.'}</p>
            <p>{es?'Hoy desarrollo Crobi y sistemas de agentes, aplicando lo aprendido en ventas, dirección creativa y entrega a clientes. Me interesan especialmente los productos que reducen las barreras de adopción de IA y los sistemas capaces de asumir responsabilidades de forma gobernada.':'Today I build Crobi and agentic systems, drawing on what I learned in sales, creative direction and client delivery. I am especially interested in products that reduce AI adoption friction and systems that can take on responsibility under explicit governance.'}</p>
            <Link className="ed-secondary" to="/resume/deployment">{es?'Ver trayectoria y CV':'View experience & résumé'} <ArrowUpRight size={16}/></Link>
          </div>
          {(film.src||mediaPreview)&&<figure className="ed-about-film">
            {film.src ? <video controls preload="metadata" playsInline poster={film.poster} src={film.src}>{film.captions&&<track kind="captions" src={film.captions} srcLang="en" label="English"/>}{es?'Tu navegador no admite video.':'Your browser does not support video.'}</video> : <div className="ed-about-film-placeholder"><span>{es?'VIDEO PERSONAL':'PERSONAL FILM'}</span><p>{es?'Próximamente':'Coming soon'}</p></div>}
            <figcaption>{es?'Una mirada a mi trayectoria, mi curiosidad y mi forma de trabajar.':'A closer look at my background, curiosity and approach to work.'}</figcaption>
          </figure>}
        </div>
        {<><div id="experience" className="ed-history">{history.map((item,i)=><article key={i}><span className="ed-year">{item.year}</span><div><h3>{item.company}</h3><p>{item.role}</p><p>{item.description}</p></div></article>)}</div><Link className="ed-secondary" to="/resume">{es?'Experiencia completa y CV':'Full experience and résumé'} <Download size={16}/></Link></>}
      </section>}
      {home&&<section id="vision" className="ed-section ed-about ed-home-about" aria-labelledby="vision-title">
        <div className="ed-about-grid ed-about-no-film"><div className="ed-about-copy">
          <span className="ed-kicker">{es?'MI PERSPECTIVA':'MY PERSPECTIVE'}</span>
          <h2 id="vision-title">{es?'Más allá del asistente':'Beyond the assistant'}<span>.</span></h2>
          <p className="ed-about-lead">{es?'Todavía utilizamos la IA como un becario, cuando podría asumir responsabilidades de un director.':'We still use AI like an intern, when it could take on the responsibilities of a director.'}</p>
          <p>{es?'Creo que la siguiente frontera de la IA aplicada son los sistemas capaces de asumir responsabilidades sostenidas, mantener contexto, utilizar herramientas autorizadas y ejecutar con supervisión y trazabilidad. Mi investigación y desarrollo exploran cómo convertir esa visión en productos útiles sin perder el control humano.':'I believe the next frontier of applied AI is systems capable of sustained responsibility, persistent context, authorized tool use and governed execution. My research and development explore how to turn that vision into useful products without losing human oversight.'}</p>
        </div></div>
      </section>}
      {home&&<DeploymentApproach es={es}/>}
      {home&&<section id="case-studies" className="ed-section ed-media-section" aria-labelledby="media-title">
        <div className="ed-section-heading"><div><span className="ed-kicker">{es?'ESTRATEGIA DE IMPLEMENTACIÓN · IA APLICADA':'DEPLOYMENT STRATEGY · APPLIED AI'}</span><h2 id="media-title">{es?'Casos de estudio':'Case studies'}<span>.</span></h2><p className="ed-work-intro">{es?'Problemas empresariales, mi contribución, diseño de soluciones y evidencia. Primero la entrega a clientes, seguida de productos privados de IA e investigación técnica.':'Business challenges, my contribution, solution design and evidence. Client delivery comes first, followed by private AI products and technical research.'}</p></div></div>
        {(reel.src||mediaPreview)&&<div className="ed-media-reel"><MediaPlayer asset={reel} es={es} preview={mediaPreview}/></div>}
        <h3 className="sun-group-title">{es?'Implementación empresarial y adopción':'Enterprise delivery & adoption'}</h3>
        <div className="case-client-grid sun-featured-grid">{caseStudies.filter(c=>['bosur','hospitality-ai'].includes(c.id)).map(item=>{const id=item.id;const media=featuredCases.find(c=>c.id===id)?.media||(id==='crobi-chief'?'crobi':undefined);const video=media?projectMedia[media]?.[0]:undefined;return <article key={id} className="case-card"><div className="case-card-meta"><span className="ed-kicker">{t(item.category)}</span><span className="case-status">{t(item.status)}</span></div>{id==='bosur'?<Link className="sun-case-visual sun-bosur-preview" to="/case-studies/bosur" aria-label={es?'Ver capturas de BOSUR':'View BOSUR product screenshots'}><img src="/case-studies/bosur/07-inicio-mari.webp" alt={es?'Interfaz de supervisión de BOSUR':'BOSUR supervisor dashboard'} width={1920} height={1080} loading="lazy" decoding="async"/><span className="sun-bosur-preview-caption">{es?'Explorar la aplicación':'Explore the product'} <ArrowUpRight size={15} aria-hidden="true"/></span></Link>:video&&(video.src||mediaPreview)?<MediaPlayer asset={video} es={es} preview={mediaPreview}/>:<div className={'sun-case-visual sun-case-'+id} aria-label={es?'Diagrama conceptual':'Conceptual diagram'}><span>{es?'ARQUITECTURA CONCEPTUAL':'CONCEPTUAL ARCHITECTURE'}</span><div className="sun-mini-flow">{item.flow.map((f,i)=><div key={f[0]}><small>0{i+1}</small><strong>{t(f)}</strong></div>)}</div></div>}<h3><Link to={'/case-studies/'+id}>{item.name} <ArrowUpRight size={18}/></Link></h3><p>{t(item.challenge)}</p><p className="case-card-solution">{t(item.solution)}</p><div className="case-stack">{item.stack.map(s=><span key={s}>{s}</span>)}</div><Link className="ed-textlink" to={'/case-studies/'+id}>{es?'Ver caso de estudio':'Read case study'} <ArrowUpRight size={15}/></Link></article>})}</div>
        <div className="case-client-grid">{clientCaseIds.map(id=>{const item=projects.find(p=>p.id===id)!;return <article key={id} className="case-card"><div className="case-card-meta"><span className="ed-kicker">{t(item.label)}</span><span className="case-status">{t(item.status)}</span></div><h3><Link to={projectPath(id)}>{t(item.name)} <ArrowUpRight size={18}/></Link></h3><p>{t(item.summary)}</p><p className="case-card-solution">{t(item.metric)}</p><Link className="ed-textlink" to={projectPath(id)}>{es?'Ver caso de estudio':'Read case study'} <ArrowUpRight size={15}/></Link></article>})}</div>
        <h3 className="sun-group-title">{es?'Productos de IA e integraciones':'AI products & integrations'}</h3>
        <div className="case-client-grid sun-featured-grid sun-technical-grid">{caseStudies.filter(c=>!['bosur','hospitality-ai'].includes(c.id)).map(item=>{const id=item.id;const media=featuredCases.find(c=>c.id===id)?.media||(id==='crobi-chief'?'crobi':undefined);const video=media?projectMedia[media]?.[0]:undefined;return <article key={id} className="case-card"><div className="case-card-meta"><span className="ed-kicker">{t(item.category)}</span><span className="case-status">{t(item.status)}</span></div>{video&&(video.src||mediaPreview)?<MediaPlayer asset={video} es={es} preview={mediaPreview}/>:<div className={'sun-case-visual sun-case-'+id} aria-label={es?'Diagrama conceptual':'Conceptual diagram'}><span>{es?'ARQUITECTURA CONCEPTUAL':'CONCEPTUAL ARCHITECTURE'}</span><div className="sun-mini-flow">{item.flow.map((f,i)=><div key={f[0]}><small>0{i+1}</small><strong>{t(f)}</strong></div>)}</div></div>}<h3><Link to={'/case-studies/'+id}>{item.name} <ArrowUpRight size={18}/></Link></h3><p>{t(item.challenge)}</p><p className="case-card-solution">{t(item.solution)}</p><div className="case-stack">{item.stack.map(s=><span key={s}>{s}</span>)}</div><Link className="ed-textlink" to={'/case-studies/'+id}>{es?'Ver caso de estudio':'Read case study'} <ArrowUpRight size={15}/></Link></article>})}</div>
      </section>}
      {project && <section className="ed-section ed-detail-page">
        <div className="ed-breadcrumb"><Link to="/">{es?'Inicio':'Home'}</Link><span>/</span><Link to="/#case-studies">{es?'Casos de estudio':'Case studies'}</Link><span>/</span><span>{t(project.name)}</span></div>
        <header className="ed-page-heading"><span className="ed-kicker">{t(project.label)}</span><h1>{t(project.name)}<span>.</span></h1><p>{t(project.summary)}</p>{projectGroup&&<Link className="ed-secondary" to={'/resume/'+projectGroup.track}>{es?'Ver CV de esta área':'View role-focused résumé'} <ArrowUpRight size={15}/></Link>}</header>
          <div className="ed-project-list">{[project].map(p=><article key={p.id} id={p.id} className={'ed-project ed-project-wide'+(p.id==='ai-marketing'?' ed-featured-project':'')}>
            <div className="ed-project-overview"><div className="ed-project-top"><span className="ed-kicker">{t(p.label)}</span><span className="ed-year">{p.year==='Ongoing'?(es?'En curso':'Ongoing'):p.year}</span></div><h3>{project ? (es?'Descripción del proyecto':'Project overview') : <Link to={projectPath(p.id)}>{t(p.name)} <ArrowUpRight size={18}/></Link>}</h3><p className="ed-project-summary">{t(p.summary)}</p><div className="ed-evidence">{t(p.metric)}</div><span className="ed-status">{t(p.status)}</span>{!project && <Link className="ed-textlink" to={projectPath(p.id)}>{es?'Ver proyecto completo':'View full project'} <ArrowUpRight size={14}/></Link>}<div className="ed-role"><span className="ed-kicker">{es?'MI RESPONSABILIDAD':'MY RESPONSIBILITY'}</span><p>{t(p.role)}</p></div></div>
            <div className="ed-project-scope"><span className="ed-kicker">{es?'ALCANCE ACTUAL':'CURRENT SCOPE'}</span><ul>{scope[p.id].current.map(c=><li key={c[0]}>{t(c)}</li>)}</ul><span className="ed-kicker">{es?'DIRECCIÓN Y ALCANCE FUTURO':'DIRECTION & FUTURE SCOPE'}</span><p>{t(scope[p.id].direction)}</p></div>
            {project && (projectMedia[p.id]||[]).some(a=>a.src||mediaPreview)&&<div className="ed-project-media"><span className="ed-kicker">{es?'DEMOSTRACIONES Y EVIDENCIA VISUAL':'DEMOS & VISUAL EVIDENCE'}</span>{(projectMedia[p.id]||[]).map(a=><MediaPlayer key={a.id} asset={a} es={es} preview={mediaPreview}/>)}</div>}
            <details open={project ? true : undefined}><summary>{es?'Decisiones y evidencia':'Decisions & evidence'} <ArrowUpRight size={15}/></summary><dl><dt>{es?'Decisiones':'Decisions'}</dt><dd>{t(p.decisions)}</dd><dt>{es?'Evidencia':'Evidence'}</dt><dd>{t(p.evidence)}</dd></dl></details>
          </article>)}</div>
        <nav className="case-detail-links" aria-label={es?'Más casos':'More case studies'}><Link className="ed-primary" to="/#case-studies">{es?'Todos los casos':'All case studies'} <ArrowUpRight size={15}/></Link></nav>
      </section>}
      
      {unknown && <section className="ed-section"><h2>{es?'Página no encontrada':'Page not found'}</h2><Link to="/#case-studies" className="ed-secondary">{es?'Ver casos de estudio':'Explore case studies'}</Link></section>}
      <section className={"ed-section ed-contact"+(home?" sun-contact-page":"")} id="contact" aria-labelledby="contact-title"><span className="ed-kicker">{es?'CONTACTO':'CONTACT'}</span><h2 id="contact-title">{es?'Hablemos':'Let’s talk'}<span>.</span></h2><p>{es?'Abierto a oportunidades de estrategia de implementación de IA, soluciones empresariales y producto. Base en México · Remoto internacional.':'Open to opportunities in AI deployment strategy, enterprise solutions and product. Based in Mexico · International remote opportunities.'}</p>{home&&<ContactForm es={es} email={profile.email}/>}<div className="ed-contact-links">{!home&&<Link className="ed-primary" to="/#contact">{es?'Enviar mensaje':'Send a message'} <ArrowUpRight size={15}/></Link>}<a href={'mailto:'+profile.email}>{profile.email} <ArrowUpRight size={16}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a></div></section>
    </main>
    <footer className="ed-footer"><span>© 2026 Ulises Frías</span><a href="#top">{es?'Volver arriba':'Back to top'} ↑</a></footer>
  </div>;
}
