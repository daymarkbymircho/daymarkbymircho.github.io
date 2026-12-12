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
      var t=document.createElement('div'); t.innerHTML=b.dataset.cap; var img=document.createElement('img'); img.id='lb-img'; img.src=b.dataset.zoom; img.alt=t.textContent; stage.replaceChildren(img); cap.textContent=t.textContent;
      if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open','');
    });
  });
  dlg.addEventListener('click',function(e){ if(!e.target.closest('img')) dlg.close(); });
  dlg.querySelector('.lb-close').addEventListener('click',function(){dlg.close();});
})();