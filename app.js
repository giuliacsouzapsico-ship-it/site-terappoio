/* Terappoio — interações compartilhadas */
(function(){
  // Menu mobile
  function initNav(){
    var toggle=document.querySelector('.nav-toggle');
    var links=document.querySelector('.nav-links');
    var backdrop=document.querySelector('.nav-backdrop');
    if(!toggle||!links)return;
    function close(){links.classList.remove('open');if(backdrop)backdrop.classList.remove('show');document.body.style.overflow='';}
    function open(){links.classList.add('open');if(backdrop)backdrop.classList.add('show');document.body.style.overflow='hidden';}
    toggle.addEventListener('click',function(){links.classList.contains('open')?close():open();});
    if(backdrop)backdrop.addEventListener('click',close);
    links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close);});
  }
  // Reveal on scroll
  function initReveal(){
    var els=document.querySelectorAll('.reveal');
    if(!('IntersectionObserver'in window)||!els.length){els.forEach(function(e){e.classList.add('in');});return;}
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
    },{threshold:.14,rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){io.observe(e);});
  }
  if(document.readyState!=='loading'){initNav();initReveal();}
  else document.addEventListener('DOMContentLoaded',function(){initNav();initReveal();});
})();
