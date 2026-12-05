import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Download, Code2, BriefcaseBusiness, Mail, Menu, ShieldCheck, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { experience, experienceEs, profile } from './data/profile';
import './portfolio-v2.css';

type Language = 'en' | 'es';
type Props = { language: Language; setLanguage: (language: Language) => void };

const translations = {
  en: {
    navWork: 'Work', navApproach: 'Approach', navExperience: 'Experience', navContact: 'Contact',
    availability: 'OPEN TO GLOBAL ROLES', cv: 'Résumé',
    eyebrow: 'FOUNDER / AI PRODUCT / CREATIVE STRATEGY',
    leadFirst: 'Build products.', leadSecond: 'Grow businesses.', leadThird: 'Make AI useful.',
    heroBody: 'Entrepreneur since 15 and EVO Studios co-founder. I bring creative strategy, customer discovery, commercial ownership and AI product development together to solve real business problems.',
    heroButton: 'Explore my work', heroSecondary: 'View résumé',
    heroSide: 'FOUNDER · STRATEGIST · PRODUCT BUILDER', portrait: 'FOUNDER / MEXICO',
    signalOne: 'Operational forms mapped', signalTwo: 'Business owners trained', signalThree: 'Co-founding EVO Studios since',
    workEyebrow: '01 / SELECTED WORK', workTitleA: 'Ideas are easy.', workTitleB: 'Proof is harder.',
    workIntro: 'Selected projects across creative strategy, product, enterprise delivery and applied AI. One approach: understand the customer, shape the solution and own the outcome.',
    crobiCategory: 'PRIVATE R&D  /  AGENT SYSTEMS',
    crobiTitle: 'Governed AI agents', crobiDescription: 'Independent R&D on agent execution, with AI-assisted development, tool integrations, memory, permissions, human approvals and traceable execution.',
    crobiFoot: 'Independent R&D · Not presented as a commercial deployment',
    crobiLink: 'Request technical walkthrough',
    bosurCategory: 'CONTRACTED PROJECT / ENTERPRISE SOFTWARE',
    bosurTitle: 'BOSUR', bosurDescription: 'Turning 33 operational and compliance forms into a scoped tablet-first platform, with approximately 8 modules and 18–20 workflows.',
    bosurFoot: 'Contracted software implementation in progress · AI layer planned',
    evoCategory: 'BRAND STRATEGY / CREATIVE DELIVERY',
    evoTitle: 'EVO Studios × Big Media', evoDescription: 'Client-facing advertising and creative production: translating campaign objectives into concepts, production workflows and deliverables with applied AI.',
    evoFoot: 'Client briefs, creative direction and delivery',
    concept: 'CONCEPTUAL SYSTEM VISUALIZATION',
    systemTitle: 'Agent Control Center', systemSubtitle: 'Execution overview', mockOverview: 'Overview', mockWorkflows: 'Workflows',
    mockPermissions: 'Approvals', mockMemory: 'Memory', mockTasks: 'Tasks today', mockActive: 'Active agents',
    mockApproval: 'Approval required', mockAllow: 'Human decision', mockPipeline: 'Execution pipeline',
    mockInput: 'Request received', mockPlan: 'Plan created', mockGate: 'Permission gate', mockExecution: 'Tool execution',
    opsTitle: 'Operations / Field forms', opsSubtitle: 'Illustrative implementation scope', opsForms: 'Source forms', opsModules: 'Proposed modules', opsWorkflow: 'Workflows mapped', opsAudit: 'Audit evidence', opsTemp: 'IoT temperature', opsAlerts: 'Alerts & reporting',
    methodEyebrow: '02 / HOW I WORK', methodTitleA: 'From unclear', methodTitleB: 'to executable.',
    methodIntro: 'A useful AI solution starts with understanding what actually breaks in the operation.',
    methodOne: 'Understand the business', methodOneBody: 'Work with stakeholders, map what people do today and identify where friction costs time or money.',
    methodTwo: 'Make the system real', methodTwoBody: 'Define architecture, integrations, constraints and a concrete prototype before overselling a vision.',
    methodThree: 'Own the delivery', methodThreeBody: 'Translate decisions into work, handle feedback and make sure users can operate what was built.',
    expEyebrow: '03 / EXPERIENCE', expTitle: 'Built across disciplines.', expIntro: 'Founder experience spanning brand strategy, commercial delivery, AI product development and enterprise implementation.',
    skillsEyebrow: 'CORE TOOLKIT', skills: ['Brand strategy', 'Creative direction', 'Customer discovery', 'Enterprise sales', 'Product delivery', 'AI-assisted development', 'REST APIs / MCP', 'Agent orchestration'],
    contactEyebrow: '04 / LET’S WORK', contactTitleA: 'Have a difficult', contactTitleB: 'problem?', contactText: 'Open to roles in brand and creative strategy, AI product, growth, enterprise solutions and AI deployment.',
    emailButton: 'Start a conversation', contactGithub: 'Explore GitHub',
    footLocation: 'Based in Mexico · English / Spanish', footTop: 'Back to top',
  },
  es: {
    navWork: 'Proyectos', navApproach: 'Método', navExperience: 'Experiencia', navContact: 'Contacto',
    availability: 'ABIERTO A ROLES GLOBALES', cv: 'CV',
    eyebrow: 'FUNDADOR / PRODUCTO IA / ESTRATEGIA CREATIVA',
    leadFirst: 'Construir productos.', leadSecond: 'Impulsar negocios.', leadThird: 'Aplicar IA.',
    heroBody: 'Emprendedor desde los 15 años y cofundador de EVO Studios. Combino estrategia creativa, discovery con clientes, responsabilidad comercial y desarrollo de productos con IA.',
    heroButton: 'Explorar proyectos', heroSecondary: 'Ver currículum',
    heroSide: 'FUNDADOR · ESTRATEGA · CONSTRUCTOR DE PRODUCTO', portrait: 'FUNDADOR / MÉXICO',
    signalOne: 'Formatos operativos analizados', signalTwo: 'Dueños de negocio capacitados', signalThree: 'Cofundador de EVO Studios desde',
    workEyebrow: '01 / PROYECTOS', workTitleA: 'Las ideas sobran.', workTitleB: 'La evidencia importa.',
    workIntro: 'Proyectos de estrategia creativa, producto, implementación empresarial e IA aplicada. Un mismo enfoque: entender al cliente, definir la solución y responder por el resultado.',
    crobiCategory: 'I+D PRIVADA  /  SISTEMAS AGÉNTICOS',
    crobiTitle: 'Agentes de IA con controles', crobiDescription: 'I+D independiente de ejecución de agentes con desarrollo asistido por IA, integraciones, memoria, permisos, aprobaciones humanas y trazabilidad.',
    crobiFoot: 'I+D independiente · No se presenta como implementación comercial',
    crobiLink: 'Solicitar explicación técnica',
    bosurCategory: 'PROYECTO CONTRATADO / SOFTWARE EMPRESARIAL',
    bosurTitle: 'BOSUR', bosurDescription: 'Convertir 33 formatos operativos y de cumplimiento en el alcance de una plataforma tablet-first con ~8 módulos y 18–20 workflows.',
    bosurFoot: 'Implementación de software contratada en curso · capa de IA planeada',
    evoCategory: 'ESTRATEGIA DE MARCA / ENTREGA CREATIVA',
    evoTitle: 'EVO Studios × Big Media', evoDescription: 'Publicidad y producción creativa para clientes: convertir objetivos de campaña en conceptos, flujos de producción y entregables con IA aplicada.',
    evoFoot: 'Briefs, dirección creativa y entrega',
    concept: 'VISUALIZACIÓN CONCEPTUAL DEL SISTEMA',
    systemTitle: 'Centro de control de agentes', systemSubtitle: 'Resumen de ejecución', mockOverview: 'Resumen', mockWorkflows: 'Procesos',
    mockPermissions: 'Aprobaciones', mockMemory: 'Memoria', mockTasks: 'Tareas hoy', mockActive: 'Agentes activos',
    mockApproval: 'Requiere aprobación', mockAllow: 'Decisión humana', mockPipeline: 'Flujo de ejecución',
    mockInput: 'Solicitud recibida', mockPlan: 'Plan generado', mockGate: 'Control de permisos', mockExecution: 'Ejecutar herramienta',
    opsTitle: 'Operaciones / Formularios', opsSubtitle: 'Alcance ilustrativo de implementación', opsForms: 'Formatos fuente', opsModules: 'Módulos propuestos', opsWorkflow: 'Workflows mapeados', opsAudit: 'Evidencia de auditoría', opsTemp: 'Temperatura IoT', opsAlerts: 'Alertas y reportes',
    methodEyebrow: '02 / MI MÉTODO', methodTitleA: 'De la ambigüedad', methodTitleB: 'a la ejecución.',
    methodIntro: 'La solución de IA empieza entendiendo dónde se rompe realmente la operación.',
    methodOne: 'Entender el negocio', methodOneBody: 'Hablar con responsables, mapear procesos actuales y encontrar dónde se pierde tiempo o dinero.',
    methodTwo: 'Aterrizar el sistema', methodTwoBody: 'Definir arquitectura, integraciones, restricciones y un prototipo concreto antes de vender una visión.',
    methodThree: 'Responsabilizarme de la entrega', methodThreeBody: 'Convertir decisiones en ejecución, responder al feedback y lograr que el usuario pueda operar el sistema.',
    expEyebrow: '03 / EXPERIENCIA', expTitle: 'Experiencia multidisciplinaria.', expIntro: 'Trayectoria emprendedora que conecta estrategia de marca, trabajo comercial, producto con IA e implementación empresarial.',
    skillsEyebrow: 'HERRAMIENTAS Y CAPACIDADES', skills: ['Estrategia de marca', 'Dirección creativa', 'Discovery con clientes', 'Venta empresarial', 'Entrega de producto', 'Desarrollo asistido por IA', 'REST APIs / MCP', 'Orquestación de agentes'],
    contactEyebrow: '04 / HABLEMOS', contactTitleA: '¿Tienes un problema', contactTitleB: 'difícil?', contactText: 'Abierto a roles de estrategia creativa y de marca, producto con IA, crecimiento, soluciones empresariales e implementación de IA.',
    emailButton: 'Iniciar conversación', contactGithub: 'Ver GitHub',
    footLocation: 'México · Inglés / Español', footTop: 'Volver arriba',
  },
};

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="p2-text-link" href={href}>{children}<ArrowUpRight size={16} aria-hidden="true" /></a>;
}

export default function PortfolioV2({ language, setLanguage }: Props) {
  const t = translations[language];
  const es = language === 'es';
  const [menuOpen, setMenuOpen] = useState(false);
  const [workFilter, setWorkFilter] = useState<'all' | 'ai' | 'product' | 'creative'>('all');
  const visible = (...tags: string[]) => workFilter === 'all' || tags.includes(workFilter);
  const filters = es ? ['Todos', 'IA', 'Producto', 'Creatividad'] : ['All', 'AI', 'Product', 'Creative'];
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const sections = [
    { id: 'work', label: t.navWork },
    { id: 'approach', label: t.navApproach },
    { id: 'experience', label: t.navExperience },
    { id: 'contact', label: t.navContact },
  ];

  // Highlight the section that has reached the reading position below the sticky header.
  // At the top/hero, keep every navigation pill neutral.
  useEffect(() => {
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const readingLine = 190;
      let current: string | null = null;
      for (const id of ['work', 'approach', 'experience', 'contact']) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= readingLine) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 36) {
        current = 'contact';
      }
      setActiveSection(previous => previous === current ? previous : current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };
    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [menuOpen]);

  const history = (es ? experienceEs : experience);
  return <div className="portfolio-v2" id="top">
    <header className="p2-header">
      <a href="#top" className="p2-monogram" aria-label="Ulises Frías — Home">UF<span className="p2-monogram-point">.</span></a>
      <nav id="portfolio-pill-navigation" className={'p2-navigation' + (menuOpen ? ' is-open' : '')} aria-label={es ? 'Navegación principal' : 'Main navigation'}>
        {sections.map(section => (
          <a
            href={'#' + section.id}
            key={section.id}
            className={'p2-nav-pill' + (activeSection === section.id ? ' is-active' : '')}
            aria-current={activeSection === section.id ? 'location' : undefined}
            onClick={() => { setActiveSection(section.id); setMenuOpen(false); }}
          >
            {section.label}
          </a>
        ))}
      </nav>
      <div className="p2-header-actions">
        <div className="p2-language"><button type="button" className={es ? '' : 'active'} onClick={() => setLanguage('en')} aria-pressed={!es}>EN</button><span>/</span><button type="button" className={es ? 'active' : ''} onClick={() => setLanguage('es')} aria-pressed={es}>ES</button></div>
        <Link to="/resume" className="p2-resume-button">{t.cv} <ArrowUpRight size={16}/></Link>
        <button type="button" className="p2-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? (es ? 'Cerrar menú' : 'Close menu') : (es ? 'Abrir menú' : 'Open menu')} aria-expanded={menuOpen} aria-controls="portfolio-pill-navigation">{menuOpen ? <X size={23}/> : <Menu size={23}/>}</button>
      </div>
    </header>

    <main>
      <section className="p2-hero" aria-labelledby="p2-hero-heading">
        <div className="p2-hero-content">
          <div className="p2-hero-eyebrow"><span className="p2-live-dot"/> {t.eyebrow}</div>
          <h1 id="p2-hero-heading">{t.leadFirst}<br/>{t.leadSecond}<br/><em>{t.leadThird}</em></h1>
          <p className="p2-hero-description">{t.heroBody}</p>
          <div className="p2-hero-actions">
            <a className="p2-cta-primary" href="#work">{t.heroButton}<ArrowUpRight size={19}/></a>
            <Link className="p2-cta-secondary" to="/resume">{t.heroSecondary}<Download size={16}/></Link>
          </div>
          <div className="p2-hero-availability"><span className="p2-live-dot"/>{t.availability}<span className="p2-availability-arrow">↗</span></div>
        </div>
        <div className="p2-hero-image">
          <div className="p2-photo-top"><span>U / F — 2026</span><span>01 / 04</span></div>
          <div className="p2-hero-sculpture" aria-label={es ? 'Composición gráfica abstracta sobre sistemas de IA' : 'Abstract visual composition about AI systems'}>
            <div className="p2-sculpture-glow"/>
            <div className="p2-sculpture-ring p2-sculpture-ring-a"/>
            <div className="p2-sculpture-ring p2-sculpture-ring-b"/>
            <div className="p2-sculpture-core"><span>UF<span className="p2-sculpture-dot">.</span></span></div>
            <div className="p2-sculpture-pill p2-sculpture-pill-a">HUMAN / INTENT</div>
            <div className="p2-sculpture-pill p2-sculpture-pill-b">SYSTEM / ACTION ↗</div>
            <div className="p2-sculpture-index">001<br/>/OS</div>
          </div>
          <div className="p2-photo-bottom"><span>ULISES FRÍAS</span><span>{t.portrait}</span></div>
        </div>
        <div className="p2-hero-bottom"><span>{t.heroSide}</span><a href="#work"><ArrowDown size={17}/> SCROLL TO EXPLORE</a></div>
      </section>

      <section className="p2-numbers" aria-label={es ? 'Resultados relevantes' : 'Relevant evidence'}>
        <div><span className="p2-number">33<span className="p2-number-star">✳</span></span><p>{t.signalOne}</p></div>
        <div><span className="p2-number">40<span className="p2-number-star">✳</span></span><p>{t.signalTwo}</p></div>
        <div><span className="p2-number">2017<span className="p2-number-star">↗</span></span><p>{t.signalThree}</p></div>
      </section>

      <section id="work" className="p2-work p2-container" aria-labelledby="p2-work-title">
        <div className="p2-section-intro">
          <div className="p2-kicker"><span className="p2-kicker-square"/> {t.workEyebrow}</div>
          <div><h2 id="p2-work-title">{t.workTitleA}<br/><em>{t.workTitleB}</em></h2><p>{t.workIntro}</p></div>
        </div>

        <div role="group" aria-label={es ? 'Filtrar proyectos' : 'Filter selected work'} style={{display:'flex',flexWrap:'wrap',gap:8,marginBottom:24}}>{(['all','ai','product','creative'] as const).map((filter,i) => <button key={filter} type="button" aria-pressed={workFilter === filter} onClick={() => setWorkFilter(filter)} style={{cursor:'pointer',padding:'9px 16px',border:'1px solid #4F7CFF',borderRadius:99,background:workFilter === filter ? '#121820' : 'transparent',color:workFilter === filter ? '#fff' : '#121820',font: 'inherit'}}>{filters[i]}</button>)}</div>
        <article className="p2-crobi-card" id="crobi" style={{display:visible('ai','product') ? undefined : 'none'}}>
          <div className="p2-crobi-art">
            <div className="p2-art-noise"/>
            <div className="p2-concept-label">{t.concept}</div>
            <div className="p2-dashboard" role="img" aria-label={es ? 'Ilustración conceptual de arquitectura de agentes' : 'Conceptual agent architecture illustration'}>
              <div className="p2-dashboard-top"><span className="p2-dash-brand"><span className="p2-brand-symbol">✳</span> AGENT <span className="p2-dash-os">LAB</span></span><span className="p2-dash-top-status"><span/> DESIGN CONCEPT</span><span className="p2-dash-avatar">UF</span></div>
              <div className="p2-dashboard-body">
                <div className="p2-dashboard-side">
                  <div className="p2-side-row active"><span>▦</span>{t.mockOverview}</div>
                  <div className="p2-side-row"><span>⤷</span>{t.mockWorkflows}</div>
                  <div className="p2-side-row"><span>◈</span>{t.mockPermissions}</div>
                  <div className="p2-side-row"><span>◷</span>{t.mockMemory}</div>
                  <div className="p2-side-foot">WORKSPACE<br/><strong>Personal / R&D</strong></div>
                </div>
                <div className="p2-dashboard-main">
                  <div className="p2-dash-heading"><span><small>WORKSPACE  /  OVERVIEW</small><strong>{t.systemTitle}</strong></span><span className="p2-dash-pill">{t.systemSubtitle}</span></div>
                  <div className="p2-dash-metrics">
                    <div><small>{t.mockTasks}</small><strong>—</strong><span>↗ WORKFLOW</span></div>
                    <div><small>{t.mockActive}</small><strong>—</strong><span>● MONITORED</span></div>
                  </div>
                  <div className="p2-dash-approval"><div className="p2-approval-icon"><ShieldCheck size={22}/></div><div><small>PERMISSION GATE</small><strong>{t.mockApproval}</strong><span>Outbound tool execution</span></div><b>{t.mockAllow} ↗</b></div>
                  <div className="p2-dash-pipeline"><small>{t.mockPipeline}</small><div><span><Check size={11}/>{t.mockInput}</span><i/><span><Check size={11}/>{t.mockPlan}</span><i/><span className="is-gated">● {t.mockGate}</span><i/><span>{t.mockExecution}</span></div></div>
                </div>
              </div>
            </div>
            <div className="p2-art-floating"><span className="p2-floating-icon">◈</span><span>PERMISSION LAYER<strong>Human in control</strong></span></div>
          </div>
          <div className="p2-crobi-details">
            <div className="p2-card-index"><span>01 — FEATURED CASE</span><span>2026</span></div>
            <div className="p2-category">{t.crobiCategory}</div>
            <h3>{t.crobiTitle}<span className="p2-title-asterisk">✳</span></h3>
            <p>{t.crobiDescription}</p>
            <div className="p2-tags"><span>PYTHON</span><span>FASTAPI</span><span>MCP</span><span>AGENT CONTROL</span></div>
            <div className="p2-card-footer"><span>{t.crobiFoot}</span><ArrowLink href={'mailto:' + profile.email + '?subject=Agent%20systems%20technical%20walkthrough'}>{t.crobiLink}</ArrowLink></div>
          </div>
        </article>

        <div className="p2-secondary-grid">
          <article className="p2-secondary-card p2-bosur-card" style={{display:visible('ai','product') ? undefined : 'none'}}>
            <div className="p2-secondary-art p2-bosur-art">
              <div className="p2-concept-label">{t.concept}</div>
              <div className="p2-tablet">
                <div className="p2-tablet-top"><span className="p2-tablet-icon">B.</span><span>{t.opsTitle}</span><span>···</span></div>
                <div className="p2-tablet-body">
                  <small>{t.opsSubtitle}</small><div className="p2-tablet-head"><strong>Overview</strong><span>CONCEPT</span></div>
                  <div className="p2-tablet-metrics"><div><strong>33</strong><span>{t.opsForms}</span></div><div><strong>~8</strong><span>{t.opsModules}</span></div><div><strong>18–20</strong><span>{t.opsWorkflow}</span></div></div>
                  <div className="p2-tablet-list"><div><span>☑</span>{t.opsAudit}<i>↗</i></div><div><span>◷</span>{t.opsTemp}<i>↗</i></div><div><span>◈</span>{t.opsAlerts}<i>↗</i></div></div>
                </div>
              </div>
              <div className="p2-bosur-stamp">33<span>→</span>08</div>
            </div>
            <div className="p2-secondary-content"><div className="p2-card-index"><span>02 — OPERATIONS</span><span>2026</span></div><div className="p2-category">{t.bosurCategory}</div><h3>{t.bosurTitle}</h3><p>{t.bosurDescription}</p><div className="p2-secondary-foot">{t.bosurFoot}</div></div>
          </article>
          <article className="p2-secondary-card p2-evo-card" style={{display:visible('ai','creative') ? undefined : 'none'}}>
            <div className="p2-secondary-art p2-evo-art">
              <div className="p2-evo-top"><span>STUDIO  /  AI WORKFLOWS</span><span>02 / 04</span></div>
              <div className="p2-evo-orbit p2-evo-orbit-one"/><div className="p2-evo-orbit p2-evo-orbit-two"/>
              <div className="p2-evo-display"><span>IDEA → SYSTEM → DELIVERY</span><strong>MAKE<br/><em>IT</em><br/>REAL<span>®</span></strong></div>
              <div className="p2-evo-bottom">EVO STUDIOS × BIG MEDIA <span>EST. 2017</span></div>
            </div>
            <div className="p2-secondary-content"><div className="p2-card-index"><span>03 — CREATIVE TECH</span><span>2017—NOW</span></div><div className="p2-category">{t.evoCategory}</div><h3>{t.evoTitle}</h3><p>{t.evoDescription}</p><div className="p2-secondary-foot">{t.evoFoot}</div></div>
          </article>
          <article className="p2-secondary-card" style={{display:visible('ai','product') ? undefined : 'none'}}>
            <div className="p2-secondary-content"><div className="p2-card-index"><span>04 — AI PRODUCT</span><span>2026</span></div><div className="p2-category">{es ? 'PRODUCTO / PILOTO PRIVADO' : 'PRODUCT / PRIVATE PILOT'}</div><h3>{es ? 'Asistente de marketing con IA' : 'AI marketing assistant'}</h3><p>{es ? 'Definición de producto y desarrollo de un asistente de marketing basado en agentes para pymes, desde investigación y onboarding de marca hasta flujos de contenido y estrategia.' : 'Product definition and development of an agent-based marketing assistant for small businesses, from research and brand onboarding to content and strategy workflows.'}</p><div className="p2-secondary-foot">{es ? 'Piloto privado · sin adopción comercial confirmada' : 'Private pilot · no confirmed commercial adoption'}</div></div>
          </article>
          <article className="p2-secondary-card" style={{display:visible('ai','creative') ? undefined : 'none'}}>
            <div className="p2-secondary-content"><div className="p2-card-index"><span>05 — AI ENABLEMENT</span><span>2026</span></div><div className="p2-category">{es ? 'EDUCACIÓN / ADOPCIÓN' : 'EDUCATION / ADOPTION'}</div><h3>EVO AI Campus</h3><p>{es ? 'Cinematic AI reunió a 40 dueños de negocio en un taller presencial pagado sobre flujos prácticos de IA generativa.' : 'Cinematic AI brought 40 business owners together for a paid live workshop on practical generative AI workflows.'}</p><div className="p2-secondary-foot">{es ? '40 asistentes · capacitación aplicada' : '40 attendees · applied AI enablement'}</div></div>
          </article>
        </div>
      </section>

      <section id="approach" className="p2-approach" aria-labelledby="p2-approach-title">
        <div className="p2-approach-inner p2-container">
          <div className="p2-approach-heading"><div className="p2-kicker light"><span className="p2-kicker-square"/> {t.methodEyebrow}</div><h2 id="p2-approach-title">{t.methodTitleA}<br/><em>{t.methodTitleB}</em></h2><p>{t.methodIntro}</p></div>
          <div className="p2-steps"><div><span className="p2-step-number">01</span><h3>{t.methodOne}</h3><p>{t.methodOneBody}</p><ArrowUpRight size={20}/></div><div><span className="p2-step-number">02</span><h3>{t.methodTwo}</h3><p>{t.methodTwoBody}</p><ArrowUpRight size={20}/></div><div><span className="p2-step-number">03</span><h3>{t.methodThree}</h3><p>{t.methodThreeBody}</p><ArrowUpRight size={20}/></div></div>
        </div>
      </section>

      <section id="experience" className="p2-experience p2-container" aria-labelledby="p2-experience-title">
        <div className="p2-section-intro"><div className="p2-kicker"><span className="p2-kicker-square"/> {t.expEyebrow}</div><div><h2 id="p2-experience-title">{t.expTitle}</h2><p>{t.expIntro}</p></div></div>
        <div className="p2-timeline">{history.map((item, idx)=><div className="p2-timeline-row" key={item.company}><span>0{idx+1}</span><div><h3>{item.company}</h3><p>{item.role}</p></div><p>{item.description}</p><small>{item.year}</small></div>)}</div>
        <div className="p2-toolkit"><span>{t.skillsEyebrow}</span><div>{t.skills.map(skill=><span key={skill}>{skill}</span>)}</div></div>
      </section>

      <section className="p2-contact" id="contact">
        <div className="p2-container"><div className="p2-kicker light"><span className="p2-kicker-square"/> {t.contactEyebrow}</div><h2>{t.contactTitleA}<br/><em>{t.contactTitleB}</em></h2><div className="p2-contact-bottom"><p>{t.contactText}</p><a href={'mailto:'+profile.email} className="p2-contact-button">{t.emailButton}<ArrowUpRight size={26}/></a></div><div className="p2-contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={16}/>{t.contactGithub}<ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={16}/>LinkedIn<ArrowUpRight size={14}/></a><Link to="/resume"><Download size={16}/>{t.cv}<ArrowUpRight size={14}/></Link></div></div>
      </section>
    </main>

    <footer className="p2-footer"><a href="#top" className="p2-footer-brand">ULISES FRÍAS<span>✳</span></a><span>{t.footLocation}</span><a href="#top">{t.footTop} <ArrowRight size={15}/></a><span>© 2026</span></footer>
  </div>;
}
