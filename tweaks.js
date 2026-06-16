/* ============================================================
   TERAPPOIO — Painel de Tweaks (tema · tipografia · botões)
   Aparece pelo botão "Tweaks" na barra de ferramentas.
   ============================================================ */
(function(){
  var THEMES = [
    {id:'sereno',    name:'Sereno',    sw:['#1a5560','#8fae97','#cda349']},
    {id:'bosque',    name:'Bosque',    sw:['#2c5a47','#8aab74','#c2a046']},
    {id:'litoral',   name:'Litoral',   sw:['#1c4a6e','#7ba2ab','#cba24a']},
    {id:'amanhecer', name:'Amanhecer', sw:['#8a4a48','#c2998a','#cfa84f']}
  ];
  var FONTS = [
    {id:'classico',  name:'Clássico',  css:null},
    {id:'editorial', name:'Editorial', css:'Lora:ital,wght@0,400;0,500;0,600;1,400&family=Nunito+Sans:wght@400;600;700;800'},
    {id:'elegante',  name:'Elegante',  css:'Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Work+Sans:wght@400;500;600;700'},
    {id:'moderno',   name:'Moderno',   css:'Spectral:ital,wght@0,400;0,500;0,600;1,400&family=Asap:wght@400;500;600;700'}
  ];
  var BTNS = [
    {id:'dourado',   name:'Dourado',   c:'#cda349'},
    {id:'petroleo',  name:'Petróleo',  c:'#1a5560'},
    {id:'salvia',    name:'Sálvia',    c:'#73967c'},
    {id:'terracota', name:'Terracota', c:'#b9603f'}
  ];
  var LS_THEME='terappoio-theme', LS_FONT='terappoio-font2', LS_BTN='terappoio-btn';
  var loadedFonts={};

  function gv(k,d){try{return localStorage.getItem(k)||d;}catch(e){return d;}}
  function getTheme(){return gv(LS_THEME,'sereno');}
  function getFont(){return gv(LS_FONT,'classico');}
  function getBtn(){return gv(LS_BTN,'dourado');}

  function loadFontCss(font){
    if(!font||!font.css||loadedFonts[font.id])return;
    var l=document.createElement('link');
    l.rel='stylesheet';
    l.href='https://fonts.googleapis.com/css2?family='+font.css+'&display=swap';
    document.head.appendChild(l);
    loadedFonts[font.id]=true;
  }

  function applyTheme(id){document.documentElement.setAttribute('data-theme',id);try{localStorage.setItem(LS_THEME,id);}catch(e){}}
  function applyFont(id){
    var f=FONTS.filter(function(x){return x.id===id;})[0]||FONTS[0];
    loadFontCss(f);
    document.documentElement.setAttribute('data-font',id);
    try{localStorage.setItem(LS_FONT,id);}catch(e){}
  }
  function applyBtn(id){document.documentElement.setAttribute('data-btn',id);try{localStorage.setItem(LS_BTN,id);}catch(e){}}

  // Aplica o que estiver salvo o quanto antes
  applyTheme(getTheme());
  applyFont(getFont());
  applyBtn(getBtn());

  var panel, built=false;

  function fontStack(id){
    if(id==='editorial')return "'Nunito Sans',sans-serif";
    if(id==='elegante')return "'Work Sans',sans-serif";
    if(id==='moderno')return "'Asap',sans-serif";
    return "'Hanken Grotesk',sans-serif";
  }
  function fontSerif(id){
    if(id==='editorial')return "'Lora',serif";
    if(id==='elegante')return "'Cormorant Garamond',serif";
    if(id==='moderno')return "'Spectral',serif";
    return "'Newsreader',serif";
  }

  function build(){
    if(built)return;built=true;
    panel=document.createElement('div');
    panel.className='tw-panel';
    panel.setAttribute('aria-label','Painel de personalização Tweaks');

    var themeHTML=THEMES.map(function(t){
      return '<button class="tw-theme" data-k="theme" data-v="'+t.id+'">'+
        '<span class="tw-sw">'+t.sw.map(function(c){return '<i style="background:'+c+'"></i>';}).join('')+'</span>'+
        '<span>'+t.name+'</span></button>';
    }).join('');
    var fontHTML=FONTS.map(function(f){
      return '<button class="tw-font" data-k="font" data-v="'+f.id+'" style="font-family:'+fontStack(f.id)+'">'+
        '<span class="tw-fname">'+f.name+'</span>'+
        '<span class="tw-fprev" style="font-family:'+fontSerif(f.id)+'">Aa</span></button>';
    }).join('');
    var btnHTML=BTNS.map(function(b){
      return '<button class="tw-theme" data-k="btn" data-v="'+b.id+'">'+
        '<span class="tw-sw"><i style="background:'+b.c+';width:18px;height:18px"></i></span>'+
        '<span>'+b.name+'</span></button>';
    }).join('');

    panel.innerHTML=
      '<div class="tw-head"><strong>Tweaks</strong><button class="tw-x" aria-label="Fechar">&times;</button></div>'+
      '<div class="tw-body">'+
        '<div class="tw-group"><div class="tw-label">Tema de cores</div><div class="tw-themes">'+themeHTML+'</div></div>'+
        '<div class="tw-group"><div class="tw-label">Tipografia (site inteiro)</div><div class="tw-fonts">'+fontHTML+'</div></div>'+
        '<div class="tw-group"><div class="tw-label">Cor dos botões</div><div class="tw-themes">'+btnHTML+'</div></div>'+
      '</div>'+
      '<div class="tw-foot"><button class="tw-reset">Restaurar padrão</button></div>';
    document.body.appendChild(panel);

    panel.querySelector('.tw-x').addEventListener('click',function(){
      hide();try{window.parent.postMessage({type:'__edit_mode_dismissed'},'*');}catch(e){}
    });
    panel.querySelectorAll('[data-k]').forEach(function(b){
      b.addEventListener('click',function(){
        var k=b.dataset.k, v=b.dataset.v;
        if(k==='theme')applyTheme(v);
        else if(k==='font')applyFont(v);
        else if(k==='btn')applyBtn(v);
        sync();persist();
      });
    });
    panel.querySelector('.tw-reset').addEventListener('click',function(){
      applyTheme('sereno');applyFont('classico');applyBtn('dourado');sync();persist();
    });
    sync();
  }

  function sync(){
    if(!panel)return;
    var t=getTheme(), f=getFont(), b=getBtn();
    panel.querySelectorAll('[data-k]').forEach(function(el){
      var k=el.dataset.k, v=el.dataset.v;
      var on=(k==='theme'&&v===t)||(k==='font'&&v===f)||(k==='btn'&&v===b);
      el.classList.toggle('active',on);
    });
  }
  function persist(){
    try{window.parent.postMessage({type:'__edit_mode_set_keys',edits:{theme:getTheme(),font:getFont(),btn:getBtn()}},'*');}catch(e){}
  }
  function show(){build();requestAnimationFrame(function(){panel.classList.add('open');});}
  function hide(){if(panel)panel.classList.remove('open');}

  window.addEventListener('message',function(e){
    var d=e.data||{};
    if(d.type==='__activate_edit_mode')show();
    else if(d.type==='__deactivate_edit_mode')hide();
  });
  try{window.parent.postMessage({type:'__edit_mode_available'},'*');}catch(e){}
})();
