import {useEffect,useState} from 'react';
const ZONE='America/Ciudad_Juarez';
const LAT=31.74, LON=-106.49;
const parts=new Intl.DateTimeFormat('en-CA',{timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const rad=Math.PI/180;
const clamp=(n:number,a:number,b:number)=>Math.min(b,Math.max(a,n));
function solar(now:Date){
  const v=Object.fromEntries(parts.formatToParts(now).map(p=>[p.type,p.value]));
  const y=Number(v.year),m=Number(v.month),d=Number(v.day),h=Number(v.hour),min=Number(v.minute),sec=Number(v.second);
  const localUTC=Date.UTC(y,m-1,d,h,min,sec);
  const offset=(localUTC-Math.floor(now.getTime()/1000)*1000)/60000;
  const day=(Date.UTC(y,m-1,d)-Date.UTC(y,0,1))/86400000+1;
  const gamma=2*Math.PI/365*(day-1);
  const eq=229.18*(.000075+.001868*Math.cos(gamma)-.032077*Math.sin(gamma)-.014615*Math.cos(2*gamma)-.040849*Math.sin(2*gamma));
  const dec=.006918-.399912*Math.cos(gamma)+.070257*Math.sin(gamma)-.006758*Math.cos(2*gamma)+.000907*Math.sin(2*gamma)-.002697*Math.cos(3*gamma)+.00148*Math.sin(3*gamma);
  const ha=Math.acos(clamp((Math.cos(90.833*rad)/(Math.cos(LAT*rad)*Math.cos(dec)))-Math.tan(LAT*rad)*Math.tan(dec),-1,1))/rad;
  const noon=720-4*LON-eq+offset, rise=noon-4*ha, set=noon+4*ha, minutes=h*60+min+sec/60;
  return {time:v.hour+':'+v.minute,rise,set,minutes,daylight:minutes>=rise&&minutes<=set};
}
const fmt=(n:number)=>{const t=Math.round(n);return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
export function LocalTimeCard({es}:{es:boolean}){
  const [now,setNow]=useState(()=>new Date());
  useEffect(()=>{const id=window.setInterval(()=>setNow(new Date()),15000);return()=>window.clearInterval(id)},[]);
  const s=solar(now), progress=clamp((s.minutes-s.rise)/(s.set-s.rise),0,1);
  const x=12+216*progress, y=49-39*4*progress*(1-progress);
  return <article className="sun-metric sun-time"><div className="sun-time-head"><span>{es?'Hora local':'Local time'}</span><span>{s.daylight?(es?'Luz solar':'Daylight'):(es?'Noche':'Night')}</span></div>
    <svg viewBox="0 0 240 62" className="sun-day-arc" role="img" aria-label={(es?'Trayectoria solar aproximada. Amanecer ':'Approximate daylight arc. Sunrise ')+fmt(s.rise)+(es?', atardecer ':', sunset ')+fmt(s.set)}>
      <path d="M12 49 Q120 -29 228 49" fill="none" stroke="#dededb" strokeWidth="1.5"/>
      <path d="M12 49 H228" stroke="#d6d7d2" strokeDasharray="2 4" fill="none"/>
      {s.daylight?<><circle cx={x} cy={y} r="10" fill="#ff7346" opacity=".17"/><circle cx={x} cy={y} r="6.5" fill="#ff7346"/></>:<><circle cx={s.minutes<s.rise?12:228} cy="49" r="8" fill="#dddeda"/><path d={s.minutes<s.rise?"M13 43a6 6 0 1 0 5 8a6 6 0 0 1-5-8":"M229 43a6 6 0 1 0 5 8a6 6 0 0 1-5-8"} fill="#666c76"/></>}
    </svg>
    <div className="sun-time-foot"><strong>{s.time}</strong><span>Ciudad Juárez</span></div>
  </article>
}
