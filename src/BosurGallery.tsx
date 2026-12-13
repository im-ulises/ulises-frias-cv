import { useState } from 'react';
import './bosur-gallery.css';

type Copy = [string, string];
type Screen = {file:string; title:Copy; caption:Copy; group:number};
const groups:Copy[] = [['Operator workflow','Flujo de operador'],['Supervision','Supervisión'],['Quality control','Control de calidad']];
const screens:Screen[] = [
 {file:'01-seleccion-de-perfiles',title:['Profile selection','Selección de perfiles'],caption:['Select the active user on a shared device.','Selecciona el usuario activo en un dispositivo compartido.'],group:0},
 {file:'02-acceso-pin-felipe',title:['PIN access','Acceso con PIN'],caption:['A dedicated sign-in screen for the selected profile.','Pantalla de acceso para el perfil seleccionado.'],group:0},
 {file:'03-inicio-felipe',title:['Daily tasks','Tareas del día'],caption:['The operator sees the current task and upcoming activities.','El operador visualiza su tarea actual y las siguientes actividades.'],group:0},
 {file:'04-captura-barra-caliente',title:['Temperature capture','Captura de temperatura'],caption:['A focused form records the hot-bar temperature.','Un formulario específico registra la temperatura de la barra caliente.'],group:0},
 {file:'05-progreso-felipe',title:['Task progression','Progreso de tareas'],caption:['The workspace advances to the next activity.','El espacio de trabajo avanza a la siguiente actividad.'],group:0},
 {file:'06-captura-limpieza',title:['Cleaning checklist','Registro de limpieza'],caption:['A focused confirmation step for cleaning tasks.','Una confirmación específica para las tareas de limpieza.'],group:0},
 {file:'07-inicio-mari',title:['Operational dashboard','Panel de operaciones'],caption:['Overview of shift progress and items requiring attention.','Vista del progreso del turno y elementos que requieren atención.'],group:1},
 {file:'08-bitacoras-mari',title:['Logbooks','Bitácoras'],caption:['Review operational records in one place.','Consulta de registros operativos en un mismo lugar.'],group:1},
 {file:'09-alertas-mari',title:['Alerts','Alertas'],caption:['Surface issues that require review.','Visualización de incidencias que requieren revisión.'],group:1},
 {file:'10-personal-mari',title:['Staff overview','Vista de personal'],caption:['Access the staff view from the supervisory workspace.','Acceso a la vista de personal desde el espacio de supervisión.'],group:1},
 {file:'11-inicio-esli',title:['Quality dashboard','Panel de calidad'],caption:['A role-specific overview of hygiene progress.','Vista del progreso de higiene específica para el rol.'],group:2},
 {file:'12-calidad-esli',title:['Quality review','Revisión de calidad'],caption:['A dedicated workspace for quality-related items.','Espacio dedicado a elementos relacionados con la calidad.'],group:2},
];
const url=(s:Screen)=>`/case-studies/bosur/${s.file}.webp`;
export function BosurGallery({es}:{es:boolean}) {
 const [active,setActive]=useState(6);
 const t=(c:Copy)=>c[es?1:0];
 const current=screens[active];
 const step=(n:number)=>setActive(i=>(i+n+screens.length)%screens.length);
 return <section className="bosur-gallery" aria-labelledby="bosur-gallery-title">
  <header><span className="ed-kicker">{es?'Interfaz del producto':'Product interface'}</span><h2 id="bosur-gallery-title">{es?'BOSUR Essential, por dentro.':'Inside BOSUR Essential.'}</h2><p>{es?'Explora las pantallas de la aplicación: desde la captura de tareas hasta la supervisión y el control de calidad.':'Explore the application screens, from frontline task capture to supervision and quality control.'}</p></header>
  <div className="bosur-gallery-groups" role="group" aria-label={es?'Flujos':'Workflows'}>{groups.map((g,i)=><button type="button" key={g[0]} aria-pressed={current.group===i} onClick={()=>setActive(screens.findIndex(s=>s.group===i))}>{t(g)}</button>)}</div>
  <figure className="bosur-gallery-figure"><a className="bosur-gallery-image" href={url(current)} target="_blank" rel="noopener noreferrer" aria-label={es?'Abrir captura completa':'Open full-size screenshot'}><img src={url(current)} alt={t(current.title)} width="1920" height="1080" decoding="async" loading="lazy" /></a><figcaption><div><strong>{t(current.title)}</strong><p>{t(current.caption)}</p></div><div className="bosur-gallery-controls"><button type="button" aria-label={es?'Anterior':'Previous'} onClick={()=>step(-1)}>‹</button><span aria-live="polite">{active+1} / {screens.length}</span><button type="button" aria-label={es?'Siguiente':'Next'} onClick={()=>step(1)}>›</button></div></figcaption></figure>
  <div className="bosur-gallery-thumbs" role="group" aria-label={es?'Capturas del flujo':'Workflow screenshots'}>{screens.map((s,i)=>s.group===current.group&&<button type="button" key={s.file} aria-pressed={i===active} onClick={()=>setActive(i)}><img src={url(s)} alt="" width="1920" height="1080" loading="lazy"/><span>{t(s.title)}</span></button>)}</div>
  <p className="bosur-gallery-note">{es?'Las capturas muestran la interfaz y sus flujos; los valores visibles no representan resultados de negocio verificados.':'Screenshots illustrate the interface and its workflows; displayed values are not verified business outcomes.'}</p>
 </section>;
}
