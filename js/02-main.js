(()=>{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$$=q=>document.querySelectorAll(q),bar=document.querySelector('.bar'),bot=document.querySelector('.bot');
const see=(els,fn,o)=>{const io=new IntersectionObserver(es=>es.forEach(e=>fn(e,io)),o);els.forEach(x=>io.observe(x))};
if(!still){$$('.card').forEach(c=>c.classList.add('off'));see($$('.card'),e=>e.isIntersecting&&e.target.classList.remove('off'),{rootMargin:'0px 0px -60px'});
see($$('[data-n]'),(e,io)=>{if(!e.isIntersecting)return;io.unobserve(e.target);const n=+e.target.dataset.n,t0=performance.now();const go=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1400));e.target.textContent=Math.round(n*k).toLocaleString();k<1&&requestAnimationFrame(go)};requestAnimationFrame(go)})}
see($$('section'),e=>{if(e.isIntersecting)$$('.top a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))},{rootMargin:'-45% 0px -50%'});
addEventListener('scroll',()=>{const k=scrollY/(document.body.scrollHeight-innerHeight||1);bar.style.transform=`scaleX(${k})`;if(!still){bot.style.rotate=Math.sin(k*30)*14+'deg';}},{passive:true});
$$('.vid video').forEach(v=>{const show=()=>{v.parentElement.hidden=false;document.querySelector('#video').hidden=false};v.readyState?show():v.addEventListener('loadedmetadata',show)});
})();
