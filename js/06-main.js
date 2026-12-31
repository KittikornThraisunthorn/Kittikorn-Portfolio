{const o=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)),{threshold:.4});document.querySelectorAll('.sc').forEach(x=>o.observe(x))}
