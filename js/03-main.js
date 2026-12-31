if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const el=document.getElementById('type'),w=['people-data analyst','confident MC','patient AI coach','team problem solver'];let i=0,n=w[0].length,dir=-1;
(function t(){n+=dir;el.textContent=w[i].slice(0,n);let ms=dir>0?75:35;if(n===w[i].length){dir=-1;ms=1800}else if(n===0){dir=1;i=(i+1)%w.length}setTimeout(t,ms)})();
const me=document.querySelector('.me');addEventListener('pointermove',e=>{me.style.translate=`${(e.clientX/innerWidth-.5)*-18}px ${(e.clientY/innerHeight-.5)*-12}px`})}
