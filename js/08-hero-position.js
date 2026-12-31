(()=>{const me=document.querySelector('.me'),txt=document.querySelector('.hero .txt');
const at=e=>{let x=e.offsetWidth/2,y=e.offsetHeight/2;for(;e;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}return[x,y]};
const place=()=>{me.style.left=me.style.top='0px';if(innerWidth<700||me.offsetTop>=txt.offsetTop+txt.offsetHeight)return;
const[x,y]=at(me);me.style.left=innerWidth*.73-x+'px';me.style.top='-60px'/* ความสูงรูป: -80px = สูงขึ้นอีก */};
addEventListener('resize',place);addEventListener('load',place);place()})();
