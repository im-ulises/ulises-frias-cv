import {SkillsTools} from './SkillsTools';
type Copy=[string,string];
const steps:{title:Copy;description:Copy}[]=[
{title:['Discover','Diagnosticar'],description:['Meet stakeholders, observe real operations and interview the people doing the work. Identify the business problem before selecting technology.','Reunirme con responsables, observar operaciones reales y entrevistar al personal. Identificar el problema antes de elegir tecnología.']},
{title:['Define','Definir'],description:['Use a paid discovery phase where appropriate: map workflows, assess alternatives, define scope, commercial terms and acceptance criteria.','Aplicar una fase de diagnóstico remunerada cuando corresponda: mapear procesos, evaluar alternativas, definir alcance, términos comerciales y criterios de aceptación.']},
{title:['Prototype','Prototipar'],description:['Design modular, API-first solutions where appropriate. Validate assumptions with prototypes, research and stakeholder feedback.','Diseñar soluciones modulares basadas en APIs cuando corresponda. Validar supuestos mediante prototipos, investigación y retroalimentación.']},
{title:['Deploy','Implementar'],description:['Coordinate AI-assisted engineering with specialized implementation and review agents, GitHub roadmaps, PRs, security tests and readiness gates.','Coordinar ingeniería asistida por IA con agentes especializados en ejecución y revisión, roadmaps en GitHub, PR, pruebas de seguridad y criterios de preparación.']},
{title:['Drive adoption','Facilitar adopción'],description:['Demonstrate workflows, train users, agree on success measures and iterate from pilot feedback before scaling.','Demostrar flujos, capacitar usuarios, acordar métricas de éxito e iterar con retroalimentación del piloto antes de escalar.']}];
export function DeploymentApproach({es}:{es:boolean}){
const t=(c:Copy)=>c[es?1:0];
return <>
<section className="ed-section sun-approach" aria-labelledby="approach-title"><div className="ed-section-heading"><div><span className="ed-kicker">{es?'METODOLOGÍA':'MY APPROACH'}</span><h2 id="approach-title">{es?'Cómo implemento IA':'How I deploy AI'}<span>.</span></h2><p className="ed-work-intro">{es?'Aplico un principio del cine a la IA empresarial: invertir en preproducción antes de ejecutar. Cada caso muestra las etapas realmente alcanzadas.':'I apply a filmmaking principle to enterprise AI: invest in pre-production before execution. This is my working approach; each case shows the stages actually reached.'}</p></div></div>
<div className="sun-steps">{steps.map((s,i)=><article key={s.title[0]}><span className="sun-step-number">0{i+1}</span><h3>{t(s.title)}</h3><p>{t(s.description)}</p></article>)}</div></section>
<SkillsTools es={es}/></>}
