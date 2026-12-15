// Generate two-page CV PDFs with the portfolio's Switzer typeface and design tokens.
import { readFileSync, mkdirSync, createWriteStream } from 'node:fs';
import { createRequire } from 'node:module';
import { finished } from 'node:stream/promises';
const require = createRequire(new URL('./pdf-deps/package.json', import.meta.url));
const PDFDocument = require('pdfkit');
const cssURL = 'https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap';
async function loadSwitzer() {
  const response = await fetch(cssURL, {signal:AbortSignal.timeout(30000)});
  if (!response.ok) throw Error('Fontshare CSS HTTP '+response.status);
  const css = await response.text();
  const faces = [...css.matchAll(/@font-face\s*\{([^}]+)\}/g)].map(m=>m[1]);
  const fonts = {};
  for (const weight of [400,500,600]) {
    const face = faces.find(f=>new RegExp('font-weight\\s*:\\s*'+weight+'\\s*;').test(f) && !/font-style\s*:\s*italic/.test(f));
    if(!face) throw Error('Missing Switzer weight '+weight);
    const sources = [...face.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)\s*format\(\s*['"]?([^'")]+)['"]?\s*\)/g)];
    const source = sources.find(m=>/truetype|opentype/i.test(m[2])) || sources.find(m=>m[2]==='woff') || sources.find(m=>m[2]==='woff2');
    if(!source) throw Error('No supported font source for weight '+weight);
    const url = new URL(source[1],cssURL);
    if(url.protocol!=='https:' || !/(^|\.)fontshare\.com$/.test(url.hostname)) throw Error('Unexpected font host');
    const file = await fetch(url,{signal:AbortSignal.timeout(30000)});
    if(!file.ok) throw Error('Switzer font HTTP '+file.status);
    fonts[weight]=Buffer.from(await file.arrayBuffer());
    console.log('Loaded Switzer',weight,source[2],fonts[weight].length);
  }
  return fonts;
}
const fonts = await loadSwitzer();
const portrait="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";
function parseLiteral(s){let i=0;const ws=()=>{while(i<s.length&&/\s/.test(s[i]))i++};function read(){ws();let c=s[i++];if(c==="'"||c==='"'){let v="";while(i<s.length){let x=s[i++];if(x===c)return v;if(x==="\\"){let e=s[i++];v+=({n:"\n",r:"\r",t:"\t"})[e]??e}else v+=x}throw Error("unclosed string")}if(c==="["||c==="{"){const arr=c==="[",v=arr?[]:{},end=arr?"]":"}";ws();while(s[i]!==end){if(arr)v.push(read());else{ws();let k;if(s[i]==="'"||s[i]==='"')k=read();else{k=s.slice(i).match(/^[A-Za-z_$][\w$]*/)?.[0];if(!k)throw Error("bad key");i+=k.length}ws();if(s[i++]!==":")throw Error("expected colon");v[k]=read()}ws();if(s[i]===end)break;if(s[i++]!==",")throw Error("expected comma");ws()}i++;return v}throw Error("unsupported token "+c)}return read()}
async function generate(app,profile,photo) {
 const read=(s,p)=>{const i=s.indexOf(p);if(i<0)throw Error("Missing "+p);return parseLiteral(s.slice(i+p.length))};
 const d={};for(const k of ["profile","signals","signalsEs","experience","experienceEs","skills","skillsEs"])d[k]=read(profile,"export const "+k+" = ");
 const titles=read(app,"const titles: Record<string, [string,string]> = "),summaries=read(app,"const summaries: Record<string, [string,string]> = ");
 const jpeg=Buffer.from(photo,'base64');
 const W=595.28,H=841.89,M=31,C=W-2*M;
 // Match final light-mode tokens in sunroom-direction.css.
 const dark="#141413",muted="#6b6a66",green="#52694f",line="#deddd7",warm="#efeeea",off="#f4f3ef",white="#ffffff";
 function register(doc){for(const w of [400,500,600])doc.registerFont('Switzer'+w,fonts[w]);return doc}
 const measurement=register(new PDFDocument({autoFirstPage:false}));
 const weight=b=>typeof b==='number'?b:b?600:400;
 const tracking=(size,w)=>size>=12?-size*.035:0;
 const bw=(s,z,b=false)=>measurement.font('Switzer'+weight(b)).fontSize(z).widthOfString(String(s),{characterSpacing:tracking(z,weight(b))})+0.6;
 const wrap=(s,w,z,b=false)=>{let out=[],row="";for(const word of String(s).split(/\s+/)){if(!word)continue;let t=row?row+" "+word:word;if(row&&bw(t,z,b)>w){out.push(row);row=word}else row=t}if(row)out.push(row);return out};
 function page(){return {ops:[],links:[],max:0}}
 function text(pg,x,y,s,z,b=false,col=dark){pg.ops.push({type:'text',x,y,s,z,w:weight(b),col});pg.max=Math.max(pg.max,y+z)}
 function block(pg,x,y,s,w,z,b=false,col=muted,leading=1.28){const ls=wrap(s,w,z,b);for(const l of ls){if(pg)text(pg,x,y,l,z,b,col);y+=z*leading}return y}
 function rect(pg,x,y,w,h,r,fill,stroke=line){pg.ops.push({type:'rect',x,y,w,h,r,fill,stroke});pg.max=Math.max(pg.max,y+h)}
 function photoCircle(pg,x,y,s){pg.ops.push({type:'photo',x,y,s})}
 function section(pg,y,label,z){text(pg,M,y,label,17*z,400);return y+23*z}
 function card(pg,x,y,w,e,scale,project=false){const pad=10*scale,z=9.5*scale,ls=1.25;let t=y+pad;const inner=w-2*pad;
  const body=(target)=>{let q=t;q=block(target,x+pad,q,e.label,inner,7.2*scale,true,green,1.25)+3*scale;q=block(target,x+pad,q,e.name,inner,12.5*scale,400,dark,1.18)+3*scale;q=block(target,x+pad,q,e.sub,inner,z,500,dark,ls)+4*scale;q=block(target,x+pad,q,e.body,inner,z,false,muted,ls)+4*scale;for(const b of e.bullets){if(target)text(target,x+pad,q,"•",z,false,green);q=block(target,x+pad+10*scale,q,b,inner-10*scale,z,false,muted,ls)+2*scale}return q+pad-2*scale};
  const end=body(null);if(pg){rect(pg,x,y,w,end-y,13,project?off:white);body(pg)}return end;
 }
 function skill(pg,x,y,w,k,v,s){const pad=9*s;let z=8.7*s;let end=block(null,x+pad,y+pad,k,w-2*pad,7.3*s,true,green,1.2)+4*s;end=block(null,x+pad,end,v.join(" · "),w-2*pad,z,false,muted,1.25)+pad;if(pg){rect(pg,x,y,w,end-y,12,white);let q=block(pg,x+pad,y+pad,k,w-2*pad,7.3*s,true,green,1.2)+4*s;block(pg,x+pad,q,v.join(" · "),w-2*pad,z,false,muted,1.25)}return end}
 function link(pg,x,y,label,url,z){text(pg,x,y,label,z,false,green);pg.links.push({x,y,w:bw(label,z),h:z+3,url});return x+bw(label,z)+12}
 function draw(track,lang,scale,which){const es=lang==="es",ix=es?1:0,pg=page(),title=titles[track][ix],pro=d.profile;let y=M;
  if(which===1){let pad=15*scale,sz=80*scale,tx=M+pad,tw=C-2*pad-sz-17*scale;let h1=31*scale;let q=y+pad;const header=target=>{let t=q;t=block(target,tx,t,es?"EXPERIENCIA PROFESIONAL":"PROFESSIONAL EXPERIENCE",tw,7.5*scale,true,green)+7*scale;t=block(target,tx,t,"Ulises Frías.",tw,h1,400,dark,1.1)+6*scale;t=block(target,tx,t,title,tw,13.5*scale,500,green,1.2)+7*scale;t=block(target,tx,t,summaries[track][ix],tw,10*scale,false,muted,1.3);return t};
  let end=Math.max(header(null)+pad,y+sz+2*pad);rect(pg,M,y,C,end-y,16,warm);header(pg);photoCircle(pg,M+C-pad-sz,y+pad,sz);y=end+8*scale;
  const z=8*scale;let x=M+3;const country=es?"México · Inglés / Español":"Mexico · English / Spanish";text(pg,x,y,country,z,false,muted);x+=bw(country,z)+11;
  x=link(pg,x,y,pro.email,"mailto:"+pro.email,z);x=link(pg,x,y,"ulisesfrias.com",pro.portfolio,z);x=link(pg,x,y,"LinkedIn",pro.linkedin,z);link(pg,x,y,"GitHub",pro.github,z);
  y+=18*scale;y=section(pg,y,es?"Experiencia.":"Experience.",scale);const order=track==="creative"?[0,2,3,1]:track==="product"?[0,1,3,2]:[0,1,2,3];const ex=es?d.experienceEs:d.experience;
  for(const i of order){const v=ex[i];y=card(pg,M,y,C,{label:v.year,name:v.company,sub:v.role,body:v.description,bullets:v.bullets},scale)+6*scale}
  }else{const z=10*scale;text(pg,M,y,"Ulises Frías.",13*scale,400,dark);text(pg,M+C-bw(title,z),y+2*scale,title,z,false,muted);y+=23*scale;
  y=section(pg,y,es?"Proyectos seleccionados.":"Selected work.",scale);const fo=track==="creative"?[3,1,4]:track==="product"?[2,0,3]:track==="deployment"?[0,1,2,4]:[0,3,2];const sig=es?d.signalsEs:d.signals;const gap=7*scale,cw=(C-gap)/2;for(let n=0;n<fo.length;n+=2){const v=sig[fo[n]],e={label:v.label,name:v.name,sub:v.title,body:v.body,bullets:v.proof};let a=card(pg,M,y,n+1<fo.length?cw:C,e,scale,true),b=a;if(n+1<fo.length){const v=sig[fo[n+1]];b=card(pg,M+cw+gap,y,cw,{label:v.label,name:v.name,sub:v.title,body:v.body,bullets:v.proof},scale,true)}y=Math.max(a,b)+gap}
  const caseTitle=es?"Proyectos de IA e ingeniería":"Selected AI & engineering projects";const caseBody=es?"Software empresarial, agentes con gobernanza, infraestructura distribuida e integraciones de IA. Explora el problema, mi contribución, arquitectura, despliegue y evidencia de cada caso.":"Enterprise workflow software, governed AI agents, distributed infrastructure and applied AI integrations. Explore the challenge, my contribution, architecture, deployment and evidence for each project.";let end=block(null,M+10*scale,y+8*scale,caseTitle,C-20*scale,9.5*scale,true,green)+3*scale;end=block(null,M+10*scale,end,caseBody,C-20*scale,8.5*scale,false,muted)+14*scale;rect(pg,M,y,C,end-y+5*scale,9,"#e9eee5","#e9eee5");let q=block(pg,M+10*scale,y+8*scale,caseTitle,C-20*scale,9.5*scale,true,green)+3*scale;q=block(pg,M+10*scale,q,caseBody,C-20*scale,8.5*scale,false,muted);link(pg,M+10*scale,q,"ulisesfrias.com/#case-studies","https://ulisesfrias.com/#case-studies",8*scale);y=end+12*scale;
  y=section(pg,y,es?"Capacidades.":"Capabilities.",scale);const entries=Object.entries(es?d.skillsEs:d.skills);for(let n=0;n<entries.length;n+=2){let a=skill(pg,M,y,cw,...entries[n],scale),b=a;if(entries[n+1])b=skill(pg,M+cw+gap,y,cw,...entries[n+1],scale);y=Math.max(a,b)+gap}}
  pg.bottom=Math.max(y,pg.max);return pg;
 }
 async function output(track,lang){
  let pages=[];
  for(let which=1;which<=2;which++){
    let pg;for(let s=1;s>=.79;s-=.025){pg=draw(track,lang,s,which);if(pg.bottom<H-M-13){pg.scale=s;break}}
    if(!pg.scale)throw Error("Content does not fit "+track+lang+" page "+which+" "+pg.bottom);
    text(pg,M,H-24,"ulisesfrias.com",7.5,false,green);text(pg,W-M-27,H-24,`0${which} / 02`,7.5,false,muted);pages.push(pg)
  }
  const doc=register(new PDFDocument({autoFirstPage:false,size:[W,H],margin:0,compress:true,info:{Title:'Ulises Frías — '+titles[track][lang==='es'?1:0],Author:'Ulises Frías'},lang}));
  const file=createWriteStream('public/cv/ulises-frias-'+track+'-'+lang+'.pdf');
  doc.pipe(file);
  for(const p of pages){
    doc.addPage({size:[W,H],margin:0});
    for(const op of p.ops){
      if(op.type==='rect'){doc.save().lineWidth(.55).roundedRect(op.x,op.y,op.w,op.h,op.r).fillAndStroke(op.fill,op.stroke).restore()}
      else if(op.type==='photo'){doc.save().circle(op.x+op.s/2,op.y+op.s/2,op.s/2).clip().image(jpeg,op.x,op.y,{width:op.s,height:op.s}).restore()}
      else if(op.type==='text'){
        doc.font('Switzer'+op.w).fontSize(op.z).fillColor(op.col)
          .text(op.s,op.x,op.y,{lineBreak:false,characterSpacing:tracking(op.z,op.w)});
      }
    }
    for(const l of p.links)doc.link(l.x,l.y,l.w,l.h,l.url);
  }
  doc.end();await finished(file);
  console.log('CV PDF:',track,lang,pages.map(p=>+p.scale.toFixed(3)),pages.map(p=>+p.bottom.toFixed(1)));
 }
 mkdirSync('public/cv',{recursive:true});
 for(const track of ["general","deployment","product","creative"])for(const lang of ["en","es"])await output(track,lang);
 measurement.end();
}
const app=readFileSync('src/App.tsx','utf8');
const profile=readFileSync('src/data/profile.ts','utf8');
await generate(app,profile,portrait);
