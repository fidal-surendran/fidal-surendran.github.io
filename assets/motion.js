(() => {
  const bar=document.querySelector('.reading-progress');
  let ticking=false;
  const update=()=>{const range=document.documentElement.scrollHeight-innerHeight; if(bar)bar.style.width=(range>0?Math.max(0,Math.min(100,scrollY/range*100)):0)+'%'; ticking=false;};
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update);}}, {passive:true});
  addEventListener('resize',update);update();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const nodes=document.querySelectorAll('[data-reveal]');
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:0.06,rootMargin:'0px 0px -15px 0px'});
  document.documentElement.classList.add('motion-ready');
  nodes.forEach(n=>io.observe(n));
})();

(() => { const d=document.querySelector('dialog.lightbox');if(!d||!d.showModal)return;const im=d.querySelector('img'),p=d.querySelector('p');let last;document.querySelectorAll('.lightbox-link').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();last=link;im.src=link.href;im.alt=link.querySelector('img').alt;p.textContent=im.alt;d.showModal();}));d.querySelector('button').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{im.removeAttribute('src');if(last)last.focus();});})();
