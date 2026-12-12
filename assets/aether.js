/* AETHER — progressive enhancement; original content stays in place */
(()=>{"use strict";
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const btn=(label,fn)=>{const b=document.createElement("button");b.type="button";b.className="ae-button";b.textContent=label;b.addEventListener("click",fn);return b;};
if(document.body.classList.contains("aether-gallery")){
 const sections=$$("main > section"), figures=sections.flatMap(s=>$$(".grid > figure",s));
 const controls=document.createElement("div");controls.className="ae-filter";controls.setAttribute("role","search");
 const label=document.createElement("label");label.htmlFor="ae-search";label.textContent="Search the visual archive";label.className="ae-kicker";
 const input=document.createElement("input");input.type="search";input.id="ae-search";input.className="ae-search";input.placeholder="Search titles, categories or image numbers";
 const filters=document.createElement("div");filters.className="ae-actions";filters.setAttribute("aria-label","Filter by category");
 const status=document.createElement("p");status.className="ae-status";status.setAttribute("role","status");
 let category="all";const options=[["all","All"],...sections.map(s=>[s.id,$("h2",s).textContent])];const buttons=[];
 function apply(){const q=input.value.trim().toLowerCase();let count=0;sections.forEach(s=>{let n=0;$$(".grid > figure",s).forEach(f=>{const hay=(f.textContent+" "+$("img",f).getAttribute("src")+" "+$("h2",s).textContent).toLowerCase();f.hidden=(category!=="all"&&category!==s.id)||!q.split(/\s+/).every(w=>hay.includes(w));if(!f.hidden){n++;count++;}});s.hidden=n===0;});buttons.forEach(([id,b])=>b.setAttribute("aria-pressed",String(id===category)));status.textContent=count+" of "+figures.length+" photographs and literary images"+(count===0?" — try another search.":"");}
 options.forEach(([id,name])=>{const b=btn(name,()=>{category=id;apply();});buttons.push([id,b]);filters.append(b);});input.addEventListener("input",apply);$("main > nav a").forEach(a=>a.addEventListener("click",()=>{category="all";input.value="";apply();}));controls.append(label,document.createElement("br"),input,filters,status);$("main > nav").after(controls);apply();
 const d=$("#viewer"),im=$("img",d),cap=$("#viewer-caption",d),nav=document.createElement("div");nav.className="ae-viewer-controls";
 const position=document.createElement("span");position.className="ae-status";position.setAttribute("aria-live","polite");
 const visible=()=>figures.filter(f=>!f.hidden);
 const current=()=>visible().findIndex(f=>$("img",f).src===im.src);
 const update=()=>{const i=current(),n=visible().length;position.textContent=i<0?"":(i+1)+" / "+n;prev.disabled=next.disabled=n<2;};
 function move(delta){const arr=visible();if(!arr.length)return;const i=(Math.max(0,current())+delta+arr.length)%arr.length;const img=$("img",arr[i]);im.src=img.src;im.alt=img.alt;cap.textContent=img.alt;update();}
 const prev=btn("← Previous",()=>move(-1)),next=btn("Next →",()=>move(1));nav.append(prev,position,next);d.append(nav);
 new MutationObserver(update).observe(im,{attributes:true,attributeFilter:["src"]});
 d.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}});
}
if(document.body.classList.contains("aether-reader")){
 const main=$("main");if(!main)return;
 const tools=document.createElement("div");tools.className="ae-reader-tools";tools.setAttribute("role","group");tools.setAttribute("aria-label","Reading controls");
 const focus=btn("Focus reading",()=>{const on=document.body.classList.toggle("ae-focus");focus.setAttribute("aria-pressed",String(on));});
 const size=btn("Larger text",()=>{const on=document.body.classList.toggle("ae-large");size.setAttribute("aria-pressed",String(on));});
 focus.setAttribute("aria-pressed","false");size.setAttribute("aria-pressed","false");tools.append(focus,size);main.prepend(tools);
 const progress=document.createElement("div");progress.className="ae-reader-progress";progress.setAttribute("aria-hidden","true");document.body.append(progress);
 let pending=false;function refresh(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,Math.max(0,100*scrollY/max)):0)+"%";pending=false;}
 addEventListener("scroll",()=>{if(!pending){pending=true;requestAnimationFrame(refresh);}},{passive:true});addEventListener("resize",refresh);size.addEventListener("click",refresh);focus.addEventListener("click",refresh);refresh();
}
})();