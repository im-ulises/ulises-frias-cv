import { useState } from 'react';
import { ArrowUpRight, Download, Film, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { experience, experienceEs, profile } from './data/profile';
import './portfolio-v2.css';

type Language = 'en' | 'es';
type Props = { language: Language; setLanguage: (language: Language) => void };
type Category = 'creative' | 'product' | 'ai';
type Copy = [string, string];
type Project = { id: string; name: Copy; label: Copy; tags: Category[]; year: string; summary: Copy; role: Copy; decisions: Copy; evidence: Copy; status: Copy; metric: Copy };
const projects: Project[] = [
  {id:'evo', name:['Evo Studios','Evo Studios'],label:['Co-founded business','Empresa cofundada'],tags:['creative','ai'],year:'2017–present',
    summary:['An advertising and production studio that evolved into a business combining creative services, applied AI, software projects and education.','Una productora y agencia de publicidad que evolucionó hacia un negocio que combina servicios creativos, IA aplicada, proyectos de software y educación.'],
    role:['Co-founder, creative and commercial direction, client relationships, project scoping and delivery.','Cofundador: dirección creativa y comercial, relación con clientes, alcance y entrega de proyectos.'],
    decisions:['Start with the client brief and production constraints; use AI where it improves the workflow, not as a substitute for creative judgment.','Partir del brief y las restricciones de producción; usar IA donde mejora el flujo, no como sustituto del criterio creativo.'],
    evidence:['Client-facing commercial production and creative delivery. Campaign visuals will be added when approved for public use.','Producción comercial y entrega creativa para clientes. Se añadirán materiales de campañas autorizados para publicación.'],
    status:['Ongoing client work','Trabajo con clientes en curso'],metric:['2017 · EVO co-founded','2017 · Cofundación de EVO']},
  {id:'bosur',name:['BOSUR','BOSUR'],label:['Enterprise software · implementation','Software empresarial · implementación'],tags:['product','ai'],year:'2026',
    summary:['Turning a distributed industrial food-service operation into a structured, tablet-first software platform.','Convertir una operación de comedores industriales distribuida en una plataforma estructurada para tablets.'],
    role:['Customer discovery, commercial scoping, workflow mapping, product definition and implementation coordination.','Descubrimiento con clientes, alcance comercial, mapeo de procesos, definición de producto y coordinación de implementación.'],
    decisions:['Consolidate paper-based and compliance workflows into modules; plan structured data, audit evidence, alerts, temperature monitoring and a future AI layer.','Consolidar procesos documentales y de cumplimiento en módulos; planear datos estructurados, evidencia de auditoría, alertas, monitoreo de temperatura y una futura capa de IA.'],
    evidence:['33 operational and compliance forms mapped into approximately 8 modules and 18–20 workflows. These are scope figures, not measured customer ROI.','33 formatos operativos y de cumplimiento mapeados en aproximadamente 8 módulos y 18–20 flujos. Son cifras de alcance, no de ROI medido.'],
    status:['Contracted implementation in progress; AI layer planned','Implementación contratada en curso; capa de IA planeada'],metric:['33 forms · ~8 modules','33 formatos · ~8 módulos']},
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
  {id:'campus',name:['EVO AI Campus','EVO AI Campus'],label:['Education · AI adoption','Educación · adopción de IA'],tags:['ai','creative'],year:'2026',
    summary:['Making generative AI workflows accessible to business owners through a paid live workshop, Cinematic AI.','Hacer accesibles los flujos de IA generativa a dueños de negocio mediante un taller presencial pagado, Cinematic AI.'],
    role:['Workshop design and practical AI enablement through Evo Studios.','Diseño de talleres y capacitación aplicada en IA mediante Evo Studios.'],
    decisions:['Focus on usable workflows and examples rather than abstract descriptions of technology.','Priorizar flujos utilizables y ejemplos en lugar de descripciones abstractas de tecnología.'],
    evidence:['40 business owners attended the session in Ciudad Juárez.','40 dueños de negocio asistieron a la sesión en Ciudad Juárez.'],
    status:['Workshop delivered','Taller impartido'],metric:['40 business owners','40 dueños de negocio']},
];

const groups: {id:string; title:Copy; description:Copy; items:string[]; track:string}[] = [
  {id:'ai-technology',title:['AI & Technology','IA y tecnología'],description:['AI agents, tool integrations, controlled execution and AI-assisted technical prototyping.','Agentes de IA, integraciones, ejecución controlada y prototipado técnico asistido por IA.'],items:['crobi','forge'],track:'deployment'},
  {id:'products',title:['Product & Business','Producto y negocio'],description:['From customer discovery and commercial deals to product strategy, private pilots and enterprise implementation.','Desde discovery y venta consultiva hasta estrategia de producto, pilotos privados e implementación empresarial.'],items:['bosur','ai-marketing'],track:'product'},
  {id:'creative-business',title:['Creative Technology','Tecnología creativa'],description:['Generative AI, cinematic production, advertising and customer-facing creative workflows.','IA generativa, producción cinematográfica, publicidad y flujos creativos para clientes.'],items:['evo','big-media','campus'],track:'creative'},
];
const scope: Record<string,{current:Copy[]; direction:Copy}> = {
  'ai-marketing':{current:[['Business research & brand onboarding','Investigación de negocio y onboarding de marca'],['Persistent brand identity and knowledge','Identidad y conocimiento persistentes de marca'],['Conversational strategy workspace','Espacio conversacional de estrategia']],direction:['Product vision: coordinate strategy, creative content, campaigns and marketing execution through specialized tools. These are product directions, not claims of completed publishing or campaign automation.','Visión de producto: coordinar estrategia, contenido creativo, campañas y ejecución de marketing mediante herramientas especializadas. Son direcciones de producto, no afirmaciones de publicación o automatización de campañas completadas.']},
  crobi:{current:[['Agent coordination & replaceable model runtimes','Coordinación de agentes y motores de modelos reemplazables'],['Tool permissions, approval boundaries and memory','Permisos de herramientas, límites de aprobación y memoria'],['Traceable execution and scoped reliability tests','Ejecución trazable y pruebas de fiabilidad acotadas']],direction:['Build reusable, governed execution infrastructure for agent-based applications.','Construir infraestructura de ejecución gobernada y reutilizable para aplicaciones con agentes.']},
  forge:{current:[['Central controller and connected execution workers','Controlador central y ejecutores conectados'],['Job queue, routing and execution state','Cola, distribución y estado de ejecución'],['Agent mission workflows; MCP controls in development','Flujos de misiones de agentes; controles MCP en desarrollo']],direction:['Coordinate specialized coding agents, review and execution while keeping human ownership of development decisions.','Coordinar agentes especializados de programación, revisión y ejecución conservando la responsabilidad humana de las decisiones de desarrollo.']},
  bosur:{current:[['33 source forms mapped; ~8 modules scoped','33 formatos mapeados; ~8 módulos definidos'],['~18–20 operational workflows identified','~18–20 flujos operativos identificados'],['Contracted software implementation underway','Implementación de software contratada en curso']],direction:['Tablet-first operational workflows, structured audit evidence, alerts, temperature sensing and a planned AI layer.','Flujos operativos tablet-first, evidencia de auditoría estructurada, alertas, sensores de temperatura y una capa de IA planeada.']},
  evo:{current:[['Advertising & creative production','Publicidad y producción creativa'],['Customer discovery, sales and delivery','Discovery con clientes, venta y entrega'],['AI-powered services and education','Servicios con IA y educación']],direction:['Evolve a creative business into a practical technology and AI services business.','Evolucionar un negocio creativo hacia servicios de tecnología e IA aplicada.']},
  'big-media':{current:[['Commercial campaign briefs','Briefs de campañas comerciales'],['Creative direction & production','Dirección creativa y producción'],['AI-assisted delivery workflows','Flujos de entrega asistidos por IA']],direction:['Combine real production with generative AI where it supports campaign requirements.','Combinar producción real con IA generativa donde aporte a las necesidades de campaña.']},
  campus:{current:[['Paid in-person Cinematic AI workshop','Taller presencial pagado Cinematic AI'],['40 participating business owners','40 dueños de negocio participantes'],['Practical generative AI workflows','Flujos prácticos de IA generativa']],direction:['Help businesses understand and adopt AI through applied education.','Ayudar a empresas a comprender y adoptar IA mediante educación aplicada.']},
};
const notes: { title: Copy; body: Copy; topic: Copy; target: string }[] = [
  {title:['Scope before automation','Definir el alcance antes de automatizar'],body:['The BOSUR project began with mapping 33 forms, not choosing an AI model. Understanding the operation makes it possible to decide what should be digitized, automated or left under human control.','BOSUR comenzó con el mapeo de 33 formatos, no con la elección de un modelo de IA. Entender la operación permite decidir qué digitalizar, automatizar o mantener bajo control humano.'],topic:['Enterprise product','Producto empresarial'],target:'bosur'},
  {title:['Control is a product feature','El control es una función del producto'],body:['In agent workflows, proposing an action and authorizing it are distinct steps. Permissions, human approval and traceability belong in the workflow itself.','En flujos de agentes, proponer una acción y autorizarla son pasos distintos. Los permisos, la aprobación humana y la trazabilidad forman parte del propio flujo.'],topic:['Agent systems','Sistemas agénticos'],target:'crobi'},
  {title:['Context before content','Contexto antes que contenido'],body:['The marketing assistant pilot explores a simple premise: business research and brand context should inform the work before content is generated.','El piloto del asistente de marketing explora una premisa: investigar el negocio y entender la marca antes de generar contenido.'],topic:['AI product','Producto IA'],target:'ai-marketing'},
];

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
const featuredMedia = ['evo','ai-marketing','forge'];
function MediaPlayer({asset,es,preview=false}:{asset:MediaAsset;es:boolean;preview?:boolean}) {
  const [failed,setFailed] = useState(false);
  if(!asset.src&&!preview)return null;
  const index=es?1:0;
  return <figure className="ed-media-player">
    {asset.src&&!failed?<video controls playsInline preload="none" src={asset.src} poster={asset.poster} aria-label={asset.title[index]} onError={()=>setFailed(true)}>{asset.captions&&<track kind="captions" src={asset.captions} srcLang="en" label="English"/>}{es?'Tu navegador no admite video.':'Your browser does not support video.'}</video>:<div className="ed-media-placeholder"><Film size={30} aria-hidden="true"/><small>{failed?(es?'Video no disponible':'Video unavailable'):(es?'Vista previa · material pendiente':'Preview · footage pending')}</small><span>{asset.title[index]}</span></div>}
    <figcaption>{asset.description[index]}</figcaption>
  </figure>;
}

export default function PortfolioV2({language,setLanguage}:Props) {
  const es = language === 'es';
  const t = (c: Copy) => c[es ? 1 : 0];
  const [menu,setMenu] = useState(false);
  const location = useLocation();
  const pathname = location.pathname.replace(/\/$/, '') || '/';
  const mediaPreview = new URLSearchParams(location.search).get('media-preview') === '1';
  const group = groups.find(g=>pathname==='/work/'+g.id || (pathname==='/work/enterprise' && g.id==='products'));
  const project = projects.find(p=>pathname===projectPath(p.id));
  const projectGroup = project && groups.find(g=>g.items.includes(project.id));
  const home = pathname === '/';
  const workIndex = pathname === '/work';
  const isNotes = pathname === '/notes';
  const isAbout = pathname === '/about';
  const unknown = !home && !workIndex && !group && !project && !isNotes && !isAbout;
  const links = [['/about',es?'Acerca de':'About'],['/work',es?'Proyectos':'Work'],['/notes',es?'Notas':'Notes'],['/#contact',es?'Contacto':'Contact']];
  const history = es ? experienceEs : experience;
  return <div className="editorial-site" id="top">
    <header className="ed-header">
      <Link to="/" className="ed-brand" onClick={()=>setMenu(false)}>Ulises Frías<span>.</span></Link>
      <button type="button" className="ed-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="ed-nav" aria-label={es?'Menú':'Menu'}>{menu?<X size={21}/>:<Menu size={21}/>}</button>
      <nav id="ed-nav" className={menu?'is-open':''} aria-label={es?'Navegación principal':'Main navigation'}>{links.map(([id,label])=><Link key={id} to={id} aria-current={pathname===id||(id==='/work'&&pathname.startsWith('/work/'))?'page':undefined} onClick={()=>setMenu(false)}>{label}</Link>)}<Link to="/resume" onClick={()=>setMenu(false)}>{es?'CV':'Résumé'} <ArrowUpRight size={13}/></Link></nav>
      <div className="ed-language" aria-label={es?'Idioma':'Language'}><button type="button" aria-pressed={!es} onClick={()=>setLanguage('en')}>EN</button><span>/</span><button type="button" aria-pressed={es} onClick={()=>setLanguage('es')}>ES</button></div>
    </header>
    <main className="ed-main">
      {home && <section className="ed-hero" aria-labelledby="hero-title">
        <div className="ed-kicker"><span className="ed-dot"/> {es?'IA APLICADA · PRODUCTO · TECNOLOGÍA CREATIVA':'APPLIED AI · PRODUCT · CREATIVE TECHNOLOGY'}</div>
        <h1 id="hero-title">{es?'Convierto la IA en productos.':'Turning AI into products.'}<br/><em>{es?'Y soluciones reales.':'And real-world solutions.'}</em></h1>
        <div className="ed-hero-bottom"><p className="ed-intro">{es?'Combino desarrollo de producto, implementación de IA y tecnología creativa para convertir necesidades de clientes en soluciones útiles.':'I combine product development, AI deployment and creative technology to turn customer needs into useful solutions.'}</p>
        <div className="ed-hero-links"><Link to="/work" className="ed-primary">{es?'Ver casos de estudio':'Explore case studies'} <ArrowUpRight size={17}/></Link><Link to="/resume" className="ed-secondary">{es?'Ver CV':'View résumé'} <ArrowUpRight size={17}/></Link></div></div>
      </section>}
      {(home||workIndex)&&<section id="media" className="ed-section ed-media-section" aria-labelledby="media-title">
        <div className="ed-section-heading"><div><span className="ed-kicker">{es?'EVIDENCIA DE TRABAJO':'WORK IN PRACTICE'}</span><h2 id="media-title">{es?'Del concepto a la ejecución.':'From concept to execution.'}</h2><p className="ed-work-intro">{es?'Casos de producción creativa, producto y sistemas de IA.':'Creative production, product development and AI systems case studies.'}</p></div></div>
        {(reel.src||mediaPreview)&&<div className="ed-media-reel"><MediaPlayer asset={reel} es={es} preview={mediaPreview}/></div>}
        <div className="ed-media-grid">{featuredMedia.map(id=>{const a=projectMedia[id][0];const p=projects.find(item=>item.id===id)!;return <article key={id} className="ed-area-card ed-media-card"><span className="ed-kicker">{t(p.label)}</span><MediaPlayer asset={a} es={es} preview={mediaPreview}/><h3>{t(a.title)}</h3><p>{t(p.role)}</p><Link className="ed-textlink" to={projectPath(id)+(mediaPreview?'?media-preview=1':'')}>{es?'Ver caso de estudio':'Explore case study'} <ArrowUpRight size={15}/></Link></article>})}</div>
      </section>}
      {(home||isAbout) && <section id="about" className="ed-section ed-about ed-home-about" aria-labelledby="about-title">
        <div className={'ed-about-grid'+(!film.src&&!mediaPreview?' ed-about-no-film':'')}>
          <div className="ed-about-copy">
            <h2 id="about-title">{es?'Acerca de mí':'About me'}<span>.</span></h2>
            <p className="ed-about-lead">{es?'Me gusta entender cómo funcionan las cosas y descubrir cómo podrían funcionar mejor. Mi trayectoria abarca el desarrollo de productos, la estrategia comercial, la producción creativa y la inteligencia artificial.':'I like understanding how things work and exploring how they could work better. My background spans product development, business strategy, creative production and artificial intelligence.'}</p>
            <p>{es?'He trabajado directamente con clientes, definido productos de software empresarial y explorado nuevas formas de integrar la IA en procesos reales. Disfruto conectar perspectivas distintas, aprender de las personas con las que trabajo y transformar problemas complejos en soluciones útiles.':'I have worked directly with clients, shaped enterprise software products and explored new ways to integrate AI into real workflows. I enjoy connecting different perspectives, learning from the people I work with and turning complex problems into useful solutions.'}</p>
            <p>{es?'Busco contribuir a equipos de tecnología que construyen productos de IA, implementan soluciones con clientes o transforman procesos creativos. Me motiva seguir aprendiendo y aportar desde la estrategia hasta la entrega.':'I am looking to contribute to technology teams building AI products, deploying solutions with customers or transforming creative workflows. I value continuous learning and contributing from strategy through delivery.'}</p>
            {home&&<Link className="ed-secondary" to="/about">{es?'Conoce mi trayectoria':'Explore my background'} <ArrowUpRight size={16}/></Link>}
          </div>
          {(film.src||mediaPreview)&&<figure className="ed-about-film">
            {film.src ? <video controls preload="metadata" playsInline poster={film.poster} src={film.src}>{film.captions&&<track kind="captions" src={film.captions} srcLang="en" label="English"/>}{es?'Tu navegador no admite video.':'Your browser does not support video.'}</video> : <div className="ed-about-film-placeholder"><span>{es?'VIDEO PERSONAL':'PERSONAL FILM'}</span><p>{es?'Próximamente':'Coming soon'}</p></div>}
            <figcaption>{es?'Una mirada a mi trayectoria, mi curiosidad y mi forma de trabajar.':'A closer look at my background, curiosity and approach to work.'}</figcaption>
          </figure>}
        </div>
        {isAbout&&<><div id="experience" className="ed-history">{history.map((item,i)=><article key={i}><span className="ed-year">{item.year}</span><div><h3>{item.company}</h3><p>{item.role}</p><p>{item.description}</p></div></article>)}</div><Link className="ed-secondary" to="/resume">{es?'Experiencia completa y CV':'Full experience and résumé'} <Download size={16}/></Link></>}
      </section>}
      {(home || workIndex) && <section id="work" className="ed-section ed-work" aria-labelledby="work-title">
        <div className="ed-section-heading"><div><span className="ed-kicker">{es?'PORTAFOLIO':'PORTFOLIO'}</span><h2 id="work-title">{es?'Proyectos seleccionados.':'Selected work.'}</h2><p className="ed-work-intro">{es?'Tres áreas conectadas por una misma forma de trabajar: entender al cliente, definir la oportunidad y asumir la responsabilidad de ejecutar.':'Three disciplines connected by one approach: understand the customer, define the opportunity and own execution.'}</p></div></div>
        <div className="ed-area-cards">{groups.map(g=><article key={g.id} className={'ed-area-card ed-area-'+g.id}><h3><Link to={'/work/'+g.id}>{t(g.title)} <ArrowUpRight size={22}/></Link></h3><p>{t(g.description)}</p><ul>{g.items.map(id=>{const p=projects.find(p=>p.id===id)!;return <li key={id}><Link to={projectPath(id)}>{t(p.name)} <ArrowUpRight size={13}/></Link></li>})}</ul><Link className="ed-secondary" to={'/work/'+g.id}>{es?'Explorar área':'Explore area'} <ArrowUpRight size={15}/></Link><Link className="ed-textlink" to={'/resume/'+g.track}>{es?'CV para esta área':'Role-focused résumé'} <ArrowUpRight size={14}/></Link></article>)}</div>
      </section>}
      {(group||project) && <section className="ed-section ed-detail-page">
        <div className="ed-breadcrumb"><Link to="/">{es?'Inicio':'Home'}</Link><span>/</span><Link to="/work">{es?'Proyectos':'Work'}</Link>{projectGroup&&<><span>/</span><Link to={'/work/'+projectGroup.id}>{t(projectGroup.title)}</Link></>}</div>
        <header className="ed-page-heading"><span className="ed-kicker">{project? t(project.label):es?'ÁREA DE TRABAJO':'WORK AREA'}</span><h1>{project?t(project.name):t(group!.title)}<span>.</span></h1><p>{project?t(project.summary):t(group!.description)}</p>{(group||projectGroup)&&<Link className="ed-secondary" to={'/resume/'+(group||projectGroup)!.track}>{es?'Ver CV de esta área':'View role-focused résumé'} <ArrowUpRight size={15}/></Link>}</header>
          <div className="ed-project-list">{(project ? [project] : group!.items.map(id=>projects.find(p=>p.id===id)!)).map(p=><article key={p.id} id={p.id} className={'ed-project ed-project-wide'+(p.id==='ai-marketing'?' ed-featured-project':'')}>
            <div className="ed-project-overview"><div className="ed-project-top"><span className="ed-kicker">{t(p.label)}</span><span className="ed-year">{p.year==='Ongoing'?(es?'En curso':'Ongoing'):p.year}</span></div><h3>{project ? (es?'Descripción del proyecto':'Project overview') : <Link to={projectPath(p.id)}>{t(p.name)} <ArrowUpRight size={18}/></Link>}</h3><p className="ed-project-summary">{t(p.summary)}</p><div className="ed-evidence">{t(p.metric)}</div><span className="ed-status">{t(p.status)}</span>{!project && <Link className="ed-textlink" to={projectPath(p.id)}>{es?'Ver proyecto completo':'View full project'} <ArrowUpRight size={14}/></Link>}<div className="ed-role"><span className="ed-kicker">{es?'MI RESPONSABILIDAD':'MY RESPONSIBILITY'}</span><p>{t(p.role)}</p></div></div>
            <div className="ed-project-scope"><span className="ed-kicker">{es?'ALCANCE ACTUAL':'CURRENT SCOPE'}</span><ul>{scope[p.id].current.map(c=><li key={c[0]}>{t(c)}</li>)}</ul><span className="ed-kicker">{es?'DIRECCIÓN Y ALCANCE FUTURO':'DIRECTION & FUTURE SCOPE'}</span><p>{t(scope[p.id].direction)}</p></div>
            {project && (projectMedia[p.id]||[]).some(a=>a.src||mediaPreview)&&<div className="ed-project-media"><span className="ed-kicker">{es?'DEMOSTRACIONES Y EVIDENCIA VISUAL':'DEMOS & VISUAL EVIDENCE'}</span>{(projectMedia[p.id]||[]).map(a=><MediaPlayer key={a.id} asset={a} es={es} preview={mediaPreview}/>)}</div>}
            <details open={project ? true : undefined}><summary>{es?'Decisiones y evidencia':'Decisions & evidence'} <ArrowUpRight size={15}/></summary><dl><dt>{es?'Decisiones':'Decisions'}</dt><dd>{t(p.decisions)}</dd><dt>{es?'Evidencia':'Evidence'}</dt><dd>{t(p.evidence)}</dd></dl></details>
          </article>)}</div>
        <nav className="ed-other-areas" aria-label={es?'Más proyectos':'More work'}><span className="ed-kicker">{es?'EXPLORAR MÁS':'EXPLORE MORE'}</span>{groups.filter(g=>g.id!==group?.id&&g.id!==projectGroup?.id).map(g=><Link key={g.id} to={'/work/'+g.id}>{t(g.title)} <ArrowUpRight size={16}/></Link>)}</nav>
      </section>}
      
      {(home||isNotes) && <section id="notes" className="ed-section" aria-labelledby="notes-title">
        <div className="ed-section-heading"><div><span className="ed-kicker">{es?'APRENDIZAJES':'FIELD NOTES'}</span><h2 id="notes-title">{es?'Notas y experimentos':'Notes & experiments'}<span>.</span></h2></div></div>
        <div className="ed-notes">{notes.map(n=><article key={n.target}><span className="ed-kicker">{t(n.topic)}</span><h3>{t(n.title)}</h3><p>{t(n.body)}</p><Link className="ed-textlink" to={projectPath(n.target)}>{es?'Proyecto relacionado':'Related project'} <ArrowUpRight size={14}/></Link></article>)}</div>
      </section>}
      
      {unknown && <section className="ed-section"><h2>{es?'Página no encontrada':'Page not found'}</h2><Link to="/work" className="ed-secondary">{es?'Ver proyectos':'Explore work'}</Link></section>}
      <section className="ed-section ed-contact" id="contact" aria-labelledby="contact-title"><span className="ed-kicker">{es?'CONTACTO':'CONTACT'}</span><h2 id="contact-title">{es?'Hablemos':'Let’s talk'}<span>.</span></h2><p>{es?'Abierto a puestos de implementación de IA, producto, soluciones empresariales y tecnología creativa. Base en México · Remoto internacional · Abierto a conversar sobre reubicación.':'Open to roles in AI deployment, product, enterprise solutions and creative technology. Based in Mexico · International remote opportunities · Open to discussing relocation.'}</p><div className="ed-contact-links"><a href={'mailto:'+profile.email}>{profile.email} <ArrowUpRight size={16}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a></div></section>
    </main>
    <footer className="ed-footer"><span>© 2026 Ulises Frías</span><a href="#top">{es?'Volver arriba':'Back to top'} ↑</a></footer>
  </div>;
}
