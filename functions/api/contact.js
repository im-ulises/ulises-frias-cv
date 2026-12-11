const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const configured=env=>Boolean(env.TURNSTILE_SITE_KEY&&env.TURNSTILE_SECRET_KEY&&env.RESEND_API_KEY&&env.CONTACT_FROM&&env.CONTACT_TO);
export function onRequestGet({env}){return json(configured(env)?{enabled:true,siteKey:env.TURNSTILE_SITE_KEY}:{enabled:false})}
export async function onRequestPost({request,env}){
  if(!configured(env))return json({ok:false,error:'not_configured'},503);
  if(request.headers.get('Origin')!==new URL(request.url).origin)return json({ok:false,error:'origin'},403);
  if(!request.headers.get('Content-Type')?.startsWith('application/json'))return json({ok:false,error:'content_type'},415);
  let data;try{const reader=request.body?.getReader();if(!reader)return json({ok:false,error:'invalid'},400);const decoder=new TextDecoder();let total=0,raw='';while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>20000){await reader.cancel();return json({ok:false,error:'too_large'},413)}raw+=decoder.decode(value,{stream:true})}raw+=decoder.decode();data=JSON.parse(raw)}catch{return json({ok:false,error:'invalid'},400)}
  if(!data||typeof data!=='object')return json({ok:false,error:'invalid'},400);
  const val=k=>typeof data[k]==='string'?data[k].trim():'';
  const name=val('name'),email=val('email'),subject=val('subject'),message=val('message'),token=val('token');
  if(val('website')||!name||name.length>100||!email||email.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||/[\r\n]/.test(name+email+subject)||!subject||subject.length>150||message.length<10||message.length>4000||!token||token.length>2048)return json({ok:false,error:'invalid'},400);
  try{
    const verification=new URLSearchParams({secret:env.TURNSTILE_SECRET_KEY,response:token});const ip=request.headers.get('CF-Connecting-IP');if(ip)verification.set('remoteip',ip);
    const vr=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:verification,signal:AbortSignal.timeout(10000)});
    const v=await vr.json();if(!vr.ok||!v.success||v.action!=='contact'||v.hostname!==new URL(request.url).hostname)return json({ok:false,error:'verification'},400);
    const send=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:env.CONTACT_FROM,to:[env.CONTACT_TO],reply_to:email,subject:'Portfolio inquiry: '+subject,text:'Name: '+name+'\nEmail: '+email+'\n\n'+message}),signal:AbortSignal.timeout(10000)});
    if(!send.ok)return json({ok:false,error:'delivery'},502);
    const result=await send.json();if(typeof result.id!=='string'||!result.id)return json({ok:false,error:'delivery'},502);
    return json({ok:true});
  }catch{return json({ok:false,error:'delivery'},502)}
}
