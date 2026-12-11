
// ===================== GSAP ANIMATIONS =====================
function initAnimations(){
  gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);

  // Hero
  gsap.from('.hero-eyebrow',{y:30,opacity:1,duration:0.8,ease:'power3.out',delay:0.2});
  gsap.from('.hero-headline .reveal-up',{y:80,opacity:1,duration:1,stagger:0.12,ease:'power3.out',delay:0.4});
  gsap.from('.hero-sub',{y:30,opacity:1,duration:0.8,ease:'power3.out',delay:1});
  gsap.from('.hero-ctas',{y:30,opacity:1,duration:0.8,ease:'power3.out',delay:1.2});
  gsap.from('.hero-stat',{y:30,opacity:1,duration:0.8,stagger:0.15,ease:'power3.out',delay:1.5});

  // Counters
  document.querySelectorAll('.counter').forEach(el=>{
    const t=parseInt(el.dataset.target);
    gsap.to(el,{duration:2,ease:'power1.out',delay:1.8,
      onUpdate:function(){const v=Math.round(this.progress()*t);el.textContent=v;}
    });
  });

  // Scroll reveals
  gsap.utils.toArray('.reveal-up,.reveal-scale,.reveal-right').forEach(el=>{
    if(el.closest('.hero'))return;
    const isRight=el.classList.contains('reveal-right');
    const isScale=el.classList.contains('reveal-scale');
    const props={};
    if(isRight)props.x=40;else if(isScale){props.scale=0.92;}else{props.y=40;}
    gsap.fromTo(el,props,{
      x:0,y:0,scale:1,opacity:1,duration:0.8,ease:'power3.out',
      scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none none'}
    });
  });

  // Parallax hero bg
  gsap.to('.hero-bg-grid',{y:-100,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  // Marquee speed
  const mt=document.querySelector('.marquee-track');
  ScrollTrigger.create({trigger:'.marquee-section',start:'top bottom',end:'bottom top',onUpdate:self=>{mt.style.animationDuration=Math.max(10,30-self.velocity/50)+'s';}});
};

// ===================== FILTER SYSTEM =====================
/*(function(){
  document.querySelectorAll('.projects-filter').forEach(fb=>{
    const btns=fb.querySelectorAll('.filter-btn');
    const section=fb.closest('.section');
    if(!section)return;
    // Find the grid after the filter bar
    const allGrids=section.querySelectorAll('.brand-grid,.motion-grid,.ai-gallery');
    let grid=allGrids[0];

    btns.forEach(btn=>{
      btn.addEventListener('click',()=>{
        btns.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const filter=btn.dataset.filter;
        // Find items
        let items;
        if(grid.classList.contains('brand-grid'))items=grid.querySelectorAll('.brand-item');
        else if(grid.classList.contains('motion-grid'))items=grid.querySelectorAll('.motion-item');
        else items=grid.querySelectorAll('.ai-gallery-item');

        items.forEach(item=>{
          const cat=item.dataset.category;
          if(filter==='all'||cat===filter){
            item.className=item.className.replace(/filter-\w+/g,'').trim();
            item.classList.add('filter-visible');
          }else{
            item.className=item.className.replace(/filter-\w+/g,'').trim();
            item.classList.add('filter-dimmed');
          }
        });
      });
    });
  });
})();
*/


// ===================== CONTACT FORM =====================
/*(function(){
  const form=document.getElementById('contactForm');
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const fd=new FormData(form);
    const msg=encodeURIComponent(`Hola Luciano! 👋\n\n*Nombre:* ${fd.get('name')}\n*Email:* ${fd.get('email')}\n*Proyecto:* ${fd.get('project')}\n*Mensaje:* ${fd.get('message')}`);
    window.open(`https://wa.me/5491100000000?text=${msg}`,'_blank');
    const btn=form.querySelector('.btn-primary');
    const orig=btn.textContent;
    btn.textContent='✓ Enviado!';
    btn.style.background='#00cc6a';
    setTimeout(()=>{btn.textContent=orig;btn.style.background='';form.reset();},2000);
  });
})();*/
