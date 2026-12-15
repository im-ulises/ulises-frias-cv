import { createContext, useContext, useEffect, useState } from 'react';
import PortfolioV2 from './PortfolioV2';
import { ArrowDownRight, ArrowUpRight, Check, Download, Mail, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { experience, experienceEs, profile, signals, signalsEs, skills, skillsEs } from './data/profile';

type Language = 'en' | 'es';
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({ language: 'en', setLanguage: () => undefined });
const useLanguage = () => useContext(LanguageContext);

function Header() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const location = useLocation();
  const onHome = location.pathname === '/';
  const links = onHome
    ? [['/work', language === 'en' ? 'Work' : 'Trabajo'], ['/work/products', language === 'en' ? 'AI Products' : 'Productos IA'], ['/about', language === 'en' ? 'Experience' : 'Experiencia']]
    : [['/', language === 'en' ? 'Home' : 'Inicio'], ['/work', language === 'en' ? 'Work' : 'Trabajo'], ['/about', language === 'en' ? 'About' : 'Acerca de']];

  return <>
    <style>{`
      .header-right { display:flex; align-items:center; gap:22px; }
      .availability-pill {
        position:relative; display:inline-flex; align-items:center; gap:9px; min-height:36px; padding:0 13px;
        border:1px solid rgba(17,17,17,.16); border-radius:999px; background:rgba(244,243,239,.72);
        color:#292a27; font-size:10px; font-weight:600; letter-spacing:.09em; white-space:nowrap;
        backdrop-filter:blur(12px); transition:border-color .25s ease, background .25s ease, transform .25s ease;
        animation:availability-enter .65s cubic-bezier(.22,1,.36,1) .25s both;
      }
      .availability-pill:hover { border-color:rgba(17,17,17,.34); background:rgba(255,255,255,.48); transform:translateY(-1px); }
      .availability-light { position:relative; width:8px; height:8px; flex:0 0 8px; border-radius:50%; background:#23c968; box-shadow:0 0 0 1px rgba(35,201,104,.18), 0 0 8px rgba(35,201,104,.55); }
      .availability-light::after { content:''; position:absolute; inset:-5px; border:1px solid rgba(35,201,104,.5); border-radius:50%; animation:availability-pulse 2.2s cubic-bezier(.2,.7,.2,1) infinite; }
      .language-toggle { display:flex; align-items:center; gap:5px; font-size:10px; letter-spacing:.08em; color:#6f706d; white-space:nowrap; }
      .language-toggle button { border:0; background:transparent; padding:4px 2px; font-size:10px; letter-spacing:.08em; color:#6f706d; cursor:pointer; }
      .language-toggle button.active { color:#111; font-weight:600; }
      .hero-portrait { margin:0 0 28px; }
      .hero-portrait img { display:block; width:100%; height:auto; aspect-ratio:16/9; object-fit:cover; object-position:center 42%; filter:grayscale(100%); }
      .hero-portrait figcaption { font-size:9px; letter-spacing:.1em; color:#6f706d; margin-top:8px; }
      .resume-bullets { list-style:none; padding:0; margin:9px 0 0; display:flex; flex-direction:column; gap:4px; }
      .resume-bullets li { position:relative; padding-left:12px; font-size:10px; line-height:1.35; color:#555652; }
      .resume-bullets li::before { content:'–'; position:absolute; left:0; color:#1769ff; }
      .resume-signal-label { display:block; font-size:8px; letter-spacing:.1em; color:#7b7c78; margin-bottom:5px; }
      .resume-selected .resume-item h3 { margin-bottom:4px; }
      .resume-selected .resume-work-title { color:#111; font-weight:500; margin-bottom:7px; }
      .resume-selected .resume-work-body { font-size:10px; line-height:1.35; color:#555652; }
      .resume-selected .resume-bullets { margin-top:7px; }
      .resume-earlier { border-top:1px solid #111; margin-top:28px; padding-top:15px; }
      .resume-earlier-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:28px; }
      .resume-earlier-item { border-top:1px solid #d7d5ce; padding-top:10px; }
      .resume-earlier-item h3 { font-size:14px; font-weight:500; margin:0 0 3px; }
      .resume-earlier-item .resume-role { font-size:10px; color:#111; margin:0 0 6px; }
      .resume-earlier-item p { font-size:10px; line-height:1.35; color:#6f706d; margin:0; }
      .resume-skills-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; }
      .resume-skill-group h3 { font-size:9px; letter-spacing:.1em; margin:0 0 6px; }
      .resume-skill-group p { font-size:10px; line-height:1.45; color:#555652; }
      @keyframes availability-enter { from { opacity:0; transform:translateY(-7px) scale(.97); filter:blur(3px); } to { opacity:1; transform:translateY(0) scale(1); filter:blur(0); } }
      @keyframes availability-pulse { 0% { opacity:.8; transform:scale(.55); } 65%,100% { opacity:0; transform:scale(1.45); } }
      @media (max-width:980px) and (min-width:761px) { .availability-pill { padding:0 10px; } .availability-label { display:none; } }
      @media (max-width:760px) {
        .header-right { gap:10px; } .availability-pill { min-height:32px; padding:0 10px; font-size:9px; } .availability-label { display:inline; }
        .resume-earlier-grid,.resume-skills-grid { grid-template-columns:1fr; gap:16px; }
      }
      @media (max-width:430px) { .availability-pill { padding:0 9px; } .availability-label { display:none; } }
      @media print {
        @page { size:A4; margin:10mm 11mm; }
        body { background:#fff !important; }
        .site-header,.resume-actions { display:none !important; }
        .resume-page { max-width:none !important; min-height:0 !important; padding:0 !important; margin:0 !important; background:#fff !important; }
        .resume-header h1 { font-size:42px !important; margin:10px 0 5px !important; }
        .resume-position { font-size:10px !important; margin:0 !important; }
        .resume-contact { font-size:8.8px !important; line-height:1.42 !important; }
        .resume-rule { margin:14px 0 10px !important; }
        .resume-summary { grid-template-columns:21% 1fr !important; gap:12px !important; }
        .resume-summary p { font-size:10.5px !important; line-height:1.2 !important; max-width:none !important; }
        .resume-columns { grid-template-columns:1fr 1fr !important; gap:22px !important; margin-top:18px !important; }
        .resume-page h2 { font-size:7.5px !important; margin-bottom:7px !important; }
        .resume-item { padding:7px 0 8px !important; break-inside:avoid; }
        .resume-item h3 { font-size:12px !important; margin-bottom:2px !important; }
        .resume-item p,.resume-selected .resume-work-body { font-size:8.8px !important; line-height:1.28 !important; }
        .resume-signal-label,.resume-date { font-size:6.7px !important; margin-bottom:4px !important; }
        .resume-bullets { gap:2px !important; margin-top:4px !important; }
        .resume-bullets li { font-size:8.3px !important; line-height:1.22 !important; padding-left:9px !important; }
        .resume-earlier { margin-top:12px !important; padding-top:7px !important; }
        .resume-earlier-grid { gap:14px !important; }
        .resume-earlier-item { padding-top:6px !important; break-inside:avoid; }
        .resume-earlier-item h3 { font-size:9.5px !important; }
        .resume-earlier-item .resume-role,.resume-earlier-item p { font-size:8.3px !important; line-height:1.22 !important; }
        .resume-skills { margin-top:12px !important; padding-top:7px !important; }
        .resume-skills-grid { grid-template-columns:repeat(4,1fr) !important; gap:10px !important; }
        .resume-skill-group h3 { font-size:8px !important; margin-bottom:3px !important; }
        .resume-skill-group p { font-size:8px !important; line-height:1.28 !important; }
      }
      @media (prefers-reduced-motion: reduce) { .availability-pill { animation:none; } .availability-light::after { animation:none; opacity:.35; } }
    `}</style>
    <header className="site-header">
      <Link className="wordmark" to="/" onClick={() => setOpen(false)}>ULISES FRÍAS<span className="dot">.</span></Link>
      <div className="header-right">
        <nav className={open ? 'nav open' : 'nav'}>
          {links.map(([href, label]) => href.startsWith('#')
            ? <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
            : <Link key={href} to={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12}/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={12}/></a>
          <Link className="nav-cv" to="/resume" onClick={() => setOpen(false)}>{language === 'en' ? 'View CV' : 'Ver CV'} <Download size={13}/></Link>
          <a href={`mailto:${profile.email}`} onClick={() => setOpen(false)}>{language === 'en' ? 'Contact' : 'Contacto'} <ArrowUpRight size={12}/></a>
        </nav>
        <a className="availability-pill" href={onHome ? '#contact' : '/#contact'} aria-label={language === 'en' ? 'Available for work — go to contact section' : 'Disponible para trabajar — ir a contacto'}>
          <span className="availability-light" aria-hidden="true" />
          <span className="availability-label">{language === 'en' ? 'AVAILABLE FOR WORK' : 'DISPONIBLE PARA TRABAJAR'}</span>
        </a>
        <div className="language-toggle" aria-label={language === 'en' ? 'Language selector' : 'Selector de idioma'}><button className={language === 'en' ? 'active' : ''} onClick={() => setLanguage('en')} aria-pressed={language === 'en'}>EN</button><span>/</span><button className={language === 'es' ? 'active' : ''} onClick={() => setLanguage('es')} aria-pressed={language === 'es'}>ES</button></div>
        <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
    </header>
  </>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-line" />{children}</p>;
}

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function Home() {
  const { language } = useLanguage();
  const es = language === 'es';
  const displayedSignals = es ? signalsEs : signals;
  const displayedExperience = es ? experienceEs : experience;
  const displayedSkills = es ? skillsEs : skills;

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('is-visible')), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return <>
    <Header />
    <main>
      <section className="hero section-pad" aria-labelledby="hero-title">
        <div className="hero-meta"><Eyebrow>{es ? 'PRODUCTO · ESTRATEGIA · TECNOLOGÍA' : 'PRODUCT · STRATEGY · TECHNOLOGY'}</Eyebrow></div>
        <div className="hero-grid">
          <h1 id="hero-title">{es ? <>Convierto <em>problemas de negocio</em> en productos, campañas y soluciones con IA.</> : <>I turn <em>business problems</em> into products, campaigns, and AI-powered solutions.</>}</h1>
          <div className="hero-aside">
            <figure className="hero-portrait"><img src="/ulises-portrait.jpg" alt="Ulises Frías" loading="eager" width="1600" height="900" /><figcaption>{es ? 'ULISES FRÍAS / AI DEPLOYMENT' : 'ULISES FRÍAS / AI DEPLOYMENT'}</figcaption></figure>
            <p className="hero-kicker">{es ? <>Estrategia · Producto<br/>Tecnología</> : <>Strategy · Product<br/>Technology</>}</p>
            <p className="hero-copy">{es ? 'Cofundador de Evo Studios. Combino estrategia creativa, venta a empresas, desarrollo de producto e implementación de IA.' : 'Evo Studios co-founder combining creative strategy, enterprise sales, product development and applied AI.'}</p>
            <p className="hero-copy">{es ? 'De campañas y clientes a software empresarial y agentes: identifico el problema, diseño la solución, coordino su construcción y respondo por la entrega.' : 'From client campaigns to enterprise software and AI agents, I identify the problem, shape the solution, coordinate the build and own delivery.'}</p>
          </div>
        </div>
        <div className="hero-footer">
          <p>{es ? 'Inglés / Español' : profile.location}<br/>{es ? 'Abierto a roles globales de producto IA, estrategia de marca, deployment y growth' : profile.status}</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">{es ? 'Ver trabajo seleccionado' : 'View selected work'} <ArrowDownRight size={16}/></a>
            <Link className="button button-light" to="/resume">{es ? 'Ver / guardar CV' : 'View / save résumé'} <Download size={15}/></Link>
          </div>
        </div>
      </section>

      <section className="proof-strip section-pad" aria-label={es ? 'Resumen de experiencia verificable' : 'Experience highlights'}>
        <div className="proof-tile"><strong>8</strong><span>{es ? 'proyectos de IA seleccionados en distintas etapas' : 'selected AI projects at different development stages'}</span></div>
        <div className="proof-tile"><strong>55+</strong><span>{es ? 'dueños de negocio capacitados en una sesión de IA' : 'business owners taught practical AI workflows in a live session'}</span></div>
        <div className="proof-tile"><strong>2017</strong><span>{es ? 'año en que cofundé Evo Studios' : 'year I co-founded Evo Studios'}</span></div>
      </section>

      <section id="work" className="signals section-pad section-rule" aria-labelledby="signals-title">
        <div className="section-heading"><Eyebrow>{es ? 'TRABAJO SELECCIONADO' : 'SELECTED WORK'}</Eyebrow></div>
        <div className="signals-intro">
          <h2 id="signals-title">{es ? <>Diagnosticar.<br/><span>Entregar.</span><br/>Construir.</> : <>Diagnose.<br/><span>Deliver.</span><br/>Build.</>}</h2>
          <p>{es ? 'Mi trayectoria conecta estrategia comercial, estrategia creativa, venta consultiva, producto e implementación de IA. Estos casos muestran cómo paso de ideas a entregables.' : 'My work spans business strategy, creative strategy, consultative sales, product and AI deployment. These cases show how I turn ideas into deliverables.'}</p>
        </div>
        <div className="signal-list">
          {displayedSignals.map((signal, index) => <Reveal className="signal" key={signal.name}>
            
            <div className="signal-name">{signal.name}<small>{signal.label}</small></div>
            <h3>{signal.title}</h3>
            <p>{signal.body}</p>
            <a className="signal-arrow-link" href={['#bosur-title', '#real-world-title', '#crobi', '#founder-title', '#speaking-title'][index]} aria-label={`${es ? 'Explorar proyecto' : 'Explore project'}: ${signal.name}`}><ArrowUpRight className="signal-arrow" size={20}/></a>
          </Reveal>)}
        </div>
      </section>

      <section className="case-study section-pad section-rule" aria-labelledby="bosur-title">
        <div className="section-heading"><Eyebrow>{es ? 'CASO DESTACADO' : 'FEATURED CASE STUDY'}</Eyebrow></div>
        <div className="case-header">
          <h2 id="bosur-title">BOSUR<span className="dot">.</span></h2>
          <p>{es ? 'De descubrir y vender a implementar software empresarial.' : 'From discovery and sales to enterprise software delivery.'}</p>
        </div>
        <div className="case-layout">
          <div className="case-statement">
            <Eyebrow>{es ? 'IMPLEMENTACIÓN EN CURSO' : 'IMPLEMENTATION IN PROGRESS'}</Eyebrow>
            <p>{es ? 'El trabajo fue convertir una operación industrial basada en formatos, cumplimiento y procesos distribuidos en un alcance técnico coherente para una plataforma futura.' : 'The work was to turn an industrial operation built around forms, compliance and distributed processes into a coherent technical scope for a future platform.'}</p>
            <div className="case-role"><span>{es ? 'ALCANCE' : 'SCOPE'}</span><strong>{es ? 'Discovery con cliente → mapeo de workflows → arquitectura de solución → alcance de implementación' : 'Customer discovery → workflow mapping → solution architecture → implementation scope'}</strong></div>
          </div>
          <div className="architecture">
            <Eyebrow>{es ? 'DE OPERACIÓN A ARQUITECTURA' : 'OPERATION TO ARCHITECTURE'}</Eyebrow>
            <div className="arch-stack">
              {(es ? ['33 formatos fuente', 'Clasificación funcional', '~8 módulos', '~18–20 workflows', 'Experiencia tablet-first', 'Datos · Alertas · IoT', 'Capa agéntica / alcance'] : ['33 source forms', 'Functional classification', '~8 modules', '~18–20 workflows', 'Tablet-first experience', 'Data · Alerts · IoT', 'Agentic layer / scope']).map((item, i) =>
                <div key={item} className={`arch-node node-${i}`}><span>0{i + 1}</span>{item}</div>,
              )}
            </div>
          </div>
        </div>
        <div className="case-bottom">
          <div><Eyebrow>{es ? 'EVIDENCIA' : 'EVIDENCE'}</Eyebrow><p>{es ? '33 formatos operativos y de compliance revisados y clasificados funcionalmente.' : '33 operational and compliance forms reviewed and functionally classified.'}</p></div>
          <div><Eyebrow>{es ? 'SOLUCIÓN PROPUESTA' : 'PROPOSED SOLUTION'}</Eyebrow><p>{es ? 'Arquitectura tablet-first con datos estructurados, evidencia de auditoría, alertas, IoT de temperatura y una capa agéntica.' : 'Tablet-first architecture with structured data, audit evidence, alerts, IoT temperature sensing and an agentic layer.'}</p></div>
          <div className="case-links"><strong>{es ? 'Implementación en curso; las funciones de IA siguen planeadas.' : 'Implementation in progress; AI functionality remains planned.'}</strong></div>
        </div>
      </section>

      <section id="crobi" className="crobi-case section-pad section-rule" aria-labelledby="crobi-title">
        <div className="section-heading"><Eyebrow>{es ? 'CASO TÉCNICO / I+D INDEPENDIENTE' : 'TECHNICAL CASE STUDY / INDEPENDENT R&D'}</Eyebrow></div>
        <div className="crobi-case-grid">
          <div className="crobi-case-intro">
            <span className="crobi-category">{es ? 'SISTEMAS AGÉNTICOS · SEGURIDAD OPERATIVA' : 'AGENTIC SYSTEMS · OPERATIONAL CONTROL'}</span>
            <h2 id="crobi-title">AI <em>Systems.</em></h2>
            <p className="crobi-lede">{es ? 'Construyo la infraestructura para que los agentes puedan ejecutar trabajo sin perder el control humano.' : 'Building the infrastructure for agents to do real work without losing human oversight.'}</p>
            <p className="crobi-description">{es ? 'Proyecto privado de I+D: coordinación de workflows, llamadas a herramientas, memoria, permisos, aprobaciones humanas y trazabilidad. Aquí presento el problema de ingeniería y la arquitectura, no afirmo un despliegue comercial.' : 'Private R&D project: workflow coordination, tool calling, memory, permissions, human approvals and execution tracing. This documents the engineering approach, not a claim of commercial deployment.'}</p>
            <a className="crobi-contact" href={`mailto:${profile.email}?subject=Crobi%20OS%20technical%20walkthrough`}>{es ? 'Solicitar explicación técnica' : 'Request a technical walkthrough'} <ArrowUpRight size={16}/></a>
          </div>
          <div className="crobi-system" aria-label={es ? 'Diagrama conceptual de arquitectura Crobi' : 'Conceptual Crobi architecture diagram'}>
            <div className="crobi-system-label">{es ? 'MODELO DE EJECUCIÓN · CONCEPTUAL' : 'EXECUTION MODEL · CONCEPTUAL'}</div>
            <div className="crobi-system-stage"><small>01</small><div><strong>{es ? 'Intención y contexto' : 'Intent & context'}</strong><span>{es ? 'Usuario · memoria · objetivos' : 'User · memory · goals'}</span></div></div>
            <div className="crobi-system-connector">↓</div>
            <div className="crobi-system-stage"><small>02</small><div><strong>{es ? 'Orquestación de agentes' : 'Agent orchestration'}</strong><span>Python · FastAPI · MCP · APIs</span></div></div>
            <div className="crobi-system-connector">↓</div>
            <div className="crobi-system-stage crobi-gate"><small>03</small><div><strong>{es ? 'Permisos y aprobación humana' : 'Permissions & human approval'}</strong><span>{es ? 'Control antes de ejecutar' : 'Control before execution'}</span></div></div>
            <div className="crobi-system-connector">↓</div>
            <div className="crobi-system-stage"><small>04</small><div><strong>{es ? 'Herramientas y registro' : 'Tools & traceability'}</strong><span>{es ? 'Ejecución · rastro auditable' : 'Execution · auditable trail'}</span></div></div>
          </div>
        </div>
        <div className="crobi-bottom"><span>{es ? 'ESTADO: PROTOTIPO DE I+D · REPOSITORIO PRIVADO' : 'STATUS: R&D PROTOTYPE · PRIVATE REPOSITORY'}</span><span>{es ? 'Sin afirmaciones de adopción comercial' : 'No commercial adoption claimed'}</span></div>
      </section>

      <section className="split-section section-pad section-rule" aria-labelledby="real-world-title">
        <div className="section-heading"><Eyebrow>{es ? 'ENTREGA' : 'DELIVERY'}</Eyebrow></div>
        <div className="split-grid">
          <div className="split-title"><h2 id="real-world-title">{es ? 'IA dentro de trabajo comercial real.' : 'AI inside real commercial work.'}</h2></div>
          <div className="split-copy">
            <p className="lead">{es ? <>Requerimiento <span>→</span> viabilidad <span>→</span> workflow <span>→</span> producción <span>→</span> entrega.</> : <>Requirement <span>→</span> feasibility <span>→</span> workflow <span>→</span> production <span>→</span> delivery.</>}</p>
            <p>{es ? 'Para Big Media, cliente de EVO Studios, trabajo entre contexto comercial, creativo y de producción. El punto de partida no es “usar una herramienta de IA”, sino entender qué necesita la campaña, qué esperan los stakeholders y qué puede ejecutarse de forma realista.' : 'For Big Media, a client of EVO Studios, I work across commercial, creative and production contexts. The starting point is not “use an AI tool”; it is understanding what the campaign needs, what stakeholders expect and what can realistically be executed.'}</p>
            <p>{es ? 'Convierto esos requerimientos en workflows de IA técnicamente viables y trabajo dentro de restricciones reales de producción y deadlines de entrega.' : 'I translate those requirements into technically feasible AI workflows and work within real production constraints and delivery deadlines.'}</p>
          </div>
        </div>
      </section>

      <section className="split-section section-pad section-rule" aria-labelledby="agentic-rd-title">
        <div className="section-heading"><Eyebrow>{es ? 'CONSTRUCCIÓN' : 'BUILD'}</Eyebrow></div>
        <div className="split-grid">
          <div className="split-title"><h2 id="agentic-rd-title">{es ? 'También puedo construir el sistema.' : 'I can build the system, too.'}</h2></div>
          <div className="split-copy">
            <p className="lead">{es ? 'I+D independiente en sistemas agénticos.' : 'Independent R&D in agentic systems.'}</p>
            <p>{es ? 'Estoy construyendo un sistema con Python, FastAPI y APIs REST para coordinar workflows de agentes y ejecución de workers. Conecta herramientas mediante APIs y MCP, mantiene memoria y agrega puntos explícitos de control humano.' : 'I am building a system with Python, FastAPI and REST APIs to coordinate agent workflows and worker execution. It connects tools through APIs and MCP, maintains memory and adds explicit human control points.'}</p>
            <div className="mini-list">
              <span>{es ? 'Orquestación de agentes · ejecución de workers' : 'Agent orchestration · worker execution'}</span>
              <span>{es ? 'Tool calling · APIs · MCP · memoria' : 'Tool calling · APIs · MCP · memory'}</span>
              <span>{es ? 'Aprobaciones humanas · permisos' : 'Human approvals · permissions'}</span>
              <span>{es ? 'Ejecución trazable para trabajo autónomo controlado' : 'Traceable execution for controlled autonomous work'}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="split-section founder section-pad section-rule" aria-labelledby="founder-title">
        <div className="section-heading"><Eyebrow>{es ? 'RESPONSABILIDAD' : 'OWNERSHIP'}</Eyebrow></div>
        <div className="split-grid">
          <div className="split-title"><h2 id="founder-title">{es ? 'Hacerse cargo del cliente.' : 'Own the customer.'}</h2></div>
          <div className="split-copy">
            <p className="lead">{es ? 'Antes de AI deployment, hubo años de discovery, scoping, conversaciones comerciales y entrega.' : 'Before AI deployment, there were years of discovery, scoping, commercial conversations and delivery.'}</p>
            <p>{es ? 'Cofundé Evo Studios como una productora y empresa de publicidad. Durante años trabajé directamente con clientes desde el brief y la conversación comercial hasta el alcance, la ejecución y la entrega. Más adelante, la empresa evolucionó hacia workflows impulsados por IA, implementación y educación.' : 'I co-founded Evo Studios as a production and advertising company. For years I worked directly with customers from brief and commercial conversation through scoping, execution and delivery. The company later evolved toward AI-powered workflows, implementation and education.'}</p>
            <div className="mini-list">
              <span>{es ? 'Discovery con clientes' : 'Customer discovery'}</span>
              <span>{es ? 'Conversaciones comerciales' : 'Commercial conversations'}</span>
              <span>{es ? 'Scoping y viabilidad' : 'Scoping and feasibility'}</span>
              <span>{es ? 'Entrega de punta a punta' : 'End-to-end delivery'}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="speaking section-pad section-rule" aria-labelledby="speaking-title">
        <div className="section-heading"><Eyebrow>{es ? 'ENABLEMENT' : 'ENABLEMENT'}</Eyebrow></div>
        <div className="speaking-grid">
          <h2 id="speaking-title">{es ? <>Hacer la IA <em>utilizable</em> también es deployment.</> : <>Making AI <em>usable</em> is part of deployment.</>}</h2>
          <div>
            <p>{es ? 'Cinematic AI reunió a 55+ dueños de negocio en Ciudad Juárez en una sesión pagada de aproximadamente US$150 por asistente.' : 'Cinematic AI brought 55+ business owners together in Ciudad Juárez for a paid live session at approximately US$150 per attendee.'}</p>
            <p>{es ? 'La sesión se enfocó en workflows prácticos de IA generativa: explicar tecnología emergente de forma suficientemente clara para que otras personas puedan aplicarla.' : 'The session focused on practical generative AI workflows: making emerging technology clear enough for other people to apply it.'}</p>
            <div className="attendee"><strong>55+</strong><span>{es ? <>dueños de negocio<br/>sesión pagada en vivo</> : <>business owners<br/>paid live session</>}</span></div>
          </div>
        </div>
      </section>

      <section id="experience" className="experience section-pad section-rule" aria-labelledby="experience-title">
        <div className="section-heading"><Eyebrow>{es ? 'EXPERIENCIA' : 'EXPERIENCE'}</Eyebrow></div>
        <div className="experience-heading">
          <h2 id="experience-title">{es ? <>Un camino construido<br/>alrededor de la <em>responsabilidad.</em></> : <>A path built<br/>around <em>ownership.</em></>}</h2>
          <p>{es ? 'Desde producción y clientes hasta producto y sistemas de IA: el patrón ha sido entender el problema, definir una solución viable y llevarla a una entrega concreta.' : 'From production and customers to product and AI systems, the recurring pattern has been understanding the problem, defining a viable solution and carrying it through to concrete delivery.'}</p>
        </div>
        <div className="timeline">
          {displayedExperience.map(item => <Reveal className="timeline-item" key={`${item.company}-${item.year}`}>
            <div className="timeline-date">{item.year}</div>
            <div>
              <h3>{item.company}</h3>
              <p className="role">{item.role}</p>
              <p>{item.description}</p>
              <ul>{item.bullets.map(b => <li key={b}><Check size={14}/>{b}</li>)}</ul>
            </div>
          </Reveal>)}
        </div>
      </section>

      <section className="capabilities section-pad section-rule" aria-labelledby="capabilities-title">
        <div className="section-heading"><Eyebrow>{es ? 'CAPACIDADES' : 'CAPABILITIES'}</Eyebrow></div>
        <div className="capabilities-head">
          <h2 id="capabilities-title">{es ? <>Técnico.<br/><em>Customer-facing.</em></> : <>Technical.<br/><em>Customer-facing.</em></>}</h2>
          <p>{es ? 'Fluidez técnica suficiente para prototipar e integrar; experiencia de cliente suficiente para descubrir, estructurar y comunicar qué vale la pena construir.' : 'Enough technical fluency to prototype and integrate; enough customer experience to discover, structure and communicate what is worth building.'}</p>
        </div>
        <div className="skill-grid">
          {Object.entries(displayedSkills).map(([group, items]) => <div className="skill-group" key={group}>
            <h3>{group}</h3>
            <div>{items.map(item => <span key={item}>{item}</span>)}</div>
          </div>)}
        </div>
      </section>

      <section id="about" className="about section-pad section-rule" aria-labelledby="about-title">
        <div className="section-heading"><Eyebrow>{es ? 'POSICIONAMIENTO' : 'POSITIONING'}</Eyebrow></div>
        <div className="about-grid">
          <h2 id="about-title">{es ? 'Trabajo entre quienes viven el problema y quienes construyen el sistema.' : 'I work between the people living the problem and the people building the system.'}</h2>
          <div>
            <p>{es ? 'Mi trabajo empieza con contexto: qué hace realmente el negocio, dónde se rompe el workflow, qué necesita el usuario y qué resultado importa. Después viene la arquitectura, el prototipo y la entrega.' : 'My work starts with context: what the business actually does, where the workflow breaks, what the user needs and what outcome matters. Then come architecture, prototyping and delivery.'}</p>
            <p>{es ? 'Mi experiencia cruza estrategia comercial, producto, trabajo con clientes, sistemas de IA y tecnología creativa. Esa combinación es la razón por la que AI deployment, Deployment Strategy y Solutions Engineering encajan de forma natural.' : 'My background crosses business strategy, product, customer work, AI systems and creative technology. That combination is why AI Deployment, Deployment Strategy and Solutions Engineering are a natural fit.'}</p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact section-pad" aria-labelledby="contact-title">
        <div className="contact-top"><Eyebrow>{es ? 'HABLEMOS' : "LET'S TALK"}</Eyebrow></div>
        <h2 id="contact-title">{es ? <>Del problema ambiguo al <em>plan técnico ejecutable.</em></> : <>From ambiguous problem to <em>executable technical plan.</em></>}</h2>
        <p>{es ? 'Abierto a roles de estrategia de marca, producto, growth, despliegue de IA y soluciones empresariales.' : 'Open to roles in brand strategy, product, growth, AI deployment and enterprise solutions.'}</p>
        <div className="contact-actions">
          <a className="button button-dark" href={`mailto:${profile.email}`}>{es ? 'Escribir a Ulises' : 'Email Ulises'} <Mail size={16}/></a>
          <a className="button button-light" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a>
          <Link className="button button-light" to="/resume">{es ? 'Ver / guardar CV' : 'View / save CV'} <Download size={15}/></Link>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}

function Resume() {
  const location = useLocation();
  const track = location.pathname.split('/')[2] || 'general';
  const { language } = useLanguage();
  const es = language === 'es';
  const displayedSignals = es ? signalsEs : signals;
  const displayedExperience = es ? experienceEs : experience;
  const displayedSkills = es ? skillsEs : skills;
  const focus = track === 'creative' ? [3,1,4] : track === 'product' ? [2,0,3] : track === 'deployment' ? [0,1,2,4] : [0,3,2];
  const primaryWork = focus.map(i => displayedSignals[i]);
  const titles: Record<string, [string,string]> = {
    general: ['Applied AI & Product Specialist','Especialista en IA aplicada y producto'],
    creative: ['Creative Technology & Applied AI','Tecnología creativa e IA aplicada'],
    deployment: ['Applied AI & Deployment Strategy','IA aplicada y estrategia de implementación'],
    product: ['AI Product & Strategy','Producto y estrategia de IA'],
  };
  const title = (titles[track] || titles.general)[es ? 1 : 0];
  const summaries: Record<string, [string,string]> = {
  "creative": [
    "EVO Studios co-founder with client-facing experience since 2015 across Mexico and the US. Led commercial and creative delivery, coordinated multidisciplinary teams, and introduced AI-enabled production workflows that reduced selected commercial timelines from about one month to one day.",
    "Cofundador de EVO Studios con experiencia directa con clientes desde 2015 en México y EE. UU. Lideré entrega comercial y creativa, coordiné equipos multidisciplinarios e incorporé flujos con IA que redujeron determinados plazos de producción de un mes a un día."
  ],
  "deployment": [
    "Applied AI and deployment strategist with commercial and client delivery experience since 2015. Lead enterprise discovery, paid solution design, negotiation and AI-assisted implementation from business problem to pilot. Combine executive communication, modular API-first architecture and agent integration to translate business needs into practical systems.",
    "Estratega de IA aplicada e implementación con experiencia comercial y de entrega desde 2015. Lidero diagnóstico empresarial, diseño remunerado de soluciones, negociación e implementación asistida por IA desde el problema hasta el piloto. Combino comunicación ejecutiva, arquitectura modular basada en APIs e integración de agentes para traducir necesidades en sistemas prácticos."
  ],
  "product": [
    "Founder and AI product builder combining customer discovery, commercial strategy and AI-assisted technical execution. Raised approximately USD 20,000 for an early-stage venture and now develop conversational AI products informed by market research, early demand signals and adoption friction.",
    "Fundador y desarrollador de productos de IA que combina diagnóstico con clientes, estrategia comercial y ejecución técnica asistida por IA. Levanté aproximadamente $20,000 USD para un emprendimiento temprano y desarrollo productos conversacionales a partir de investigación, señales iniciales de demanda y barreras de adopción."
  ],
  "general": [
    "Customer-facing applied AI and product professional with business experience since 2015. EVO Studios co-founder, combining consultative sales, enterprise solution design, AI-assisted engineering and multidisciplinary leadership. Work across Mexico and the US, from commercial discovery through implementation and adoption.",
    "Profesional de IA aplicada y producto con experiencia empresarial desde 2015. Cofundador de EVO Studios, combino venta consultiva, diseño de soluciones empresariales, ingeniería asistida por IA y liderazgo multidisciplinario. Trabajo en México y EE. UU. desde el diagnóstico comercial hasta la implementación y adopción."
  ]
};
  const summary = (summaries[track] || summaries.general)[es ? 1 : 0];
  const order = track === 'creative' ? [0,2,3,1] : track === 'product' ? [0,1,3,2] : [0,1,2,3];
  const orderedExperience = order.map(i => displayedExperience[i]);
  const downloadATS = () => {
    const sections = ['Ulises Frías', title, profile.email, profile.portfolio, profile.linkedin, profile.github, summary,
      es ? 'TRABAJO SELECCIONADO' : 'SELECTED WORK',
      ...primaryWork.flatMap(item => [item.name + ' — ' + item.title, item.body, ...item.proof.map(p => '- ' + p)]),
      es ? 'CASOS DE ESTUDIO TÉCNICOS: https://ulisesfrias.com/#case-studies' : 'TECHNICAL CASE STUDIES: https://ulisesfrias.com/#case-studies',
      es ? 'EXPERIENCIA' : 'EXPERIENCE',
      ...orderedExperience.flatMap(item => [item.company + ' | ' + item.role + ' | ' + item.year, item.description, ...item.bullets.map(b => '- ' + b)]),
      es ? 'CAPACIDADES' : 'SKILLS',
      ...Object.entries(displayedSkills).map(([group, items]) => group + ': ' + items.join(', '))];
    const url = URL.createObjectURL(new Blob([sections.join('\n\n')], {type:'text/plain;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = 'ulises-frias-' + track + '-' + language + '.txt'; a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const tracks = [
    ['general', es?'General':'General'],
    ['deployment', es?'Estrategia de implementación':'Deployment Strategy'],
    ['product', es?'Producto y estrategia':'Product & Strategy'],
    ['creative', es?'Tecnología creativa':'Creative Technology'],
  ];
  return <article className="ed-resume" aria-labelledby="resume-title">
    <header className="ed-resume-hero">
      <span className="ed-kicker">{es?'EXPERIENCIA PROFESIONAL':'PROFESSIONAL EXPERIENCE'}</span>
      <h1 id="resume-title">Ulises Frías<span>.</span></h1>
      <p className="ed-resume-title">{title}</p>
      <p className="ed-resume-summary">{summary}</p>
      <div className="ed-resume-contact">
        <span>{es?'México · Inglés / Español':'Mexico · English / Spanish'}</span>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.portfolio}>ulisesfrias.com</a>
        <a href={profile.linkedin}>LinkedIn <ArrowUpRight size={13}/></a>
        <a href={profile.github}>GitHub <ArrowUpRight size={13}/></a>
      </div>
      <img className="ed-resume-print-portrait" src="/ulises-portrait-ivory.webp" alt="Ulises Frías" width={1055} height={1411} loading="eager" />
      <style>{`
        @media screen {
          .editorial-site .ed-resume {
            background:transparent !important;
            padding:0 !important;
            border-radius:0;
            margin-top:10px;
          }
          .editorial-site .ed-resume .ed-resume-hero,
          .editorial-site .ed-resume .ed-resume-toolbar,
          .editorial-site .ed-resume .ed-resume-entry,
          .editorial-site .ed-resume .ed-resume-case-studies,
          .editorial-site .ed-resume .ed-resume-skills > div {
            background:var(--sun-surface,#fff);
            border:1px solid var(--ed-line);
            border-radius:28px;
            min-width:0;
          }
          .editorial-site .ed-resume .ed-resume-hero {
            position:relative;
            padding:clamp(24px,4vw,44px);
            padding-right:clamp(136px,19vw,218px);
            min-height:168px;
          }
          .editorial-site .ed-resume .ed-resume-hero h1 {
            font-size:clamp(40px,5.5vw,76px);
            margin:12px 0;
            overflow-wrap:normal;
          }
          .editorial-site .ed-resume .ed-resume-title { margin-bottom:14px; }
          .editorial-site .ed-resume .ed-resume-summary { max-width:72ch; margin-bottom:20px; }
          .editorial-site .ed-resume .ed-resume-print-portrait {
            display:block;
            position:absolute;
            right:clamp(24px,4vw,44px);
            top:clamp(24px,4vw,44px);
            width:clamp(88px,12vw,144px);
            height:auto;
            aspect-ratio:1;
            object-fit:cover;
            object-position:50% 23%;
            border-radius:50%;
            border:1px solid var(--ed-line);
          }
          .editorial-site .ed-resume .ed-resume-toolbar {
            margin:12px 0 0;
            padding:14px 18px;
            border-radius:22px;
            gap:12px;
          }
          .editorial-site .ed-resume .ed-resume-toolbar .ed-resume-downloads { flex-shrink:0; }
          .editorial-site .ed-resume .ed-resume-downloads > .ed-primary { font-size:13px; border:1px solid var(--ed-text); text-decoration:none; }
          .editorial-site .ed-resume .ed-resume-content { display:grid; gap:16px; }
          .editorial-site .ed-resume .ed-resume-section {
            display:grid;
            grid-template-columns:repeat(2,minmax(0,1fr));
            gap:12px;
            padding:24px 0 0;
            border:0;
          }
          .editorial-site .ed-resume .ed-resume-section > h2 {
            grid-column:1/-1;
            font-size:clamp(28px,3.5vw,44px);
            margin:4px 0 6px;
          }
          .editorial-site .ed-resume .ed-resume-entry {
            display:flex;
            flex-direction:column;
            gap:12px;
            padding:clamp(20px,3vw,30px);
          }
          .editorial-site .ed-resume .ed-resume-entry > div { max-width:none; min-width:0; }
          .editorial-site .ed-resume .ed-resume-entry h3 { font-size:clamp(22px,2.5vw,32px); }
          .editorial-site .ed-resume .ed-resume-entry :is(.ed-year,.ed-kicker) {
            align-self:flex-start;
            padding:6px 10px;
            border-radius:999px;
            background:var(--ed-panel);
            color:var(--ed-muted);
            font-size:10px;
          }
          .editorial-site .ed-resume .ed-resume-content > section:first-child > .ed-resume-entry:nth-child(2) {
            grid-column:1/-1;
            display:grid;
            grid-template-columns:minmax(110px,20%) minmax(0,1fr);
            gap:24px;
          }
          .editorial-site .ed-resume .ed-resume-case-studies {
            display:block;
            padding:clamp(22px,3vw,32px);
            margin-top:12px;
          }
          .editorial-site .ed-resume .ed-resume-case-studies h2 { margin-bottom:12px; }
          .editorial-site .ed-resume .ed-resume-capabilities { display:block; }
          .editorial-site .ed-resume .ed-resume-skills { gap:12px; margin-top:14px; }
          .editorial-site .ed-resume .ed-resume-skills > div { padding:24px; }
          @media (max-width:680px) {
            .editorial-site .ed-resume .ed-resume-hero { padding:22px; }
            .editorial-site .ed-resume .ed-resume-hero > .ed-kicker { display:block; padding-right:78px; }
            .editorial-site .ed-resume .ed-resume-hero h1 { font-size:clamp(32px,8vw,44px); padding-right:78px; }
            .editorial-site .ed-resume .ed-resume-title { padding-right:78px; min-height:28px; font-size:20px; }
            .editorial-site .ed-resume .ed-resume-print-portrait { top:22px; right:18px; width:70px; }
            .editorial-site .ed-resume .ed-resume-section { grid-template-columns:1fr; }
            .editorial-site .ed-resume .ed-resume-content > section:first-child > .ed-resume-entry:nth-child(2) { display:flex; gap:12px; }
            .editorial-site .ed-resume .ed-resume-toolbar { padding:12px; }
            .editorial-site .ed-resume .ed-resume-skills { grid-template-columns:1fr; }
          }
        }
        @media print {
          .editorial-site .ed-resume-hero {
            position:relative !important;
            padding-right:92pt !important;
            min-height:88pt;
            break-inside:avoid;
          }
          .editorial-site .ed-resume-hero > .ed-resume-print-portrait {
            display:block !important;
            position:absolute !important;
            top:0;
            right:0;
            width:80pt !important;
            height:80pt !important;
            object-fit:cover;
            object-position:50% 23%;
            border-radius:50% !important;
          }
        }
      `}</style>
    </header>
    <div className="ed-resume-toolbar">
      <div className="ed-resume-tracks" aria-label={es?'Enfoque del CV':'Résumé focus'}>
        {tracks.map(([id,label])=><Link key={id} to={id==='general'?'/resume':'/resume/'+id} aria-current={track===id?'page':undefined}>{label}</Link>)}
      </div>
      <div className="ed-resume-downloads">
        <button className="ed-secondary" type="button" onClick={downloadATS}>{es?'Texto ATS':'ATS text'} <Download size={15}/></button>
        <a className="ed-primary" href={`/cv/ulises-frias-${Object.prototype.hasOwnProperty.call(titles, track) ? track : 'general'}-${language}.pdf`} download={`ulises-frias-${Object.prototype.hasOwnProperty.call(titles, track) ? track : 'general'}-${language}.pdf`}>{es?'Descargar PDF':'Download PDF'} <Download size={15}/></a>
      </div>
    </div>
    <div className="ed-resume-content">
      <section className="ed-resume-section">
        <h2>{es?'Experiencia':'Experience'}<span>.</span></h2>
        {orderedExperience.map(item=><article className="ed-resume-entry" key={item.company+'-'+item.year}>
          <span className="ed-year">{item.year}</span>
          <div><h3>{item.company}</h3><p className="ed-resume-role">{item.role}</p><p>{item.description}</p>
          <ul>{item.bullets.map(b=><li key={b}>{b}</li>)}</ul></div>
        </article>)}
      </section>
      <section className="ed-resume-section">
        <h2>{es?'Proyectos seleccionados':'Selected work'}<span>.</span></h2>
        {primaryWork.map(s=><article className="ed-resume-entry ed-resume-project" key={s.name}>
          <span className="ed-kicker">{s.label}</span>
          <div><h3>{s.name}</h3><p className="ed-resume-role">{s.title}</p><p>{s.body}</p>
          <ul>{s.proof.map(item=><li key={item}>{item}</li>)}</ul></div>
        </article>)}
      </section>
      <section className="ed-resume-section ed-resume-case-studies">
        <h2>{es?'Proyectos de IA e ingeniería':'Selected AI & engineering projects'}<span>.</span></h2>
        <p>{es?'Software empresarial, agentes con gobernanza, infraestructura distribuida e integraciones de IA. Explora el problema, mi contribución, arquitectura, despliegue y evidencia de cada caso.':'Enterprise workflow software, governed AI agents, distributed infrastructure and applied AI integrations. Explore the challenge, my contribution, architecture, deployment and evidence for each project.'}</p>
        <Link className="ed-primary case-resume-button" to="/#case-studies">{es?'Ver casos de estudio':'Explore case studies'} <ArrowUpRight size={15}/></Link>
        <a className="case-print-url" href="https://ulisesfrias.com/#case-studies">ulisesfrias.com/#case-studies</a>
      </section>
      <section className="ed-resume-section ed-resume-capabilities">
        <h2>{es?'Capacidades':'Capabilities'}<span>.</span></h2>
        <div className="ed-resume-skills">{Object.entries(displayedSkills).map(([group,items])=><div key={group}><h3 className="ed-kicker">{group}</h3><p>{items.join(' · ')}</p></div>)}</div>
      </section>
    </div>
  </article>;
}

function Footer() {
  const { language } = useLanguage();
  return <footer className="footer section-pad">
    <span>Ulises Frías<span className="dot">.</span></span>
    <span>{language === 'es' ? 'Inglés / Español' : 'English / Spanish'}</span>
    <div><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a><a href={`mailto:${profile.email}`}>{language === 'es' ? 'Correo' : 'Email'}</a></div>
    <span>{language === 'es' ? 'Implementación de IA · Sistemas agénticos · Producto' : 'Product · Strategy · Technology'}</span>
  </footer>;
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    return window.localStorage.getItem('ulises-language') === 'es' ? 'es' : 'en';
  });
  const location = useLocation();

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem('ulises-language', language);
  }, [language]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (location.hash) {
        try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: location.pathname==='/'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'auto' }); } catch { window.scrollTo(0,0); }
      } else { window.scrollTo(0,0); }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onResume = /^\/resume(?:\/|$)/.test(location.pathname);
    const title = onResume
      ? `Ulises Frías — ${language === 'es' ? 'CV' : 'Résumé'}`
      : location.pathname.startsWith('/case-studies') ? 'Ulises Frías — AI Deployment Case Studies' : 'Ulises Frías — Applied AI & Deployment Strategy';
    const description = language === 'es'
      ? 'IA aplicada, desarrollo de producto, implementación empresarial y tecnología creativa.'
      : 'Applied AI, product development, enterprise deployment and creative technology.';
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [language, location.pathname]);

  return <LanguageContext.Provider value={{ language, setLanguage }}>
    <PortfolioV2 language={language} setLanguage={setLanguage} resume={/^\/resume(?:\/|$)/.test(location.pathname)?<Resume/>:undefined}/>
  </LanguageContext.Provider>;
}
