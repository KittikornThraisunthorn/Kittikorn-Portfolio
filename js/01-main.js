// Duplicate marquee rows for seamless infinite scrolling
['mRow1','mRow2'].forEach(id=>{
  const row=document.getElementById(id);
  if(row) [...row.children].forEach(p=>{const n=p.cloneNode(true);n.classList.add('copy');n.setAttribute('aria-hidden','true');row.appendChild(n)});
});

// Skill filter tabs
document.querySelectorAll('.stab').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.stab').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f=btn.dataset.filter;
    document.querySelectorAll('.sk-pill').forEach(pill=>{
      pill.classList.toggle('dim', f!=='all' && pill.dataset.cat!==f);
    });
  });
});

const F=c=>`<svg viewBox="-20 -20 40 40"><path d="M0-18L4-4 18 0 4 4 0 18-4 4-18 0-4-4Z" fill="${c}"/></svg>`,c=['#d4af37','#8b5cf6','#b794f6','#f3d98b'];

const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.remove('wait')),{rootMargin:'0px 0px -80px'});
document.querySelectorAll('h2').forEach((h,i)=>{h.insertAdjacentHTML('afterbegin',F(c[i%4]).replace('<svg','<svg class="fl"'));h.classList.add('wait');io.observe(h)});

const d=document.querySelector('dialog');document.querySelectorAll('.cert').forEach(b=>b.onclick=()=>{d.innerHTML=b.querySelector('img').outerHTML;d.showModal()});d.onclick=()=>d.close();
