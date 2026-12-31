document.querySelectorAll('.card>img').forEach(i=>i.onclick=()=>{const d=document.querySelector('dialog');d.innerHTML=`<img src="${i.getAttribute('src')}" alt="${i.alt}">`;d.showModal()})
