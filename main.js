(function(){
  var bar=document.getElementById('mobile-cta'), hero=document.getElementById('hero-cta');
  function setBar(on){bar.classList.toggle('show',on);bar.setAttribute('aria-hidden',on?'false':'true');
    bar.querySelectorAll('a').forEach(function(a){a.tabIndex=on?0:-1;});}
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(e){
      var r=e[0]; setBar(!r.isIntersecting && r.boundingClientRect.top<0);
    },{threshold:0,rootMargin:'-64px 0px 0px 0px'}).observe(hero);
  } else {
    window.addEventListener('scroll',function(){setBar(hero.getBoundingClientRect().bottom<0)},{passive:true});
  }
  var dlg=document.getElementById('lightbox'), stage=document.getElementById('lb-stage'), cap=document.getElementById('lb-cap');
  document.querySelectorAll('[data-zoom]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=document.createElement('div'); t.innerHTML=(document.documentElement.lang==='es'&&b.dataset.capEs)||b.dataset.cap; var img=document.createElement('img'); img.id='lb-img'; img.src=b.dataset.zoom; img.alt=t.textContent; stage.replaceChildren(img); cap.textContent=t.textContent;
      if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open','');
    });
  });
  dlg.addEventListener('click',function(e){ if(!e.target.closest('img')) dlg.close(); });
  dlg.querySelector('.lb-close').addEventListener('click',function(){dlg.close();});

  /* Manual layout carousels: swipe (native scroll-snap), dots, arrows, arrow keys. Never auto-rotates. */
  function pillLabel(dot){var en=(dot.getAttribute('data-en-aria-label')||dot.getAttribute('aria-label')||'').replace(/^Show /,''); var es=(dot.getAttribute('data-es-aria-label')||'').replace(/^Mostrar /,'')||en; return '<span class="l-en" lang="en">'+en+'</span><span class="l-es" lang="es">'+es.charAt(0).toUpperCase()+es.slice(1)+'</span>';}
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-carousel]').forEach(function(root){
    var track=root.querySelector('.car-track'), slides=[].slice.call(track.querySelectorAll('.car-slide')),
        dots=[].slice.call(root.querySelectorAll('.car-dot')), pill=root.querySelector('.car-pill'),
        prev=root.querySelector('.car-arrow.prev'), next=root.querySelector('.car-arrow.next'), n=slides.length, idx=0, raf=0;
    function setActive(i){
      if(i===idx && root.dataset.ready) return;
      idx=i; root.dataset.ready='1';
      dots.forEach(function(d,k){ var on=k===i; d.classList.toggle('on',on); d.setAttribute('aria-selected',on?'true':'false'); d.tabIndex=on?0:-1; });
      slides.forEach(function(s,k){ var on=k===i; s.tabIndex=on?0:-1; if(on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden','true'); });
      if(pill) pill.innerHTML=pillLabel(dots[i]);
    }
    function go(i,smooth){
      i=(i+n)%n;
      track.scrollTo({left:i*track.clientWidth,behavior:(smooth&&!reduce)?'smooth':'auto'});
      setActive(i);
    }
    track.addEventListener('scroll',function(){
      if(raf) return;
      raf=requestAnimationFrame(function(){ raf=0; var w=track.clientWidth||1; setActive(Math.max(0,Math.min(n-1,Math.round(track.scrollLeft/w)))); });
    },{passive:true});
    dots.forEach(function(d,k){ d.addEventListener('click',function(){ go(k,true); }); });
    prev.addEventListener('click',function(){ go(idx-1,true); });
    next.addEventListener('click',function(){ go(idx+1,true); });
    root.addEventListener('keydown',function(e){
      if(e.target.closest&&e.target.closest('.car-slide, .car-track, .car-dot')){
        if(e.key==='ArrowLeft'){ e.preventDefault(); go(idx-1,true); }
        else if(e.key==='ArrowRight'){ e.preventDefault(); go(idx+1,true); }
      }
    });
    window.addEventListener('resize',function(){ track.scrollTo({left:idx*track.clientWidth,behavior:'auto'}); });
    setActive(0);
  });
/* Refresh carousel pills and an open lightbox caption when the site language changes. */
document.addEventListener('daymark:langchange',function(){
  document.querySelectorAll('[data-carousel]').forEach(function(root){
    var pill=root.querySelector('.car-pill'), on=root.querySelector('.car-dot.on');
    if(pill&&on) pill.innerHTML=pillLabel(on);
  });
  var img=document.getElementById('lb-img'), cap=document.getElementById('lb-cap');
  if(img&&cap){
    var b=[].slice.call(document.querySelectorAll('[data-zoom]')).filter(function(x){return x.dataset.zoom===img.getAttribute('src');})[0];
    if(b){ var t=document.createElement('div'); t.innerHTML=(document.documentElement.lang==='es'&&b.dataset.capEs)||b.dataset.cap; img.alt=t.textContent; cap.textContent=t.textContent; }
  }
});
})();
