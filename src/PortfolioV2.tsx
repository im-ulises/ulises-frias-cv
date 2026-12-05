import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { experience, experienceEs, profile } from './data/profile';
import './portfolio-v2.css';

type Language = 'en' | 'es';
type Props = { language: Language; setLanguage: (language: Language) => void };
type Category = 'all' | 'creative' | 'product' | 'ai';
type Copy = [string, string];
type Project = { id: string; name: Copy; label: Copy; tags: Category[]; year: string; summary: Copy; role: Copy; decisions: Copy; evidence: Copy; status: Copy; metric: Copy };
const projects: Project[] = [
  {id:'evo', name:['EVO Studios / Big Media','EVO Studios / Big Media'],label:['Creative business · client work','Negocio creativo · clientes'],tags:['creative','ai'],year:'2017–present',
    summary:['Building a creative business and delivering advertising, production and AI-assisted workflows for clients.','Construir un negocio creativo y entregar publicidad, producción y flujos asistidos por IA para clientes.'],
    role:['Co-founder at EVO Studios; client discovery, commercial scoping, creative direction and delivery. AI and creative technology work for Big Media.','Cofundador de EVO Studios: descubrimiento, alcance comercial, dirección creativa y entrega. Trabajo de IA y tecnología creativa para Big Media.'],
    decisions:['Start with the client brief and production constraints; use AI where it improves the workflow, not as a substitute for creative judgment.','Partir del brief y las restricciones de producción; usar IA donde mejora el flujo, no como sustituto del criterio creativo.'],
    evidence:['Client-facing commercial production and creative delivery. Campaign visuals will be added when approved for public use.','Producción comercial y entrega creativa para clientes. Se añadirán materiales de campañas autorizados para publicación.'],
    status:['Ongoing client work','Trabajo con clientes en curso'],metric:['2017 · EVO co-founded','2017 · Cofundación de EVO']},
  {id:'bosur',name:['BOSUR','BOSUR'],label:['Enterprise software · implementation','Software empresarial · implementación'],tags:['product','ai'],year:'2026',
    summary:['Turning a distributed industrial food-service operation into a structured, tablet-first software platform.','Convertir una operación de comedores industriales distribuida en una plataforma estructurada para tablets.'],
    role:['Customer discovery, commercial scoping, workflow mapping, product definition and implementation coordination.','Descubrimiento con clientes, alcance comercial, mapeo de procesos, definición de producto y coordinación de implementación.'],
    decisions:['Consolidate paper-based and compliance workflows into modules; plan structured data, audit evidence, alerts, temperature monitoring and a future AI layer.','Consolidar procesos documentales y de cumplimiento en módulos; planear datos estructurados, evidencia de auditoría, alertas, monitoreo de temperatura y una futura capa de IA.'],
    evidence:['33 operational and compliance forms mapped into approximately 8 modules and 18–20 workflows. These are scope figures, not measured customer ROI.','33 formatos operativos y de cumplimiento mapeados en aproximadamente 8 módulos y 18–20 flujos. Son cifras de alcance, no de ROI medido.'],
    status:['Contracted implementation in progress; AI layer planned','Implementación contratada en curso; capa de IA planeada'],metric:['33 forms · ~8 modules','33 formatos · ~8 módulos']},
  {id:'ai-marketing',name:['AI marketing assistant','Asistente de marketing con IA'],label:['Product · private pilot','Producto · piloto privado'],tags:['product','ai','creative'],year:'2026',
    summary:['An agent-based marketing product for small businesses, connecting business research, brand context and marketing workflows.','Un producto de marketing basado en agentes para pymes, que conecta investigación, contexto de marca y flujos de marketing.'],
    role:['Founder-led product strategy, onboarding design, prioritization and AI-assisted development coordination.','Estrategia de producto, diseño de onboarding, priorización y coordinación de desarrollo asistido por IA.'],
    decisions:['Ground marketing recommendations in business and brand context; keep research, strategy and execution connected in a single product experience.','Fundamentar recomendaciones en el contexto del negocio y la marca; conectar investigación, estrategia y ejecución en una sola experiencia.'],
    evidence:['Private pilot and product iteration. No confirmed paid adoption or customer growth metrics are claimed.','Piloto privado e iteración de producto. No se afirma adopción pagada ni métricas de crecimiento de clientes.'],
    status:['Private pilot','Piloto privado'],metric:['Private pilot · product discovery','Piloto privado · discovery']},
  {id:'crobi',name:['Governed AI agent systems','Sistemas agénticos con controles'],label:['Independent R&D · automation','I+D independiente · automatización'],tags:['ai','product'],year:'2026',
    summary:['Exploring how multiple AI agents can coordinate development and tool execution while preserving human control.','Explorar cómo múltiples agentes de IA coordinan desarrollo y ejecución de herramientas conservando el control humano.'],
    role:['System direction, workflow design, prioritization and AI-assisted development of prototypes and integrations.','Dirección del sistema, diseño de flujos, priorización y desarrollo asistido por IA de prototipos e integraciones.'],
    decisions:['Use explicit permissions, approval boundaries and traceable execution; separate agent proposals from authorized actions.','Usar permisos explícitos, límites de aprobación y ejecución trazable; separar las propuestas de agentes de las acciones autorizadas.'],
    evidence:['Research in orchestration, APIs, MCP and human approvals. Private technical details and source code are not disclosed here.','Investigación en orquestación, APIs, MCP y aprobaciones humanas. No se publican detalles técnicos privados ni código fuente.'],
    status:['Independent R&D · not a commercial deployment','I+D independiente · no es implementación comercial'],metric:['APIs · MCP · human oversight','APIs · MCP · control humano']},
  {id:'campus',name:['EVO AI Campus','EVO AI Campus'],label:['Education · AI adoption','Educación · adopción de IA'],tags:['ai','creative'],year:'2026',
    summary:['Making generative AI workflows accessible to business owners through a paid live workshop, Cinematic AI.','Hacer accesibles los flujos de IA generativa a dueños de negocio mediante un taller presencial pagado, Cinematic AI.'],
    role:['Workshop design and practical AI enablement through EVO Studios.','Diseño de talleres y capacitación aplicada en IA mediante EVO Studios.'],
    decisions:['Focus on usable workflows and examples rather than abstract descriptions of technology.','Priorizar flujos utilizables y ejemplos en lugar de descripciones abstractas de tecnología.'],
    evidence:['40 business owners attended the session in Ciudad Juárez.','40 dueños de negocio asistieron a la sesión en Ciudad Juárez.'],
    status:['Workshop delivered','Taller impartido'],metric:['40 business owners','40 dueños de negocio']},
];

const notes: { title: Copy; body: Copy; topic: Copy; target: string }[] = [
  {title:['Scope before automation','Definir el alcance antes de automatizar'],body:['The BOSUR project began with mapping 33 forms, not choosing an AI model. Understanding the operation makes it possible to decide what should be digitized, automated or left under human control.','BOSUR comenzó con el mapeo de 33 formatos, no con la elección de un modelo de IA. Entender la operación permite decidir qué digitalizar, automatizar o mantener bajo control humano.'],topic:['Enterprise product','Producto empresarial'],target:'bosur'},
  {title:['Control is a product feature','El control es una función del producto'],body:['In agent workflows, proposing an action and authorizing it are distinct steps. Permissions, human approval and traceability belong in the workflow itself.','En flujos de agentes, proponer una acción y autorizarla son pasos distintos. Los permisos, la aprobación humana y la trazabilidad forman parte del propio flujo.'],topic:['Agent systems','Sistemas agénticos'],target:'crobi'},
  {title:['Context before content','Contexto antes que contenido'],body:['The marketing assistant pilot explores a simple premise: business research and brand context should inform the work before content is generated.','El piloto del asistente de marketing explora una premisa: investigar el negocio y entender la marca antes de generar contenido.'],topic:['AI product','Producto IA'],target:'ai-marketing'},
];

const film = { src: import.meta.env.VITE_INTRO_VIDEO_URL as string | undefined, poster: import.meta.env.VITE_INTRO_VIDEO_POSTER as string | undefined, captions: import.meta.env.VITE_INTRO_VIDEO_CAPTIONS as string | undefined };

export default function PortfolioV2({language,setLanguage}:Props) {
  const es = language === 'es';
  const t = (c: Copy) => c[es ? 1 : 0];
  const [menu,setMenu] = useState(false);
  const [filter,setFilter] = useState<Category>('all');
  const [expanded,setExpanded] = useState<string[]>([]);
  const links = [['work',es?'Proyectos':'Work'],['notes',es?'Notas':'Notes'],['about',es?'Acerca de':'About'],['contact',es?'Contacto':'Contact']];
  const filters: [Category,string][] = [['all',es?'Todos':'All'],['creative',es?'Creatividad':'Creative'],['product',es?'Producto':'Product'],['ai','AI']];
  const showProject = (id:string) => {
    setFilter('all'); setExpanded(prev=>prev.includes(id)?prev:[...prev,id]);
    requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'})));
  };
  const history = es ? experienceEs : experience;
  return <div className="editorial-site" id="top">
    <header className="ed-header">
      <a href="#top" className="ed-brand">Ulises Frías<span>.</span></a>
      <button type="button" className="ed-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="ed-nav" aria-label={es?'Menú':'Menu'}>{menu?<X size={21}/>:<Menu size={21}/>}</button>
      <nav id="ed-nav" className={menu?'is-open':''} aria-label={es?'Navegación principal':'Main navigation'}>{links.map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}<Link to="/resume" onClick={()=>setMenu(false)}>{es?'CV':'Résumé'} <ArrowUpRight size={13}/></Link></nav>
      <div className="ed-language" aria-label={es?'Idioma':'Language'}><button type="button" aria-pressed={!es} onClick={()=>setLanguage('en')}>EN</button><span>/</span><button type="button" aria-pressed={es} onClick={()=>setLanguage('es')}>ES</button></div>
    </header>
    <main className="ed-main">
      <section className="ed-hero" aria-labelledby="hero-title">
        <div className="ed-kicker"><span className="ed-dot"/> {es?'MÉXICO / EMPRENDEDOR':'MEXICO / ENTREPRENEUR'}</div>
        <h1 id="hero-title">{es?'Fundador.':'Founder.'}<br/>{es?'Estratega.':'Strategist.'}<br/><em>{es?'Constructor.':'Builder.'}</em></h1>
        <p className="ed-intro">{es?'Construyo en la intersección de la inteligencia artificial, los negocios y la creatividad. Emprendedor desde los 15 años y cofundador de EVO Studios.':'I build at the intersection of artificial intelligence, business and creativity. Entrepreneur since 15 and co-founder of EVO Studios.'}</p>
        <div className="ed-hero-links"><a href="#work" className="ed-primary">{es?'Explorar proyectos':'Explore my work'} <ArrowDown size={17}/></a><Link to="/resume" className="ed-secondary">{es?'Ver CV':'View résumé'} <ArrowUpRight size={17}/></Link></div>
      </section>
      <section className="ed-film" aria-labelledby="film-title">
        <div className="ed-film-meta"><span className="ed-kicker">{es?'PELÍCULA PERSONAL':'PERSONAL FILM'}</span><h2 id="film-title">Always Building<span>.</span></h2><p>{es?'Una breve historia sobre construir empresas, crear y trabajar con IA.':'A short story about building businesses, creating and working with AI.'}</p></div>
        {film.src ? <video controls preload="metadata" playsInline poster={film.poster} src={film.src}>{film.captions&&<track kind="captions" src={film.captions} srcLang="en" label="English"/>}{es?'Tu navegador no admite video.':'Your browser does not support video.'}</video> : <div className="ed-film-pending"><span>{es?'EN PREPARACIÓN':'IN PREPARATION'}</span><span>{es?'El cortometraje se publicará aquí cuando esté terminado.':'The short film will be added here when it is finished.'}</span></div>}
      </section>
      <section id="work" className="ed-section" aria-labelledby="work-title">
        <div className="ed-section-heading"><div><span className="ed-kicker">01 / {es?'PORTAFOLIO':'PORTFOLIO'}</span><h2 id="work-title">{es?'Proyectos seleccionados':'Selected work'}<span>.</span></h2></div><div className="ed-filters" role="group" aria-label={es?'Filtrar proyectos':'Filter work'}>{filters.map(([key,label])=><button key={key} type="button" onClick={()=>setFilter(key)} aria-pressed={filter===key}>{label}</button>)}</div></div>
        <div className="ed-projects">{projects.filter(p=>filter==='all'||p.tags.includes(filter)).map((p)=><article key={p.id} id={p.id} className="ed-project">
          <div className="ed-project-top"><span className="ed-kicker">{t(p.label)}</span><span className="ed-year">{p.year}</span></div>
          <h3>{t(p.name)}</h3><p>{t(p.summary)}</p><div className="ed-evidence">{t(p.metric)}</div><span className="ed-status">{t(p.status)}</span>
          <details open={expanded.includes(p.id)} onToggle={e=>{const open=e.currentTarget.open;setExpanded(prev=>open?(prev.includes(p.id)?prev:[...prev,p.id]):prev.filter(id=>id!==p.id));}}>
            <summary>{es?'Ver caso de estudio':'Read case study'} <ArrowUpRight size={15}/></summary>
            <dl><dt>{es?'Mi rol':'My role'}</dt><dd>{t(p.role)}</dd><dt>{es?'Decisiones':'Decisions'}</dt><dd>{t(p.decisions)}</dd><dt>{es?'Evidencia':'Evidence'}</dt><dd>{t(p.evidence)}</dd></dl>
          </details>
        </article>)}</div>
      </section>
      <section id="notes" className="ed-section" aria-labelledby="notes-title">
        <div className="ed-section-heading"><div><span className="ed-kicker">02 / {es?'APRENDIZAJES':'FIELD NOTES'}</span><h2 id="notes-title">{es?'Notas y experimentos':'Notes & experiments'}<span>.</span></h2></div></div>
        <div className="ed-notes">{notes.map((n,i)=><article key={n.target}><span className="ed-kicker">0{i+1} / {t(n.topic)}</span><h3>{t(n.title)}</h3><p>{t(n.body)}</p><button className="ed-textlink" type="button" onClick={()=>showProject(n.target)}>{es?'Proyecto relacionado':'Related project'} <ArrowUpRight size={14}/></button></article>)}</div>
      </section>
      <section id="about" className="ed-section ed-about" aria-labelledby="about-title">
        <div className="ed-section-heading"><div><span className="ed-kicker">03 / {es?'TRAYECTORIA':'BACKGROUND'}</span><h2 id="about-title">{es?'Acerca de mí':'About me'}<span>.</span></h2></div></div>
        <p className="ed-about-lead">{es?'Mi trayectoria empezó en la producción creativa y el emprendimiento. Hoy conecto las necesidades de clientes y negocios con la estrategia, el desarrollo de productos y la IA aplicada.':'My background started in creative production and entrepreneurship. Today I connect customer and business needs with strategy, product development and applied AI.'}</p>
        <div id="experience" className="ed-history">{history.map((item,i)=><article key={i}><span className="ed-year">{item.year}</span><div><h3>{item.company}</h3><p>{item.role}</p><p>{item.description}</p></div></article>)}</div>
        <Link className="ed-secondary" to="/resume">{es?'Experiencia completa y CV':'Full experience and résumé'} <Download size={16}/></Link>
      </section>
      <section className="ed-section ed-contact" id="contact" aria-labelledby="contact-title"><span className="ed-kicker">04 / {es?'CONTACTO':'CONTACT'}</span><h2 id="contact-title">{es?'Hablemos':'Let’s talk'}<span>.</span></h2><p>{es?'Abierto a conversar sobre productos, negocios, creatividad e IA.':'Open to conversations about products, business, creativity and AI.'}</p><div className="ed-contact-links"><a href={'mailto:'+profile.email}>{profile.email} <ArrowUpRight size={16}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a></div></section>
    </main>
    <footer className="ed-footer"><span>© 2026 Ulises Frías</span><a href="#top">{es?'Volver arriba':'Back to top'} ↑</a></footer>
  </div>;
}
