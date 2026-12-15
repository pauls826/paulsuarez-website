// Phone menu: tucks away while scrolling down, slides back when scrolling up.
(()=>{
  const r=document.documentElement, top=document.querySelector('.bar > .wrap'), m=document.querySelector('.mnav');
  if(!top||!m) return;
  const size=()=>r.style.setProperty('--barh',top.offsetHeight+'px');
  size(); addEventListener('resize',size); if(document.fonts) document.fonts.ready.then(size);
  r.classList.add('menu-js');
  let last=scrollY;
  addEventListener('scroll',()=>{
    const y=Math.max(0,scrollY);
    if(y<160){r.classList.remove('menu-away'); last=y; return;}
    if(Math.abs(y-last)<12) return;
    r.classList.toggle('menu-away',y>last); last=y;
  },{passive:true});
})();
