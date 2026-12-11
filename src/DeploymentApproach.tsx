import {SkillsTools} from './SkillsTools';
type Copy=[string,string];
const steps:{title:Copy;description:Copy}[]=[
{title:['Discover','Diagnosticar'],description:['Understand the customer’s goals, current workflows and pain points.','Entender objetivos, procesos actuales y problemas del cliente.']},
{title:['Define','Definir'],description:['Prioritize use cases, scope the solution and align commercial terms with expected value.','Priorizar casos de uso, definir alcance y alinear términos comerciales con el valor esperado.']},
{title:['Prototype','Prototipar'],description:['Use agent workflows, APIs and prototypes to test feasibility with stakeholders.','Usar agentes, APIs y prototipos para validar viabilidad con los interesados.']},
{title:['Deploy','Implementar'],description:['Coordinate engineering, testing, security and readiness gates with the customer.','Coordinar ingeniería, pruebas, seguridad y preparación para producción con el cliente.']},
{title:['Drive adoption','Facilitar adopción'],description:['Train users, agree on success measures and iterate using feedback.','Capacitar usuarios, acordar medidas de éxito e iterar con retroalimentación.']}];
export function DeploymentApproach({es}:{es:boolean}){
const t=(c:Copy)=>c[es?1:0];
return <>
<section className="ed-section sun-approach" aria-labelledby="approach-title"><div className="ed-section-heading"><div><span className="ed-kicker">{es?'METODOLOGÍA':'MY APPROACH'}</span><h2 id="approach-title">{es?'Cómo implemento IA':'How I deploy AI'}<span>.</span></h2><p className="ed-work-intro">{es?'Del problema de negocio a una solución validada. Este es mi enfoque de trabajo; los casos muestran las etapas alcanzadas.':'From customer problem to validated solution. This is my working approach; the cases show which stages have been reached.'}</p></div></div>
<div className="sun-steps">{steps.map((s,i)=><article key={s.title[0]}><span className="sun-step-number">0{i+1}</span><h3>{t(s.title)}</h3><p>{t(s.description)}</p></article>)}</div></section>
<SkillsTools es={es}/></>}
