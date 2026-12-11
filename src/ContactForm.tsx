import {useEffect,useRef,useState} from 'react';
import type {FormEvent} from 'react';
import {ArrowUpRight} from 'lucide-react';
type Widget={render:(el:HTMLElement,opts:Record<string,unknown>)=>string;reset:(id:string)=>void;remove:(id:string)=>void};
declare global{interface Window{turnstile?:Widget}}
export function ContactForm({es,email}:{es:boolean;email:string}){
  const [config,setConfig]=useState<{enabled:boolean;siteKey?:string}|null>(null),[token,setToken]=useState(''),[status,setStatus]=useState<'idle'|'sending'|'success'|'error'>('idle');
  const [form,setForm]=useState({name:'',email:'',subject:'',message:''});
  const widget=useRef<HTMLDivElement>(null),widgetId=useRef<string>('');
  useEffect(()=>{const ctrl=new AbortController();fetch('/api/contact',{signal:ctrl.signal}).then(r=>r.ok?r.json():null).then(v=>setConfig(v?.enabled&&typeof v.siteKey==='string'?{enabled:true,siteKey:v.siteKey}:{enabled:false})).catch(()=>{if(!ctrl.signal.aborted)setConfig({enabled:false})});return()=>ctrl.abort()},[]);
  useEffect(()=>{
    if(!config?.enabled||!config.siteKey)return;
    let live=true;const mount=()=>{if(!live||!widget.current||!window.turnstile||widgetId.current)return;widgetId.current=window.turnstile.render(widget.current,{sitekey:config.siteKey,callback:(t:string)=>setToken(t),'expired-callback':()=>setToken(''),'error-callback':()=>setToken(''),theme:'light',action:'contact'})};
    let script=document.querySelector<HTMLScriptElement>('script[data-contact-turnstile]');
    if(!script){script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;script.dataset.contactTurnstile='1';document.head.appendChild(script)}
    script.addEventListener('load',mount);mount();
    return()=>{live=false;script?.removeEventListener('load',mount);if(widgetId.current)window.turnstile?.remove(widgetId.current);widgetId.current='';setToken('')};
  },[config]);
  const mailto='mailto:'+email+'?subject='+encodeURIComponent(form.subject||'Portfolio inquiry')+'&body='+encodeURIComponent(form.message+(form.name?'\n\n'+form.name:'')+(form.email?'\n'+form.email:''));
  const submit=async(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();if(!config?.enabled||!token||status==='sending')return;setStatus('sending');const data=new FormData(e.currentTarget);try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form,website:String(data.get('website')||''),token})});const body=await r.json();if(!r.ok||body.ok!==true)throw Error('send failed');setStatus('success');setForm({name:'',email:'',subject:'',message:''})}catch{setStatus('error')}finally{setToken('');if(widgetId.current)window.turnstile?.reset(widgetId.current)}};
  return <form className="sun-contact-form" onSubmit={submit}>
    <div className="sun-contact-fields">
      <label>{es?'Nombre':'Name'}<input name="name" autoComplete="name" required maxLength={100} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
      <label>{es?'Correo electrónico':'Email address'}<input name="email" type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
    </div>
    <label>{es?'Asunto':'Subject'}<input name="subject" required maxLength={150} value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/></label>
    <label>{es?'Mensaje':'Message'}<textarea name="message" required minLength={10} maxLength={4000} rows={6} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label>
    <div className="sun-contact-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <p className="sun-contact-privacy">{es?'Usaré tus datos solo para responder a tu mensaje. No incluyas información sensible.':'I’ll use your information only to respond to your message. Please do not include sensitive information.'}</p>
    {config?.enabled&&<div ref={widget}/>}
    {config===null?<p role="status">{es?'Comprobando disponibilidad del formulario…':'Checking form availability…'}</p>:config.enabled?<button type="submit" className="ed-primary" disabled={!token||status==='sending'}>{status==='sending'?(es?'Enviando…':'Sending…'):(es?'Enviar mensaje':'Send message')} <ArrowUpRight size={15}/></button>:<><p role="status">{es?'El envío directo aún no está habilitado. Puedes abrir un borrador en tu aplicación de correo.':'Direct sending is not enabled yet. You can open a draft in your email app.'}</p><a className="ed-primary" href={mailto}>{es?'Abrir borrador de correo':'Open email draft'} <ArrowUpRight size={15}/></a></>}
    {status==='success'&&<p role="status" className="sun-form-success">{es?'Mensaje enviado. Gracias por contactarme.':'Message sent. Thank you for reaching out.'}</p>}
    {status==='error'&&<p role="alert" className="sun-form-error">{es?'No se pudo enviar. Intenta nuevamente o usa el correo directo.':'Could not send. Try again or use direct email.'}</p>}
  </form>
}
