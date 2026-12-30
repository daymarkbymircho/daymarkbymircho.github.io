/* Daymark by Mircho site: EN/ES switch. The <head> snippet picks the language before first paint;
   this file applies titles, meta descriptions and translated attributes, and wires the switch. */
(function(){
  var KEY='daymark-site-lang';
  var META={
    index:{
      en:{t:'Daymark by Mircho — Print & digital calendars for your church, school, or team',
          d:'Print & digital calendars for your church, school, or team. One file, in your browser, with no account and no subscription. Print for bulletin boards or share the PDF by email, newsletter, website, or phone.'},
      es:{t:'Daymark by Mircho — Calendarios impresos y digitales para tu iglesia, escuela o equipo',
          d:'Calendarios impresos y digitales para tu iglesia, escuela o equipo. Un solo archivo, en tu navegador, sin cuenta y sin suscripción. Imprime para tableros de anuncios o comparte el PDF por correo, boletín, sitio web o teléfono.'}
    },
    terms:{
      en:{t:'Terms & Conditions — Daymark by Mircho',
          d:'Terms & Conditions for Daymark by Mircho: license, refunds, offline unlock codes, delivery, and contact.'},
      es:{t:'Términos y condiciones — Daymark by Mircho',
          d:'Términos y condiciones de Daymark by Mircho: licencia, reembolsos, códigos de desbloqueo sin conexión, entrega y contacto.'}
    },
    privacy:{
      en:{t:'Privacy Policy — Daymark by Mircho',
          d:'Privacy Policy for Daymark by Mircho: what the website, Gumroad checkout, the Daymark file, and done-for-you setup do with your information.'},
      es:{t:'Política de privacidad — Daymark by Mircho',
          d:'Política de privacidad de Daymark by Mircho: qué hacen con tu información el sitio web, el pago en Gumroad, el archivo de Daymark y la configuración hecha por nosotros.'}
    }
  };
  var page=/terms\.html$/.test(location.pathname)?'terms':/privacy\.html$/.test(location.pathname)?'privacy':'index';
  var ATTRS=['aria-label','alt','aria-roledescription','title'];
  var originals=new WeakMap();

  function apply(lang){
    var es=lang==='es';
    document.documentElement.lang=es?'es':'en';
    var m=META[page][es?'es':'en'];
    document.title=m.t;
    var md=document.querySelector('meta[name="description"]'); if(md) md.setAttribute('content',m.d);
    var ogt=document.querySelector('meta[property="og:title"]');
    var ogd=document.querySelector('meta[property="og:description"]');
    if(page!=='index'){ if(ogt) ogt.setAttribute('content',m.t); }
    if(ogd) ogd.setAttribute('content', page==='index' ? (es?'Calendarios impresos y digitales para tu iglesia, escuela o equipo. $49 pago único, sin suscripción.':'Print & digital calendars for your church, school, or team. $49 one-time, no subscription.') : (page==='terms'?(es?'Términos y condiciones de Daymark by Mircho.':'Terms & Conditions for Daymark by Mircho.'):(es?'Política de privacidad de Daymark by Mircho.':'Privacy Policy for Daymark by Mircho.')));
    ATTRS.forEach(function(a){
      document.querySelectorAll('[data-es-'+a+']').forEach(function(el){
        var o=originals.get(el)||{};
        if(!(a in o)){ o[a]=el.getAttribute(a); originals.set(el,o); }
        el.setAttribute(a, es?el.getAttribute('data-es-'+a):o[a]);
      });
    });
    document.querySelectorAll('[data-set-lang]').forEach(function(b){
      b.setAttribute('aria-pressed', b.getAttribute('data-set-lang')===lang?'true':'false');
    });
    try{ document.dispatchEvent(new CustomEvent('daymark:langchange',{detail:{lang:lang}})); }catch(e){}
  }

  function choose(lang){
    if(lang!=='en'&&lang!=='es') return;
    try{ localStorage.setItem(KEY,lang); }catch(e){}
    try{
      var u=new URL(location.href);
      if(u.searchParams.has('lang')){ u.searchParams.set('lang',lang); history.replaceState(null,'',u.pathname+u.search+u.hash); }
    }catch(e){}
    apply(lang);
  }

  apply(document.documentElement.lang==='es'?'es':'en');
  document.querySelectorAll('[data-set-lang]').forEach(function(b){
    b.addEventListener('click',function(){ choose(b.getAttribute('data-set-lang')); });
  });
  /* Keep tabs in sync if the language is changed in another tab. */
  window.addEventListener('storage',function(e){
    if(e.key===KEY && (e.newValue==='en'||e.newValue==='es')) apply(e.newValue);
  });
})();
