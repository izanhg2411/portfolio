/* ============================================================
   CONFIGURACIÓN: rellena aquí tus datos (un único sitio).
   Mientras un valor empiece por "[" se mostrará como marcador.
   Ejemplos: email: 'tunombre@correo.com'
             github: 'https://github.com/tuusuario'
   ============================================================ */
var CONFIG = {
  email:    'izanhernandez92@gmail.com',
  formKey:  '133ca24f-8993-403a-a89a-6877d5b4df1d',   // Clave pública de Web3Forms (si se vacía, se usa FormSubmit)
  linkedin: '[LINKEDIN AQUÍ]',                        // Si empieza por "[" la tarjeta se oculta
  github:   'https://github.com/izanhg2411',
  // Demos (solo los proyectos que tienen una web publicada)
  vantor:   'https://vantor-v12.vercel.app',
  irongrip: 'https://modicar.blog',
  forja:    'https://forja-theta-coral.vercel.app',
  // Código en GitHub. Si empieza por "[" el botón se muestra como "Pronto"
  kitCode:    'https://github.com/izanhg2411/kit-multimedia',
  frenoCode:  'https://github.com/izanhg2411/freno-ai',
  vantorCode: 'https://github.com/izanhg2411/vantor-v12',
  outfitCode: 'https://github.com/izanhg2411/outfitai',
  teoriqCode: 'https://github.com/izanhg2411/teoriq',
  forjaCode:  'https://github.com/izanhg2411/forja'
};

for (var k in CONFIG) CONFIG[k] = CONFIG[k].replace(/^\[(.*(@|https?:).*)\]$/, '$1');

(function(){
  var PAGES = [['index.html','Inicio','inicio'],['sobre-mi.html','Sobre mí','sobre-mi'],['habilidades.html','Qué sé hacer','habilidades'],['proyectos.html','Proyectos','proyectos'],['valores.html','Qué defiendo','valores'],['contacto.html','Contacto','contacto']];
  var cur = document.body.dataset.page;

  // Cabecera y pie compartidos
  var h = document.getElementById('site-header');
  if(h){
    var items = PAGES.map(function(p){
      return '<li><a href="'+p[0]+'"'+(p[2]===cur?' aria-current="page"':'')+(p[2]==='contacto'?' class="nav-cta"':'')+'>'+p[1]+'</a></li>';
    }).join('');
    h.outerHTML = '<header><nav class="wrap" aria-label="Navegación principal"><a class="logo" href="index.html">Izan<span>.</span>dev</a><button class="burger" aria-expanded="false" aria-controls="menu">Menú</button><ul class="menu" id="menu">'+items+'</ul></nav></header>';
  }
  var f = document.getElementById('site-footer');
  if(f) f.innerHTML = '<div class="wrap">© '+new Date().getFullYear()+' Izan Hernández García · Estudiante de DAW · <a href="https://github.com/izanhg2411" target="_blank" rel="noopener">GitHub</a></div>';

  var b = document.querySelector('.burger'), m = document.getElementById('menu');
  b.addEventListener('click', function(){ b.setAttribute('aria-expanded', m.classList.toggle('open')); });
  function closeMenu(){ m.classList.remove('open'); b.setAttribute('aria-expanded','false'); }
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeMenu(); });
  m.addEventListener('click', function(e){ if(e.target.tagName === 'A') closeMenu(); });

  // Enlaces desde CONFIG
  document.querySelectorAll('[data-link]').forEach(function(a){
    var k = a.dataset.link, v = CONFIG[k] || '', ph = !v || v.charAt(0) === '[';
    var t = a.querySelector('.val') || a;
    if(ph && a.classList.contains('lk')){ a.remove(); return; }
    if(ph){ a.setAttribute('href','#'); t.innerHTML = '<span class="ph">'+(v || '[ENLACE AQUÍ]')+'</span>'; return; }
    a.href = k === 'email' ? 'mailto:'+v : v;
    if(/^https?/.test(v)){ a.target = '_blank'; a.rel = 'noopener'; }
    if(a.querySelector('.val')) t.textContent = v.replace(/^https?:\/\/(www\.)?/, '');
  });

  // Proyectos: botones "Ver proyecto" / "Código" (se rellenan desde CONFIG)
  document.querySelectorAll('[data-pj]').forEach(function(a){
    var v = CONFIG[a.dataset.pj] || '';
    if(!v || v.charAt(0) === '['){
      a.removeAttribute('href'); a.setAttribute('aria-disabled','true'); a.title = 'Enlace pendiente: configúralo en js/main.js';
      a.insertAdjacentHTML('beforeend','<small>Pronto</small>');
      return;
    }
    a.href = v;
    if(/^https?/.test(v)){ a.target = '_blank'; a.rel = 'noopener'; }
  });

  // CV: los botones solo aparecen si existe cv/Izan-Hernandez-CV.pdf
  var cvs = document.querySelectorAll('[data-cv]');
  if(cvs.length && window.fetch){
    fetch(cvs[0].getAttribute('href'), {method:'HEAD'}).then(function(r){
      if(r.ok) cvs.forEach(function(a){ a.hidden = false; });
    }).catch(function(){});
  }

  // Vantor V12: el foco de luz sigue al puntero
  var vf = document.querySelector('.pj-feature');
  if(vf && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    vf.addEventListener('pointermove', function(e){
      var r = vf.getBoundingClientRect();
      vf.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      vf.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }

  // Formulario de contacto: el mensaje llega a tu email sin abrir ningún programa
  function nativePost(em, d){
    var f = document.createElement('form'); f.method = 'POST'; f.action = 'https://formsubmit.co/' + em;
    var fields = {name:d.get('nombre'), email:d.get('correo'), message:d.get('mensaje'), _subject:d.get('asunto'), _template:'table', _captcha:'false', _next:location.href.split(/[?#]/)[0] + '?enviado=1'};
    for(var k in fields){ var i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = fields[k]; f.appendChild(i); }
    document.body.appendChild(f); f.submit();
  }
  var form = document.getElementById('contact-form');
  if(form){
    if(/[?&]enviado=1/.test(location.search)) document.getElementById('status').textContent = '¡Mensaje enviado! Te responderé pronto.';
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var s = document.getElementById('status'), btn = form.querySelector('button'), em = CONFIG.email;
      if(em.charAt(0) === '['){ s.textContent = 'Aún falta configurar el email en js/main.js.'; return; }
      var d = new FormData(form);
      btn.disabled = true; s.textContent = 'Enviando…';
      if(CONFIG.formKey){
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {'Content-Type':'application/json','Accept':'application/json'},
          body: JSON.stringify({access_key:CONFIG.formKey, name:d.get('nombre'), email:d.get('correo'), subject:d.get('asunto'), message:d.get('mensaje')})
        }).then(function(r){ return r.json(); }).then(function(j){
          if(j.success){ form.reset(); s.textContent = '¡Mensaje enviado! Te responderé pronto.'; }
          else throw new Error(j.message || 'fallo');
        }).catch(function(err){
          console.warn('Web3Forms:', err);
          var g = 'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(em)+'&su='+encodeURIComponent(d.get('asunto'))+'&body='+encodeURIComponent(d.get('mensaje'));
          s.innerHTML = 'No se ha podido enviar. Puedes <a href="'+g+'" target="_blank" rel="noopener">abrir el mensaje en Gmail</a> o escribirme a '+em+'.';
        }).then(function(){ btn.disabled = false; });
        return;
      }
      fetch('https://formsubmit.co/ajax/' + em, {
        method: 'POST',
        headers: {'Content-Type':'application/json','Accept':'application/json'},
        body: JSON.stringify({name:d.get('nombre'), email:d.get('correo'), message:d.get('mensaje'), _subject:d.get('asunto'), _template:'table', _captcha:'false'})
      }).then(function(r){ return r.json(); }).then(function(j){
        if(j.success === true || j.success === 'true'){ form.reset(); s.textContent = '¡Mensaje enviado! Te responderé pronto.'; btn.disabled = false; }
        else throw new Error(j.message || 'fallo');
      }).catch(function(err){
        console.warn('Envío AJAX fallido:', err);
        s.textContent = 'Reintentando con envío directo…';
        setTimeout(function(){ nativePost(em, d); }, 500);
      });
    });
  }

  // Aparición al hacer scroll
  var els = document.querySelectorAll('main .card,main .pj,main .tags,main .sub,main .lead,main .band,main .hero .wrap,main h1.title,main h2');
  els.forEach(function(e){ e.classList.add('rv'); });
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:.12});
    els.forEach(function(e){ io.observe(e); });
  } else els.forEach(function(e){ e.classList.add('in'); });

  // Fondo animado: red de nodos
  var c = document.createElement('canvas'); c.id = 'bg'; c.setAttribute('aria-hidden','true');
  document.body.insertBefore(c, document.body.firstChild);
  var x = c.getContext('2d'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, pts = [], W, H, rgb;
  function size(){
    W = c.width = innerWidth; H = c.height = innerHeight;
    rgb = getComputedStyle(document.documentElement).getPropertyValue('--canvas').trim();
    pts = []; for(var i = 0, n = Math.min(70, W*H/22000|0); i < n; i++) pts.push({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3});
  }
  function draw(){
    x.clearRect(0,0,W,H);
    for(var i = 0; i < pts.length; i++){
      var p = pts[i];
      if(!reduce){ p.x += p.vx; p.y += p.vy; if(p.x<0||p.x>W) p.vx*=-1; if(p.y<0||p.y>H) p.vy*=-1; }
      x.fillStyle = 'rgba('+rgb+',.7)'; x.beginPath(); x.arc(p.x,p.y,2,0,6.283); x.fill();
      for(var j = i+1; j < pts.length; j++){
        var q = pts[j], d = Math.hypot(p.x-q.x, p.y-q.y);
        if(d < 140){ x.strokeStyle = 'rgba('+rgb+','+(.25*(1-d/140))+')'; x.beginPath(); x.moveTo(p.x,p.y); x.lineTo(q.x,q.y); x.stroke(); }
      }
    }
    if(!reduce) requestAnimationFrame(draw);
  }
  size(); draw();
  addEventListener('resize', function(){ size(); if(reduce) draw(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(){ size(); if(reduce) draw(); });
})();

/* Vídeos de proyectos: ventana (dialog) para "Ver vídeo" */
(function(){
  var btns = document.querySelectorAll('[data-video]');
  if(!btns.length || typeof HTMLDialogElement === 'undefined') return;
  var d = document.createElement('dialog');
  d.className = 'vid-dialog';
  d.innerHTML = '<div class="vid-box"><div class="vid-head"><strong class="vid-title"></strong><button type="button" class="vid-close" aria-label="Cerrar vídeo">Cerrar</button></div><video controls muted playsinline preload="none"></video></div>';
  document.body.appendChild(d);
  var v = d.querySelector('video'), t = d.querySelector('.vid-title'), last;
  function close(){ if(d.open) d.close(); }
  d.querySelector('.vid-close').addEventListener('click', close);
  d.addEventListener('click', function(e){ if(e.target === d) close(); });
  d.addEventListener('close', function(){ v.pause(); v.removeAttribute('src'); v.load(); if(last) last.focus(); });
  btns.forEach(function(b){
    b.addEventListener('click', function(){
      last = b;
      t.textContent = b.dataset.title;
      v.setAttribute('aria-label', b.dataset.title);
      v.poster = b.dataset.poster;
      v.width = b.dataset.w; v.height = b.dataset.h;
      v.src = b.dataset.video;
      d.showModal();
    });
  });
})();

/* Portada: bucle de TEORIQ. Solo se carga en pantallas anchas, cuando se ve, y respeta "reducir movimiento" */
(function(){
  var fig = document.querySelector('.hero-demo');
  if(!fig) return;
  var v = fig.querySelector('video'), btn = fig.querySelector('.hd-pause');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, paused = reduce, loaded = false;
  function visible(){ return fig.offsetParent !== null; }
  function play(){ if(paused || !visible()) return; if(!loaded){ v.src = v.dataset.src; loaded = true; } var p = v.play(); if(p && p.catch) p.catch(function(){}); }
  function label(){ btn.textContent = paused ? 'Reproducir' : 'Pausar'; btn.setAttribute('aria-pressed', paused); }
  btn.addEventListener('click', function(){ paused = !paused; label(); if(paused) v.pause(); else play(); });
  label();
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(e){ if(e[0].isIntersecting) play(); else v.pause(); }).observe(fig);
  } else play();
  addEventListener('resize', function(){ if(!visible()) v.pause(); });
})();

/* Mejoras visuales: barra de progreso, brillo en tarjetas y cifras animadas */
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Barra de progreso de lectura
  var bar = document.createElement('div'); bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden','true');
  document.body.appendChild(bar);
  var ticking = false;
  function upd(){ var h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')'; ticking = false; }
  addEventListener('scroll', function(){ if(!ticking){ ticking = true; requestAnimationFrame(upd); } }, {passive:true});
  addEventListener('resize', upd); upd();
  // Brillo que sigue al ratón en las tarjetas enlazadas
  if(!reduce){
    document.querySelectorAll('.card.lk').forEach(function(c){
      c.addEventListener('pointermove', function(e){
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        c.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }
  // Cifras que cuentan hasta su valor al aparecer
  var nums = document.querySelectorAll('[data-count]');
  if(!nums.length || reduce || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting) return;
      io.unobserve(e.target);
      var el = e.target, end = parseInt(el.dataset.count, 10), t0 = null, dur = 900 + end * 12;
      function step(t){ if(!t0) t0 = t; var p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if(p < 1) requestAnimationFrame(step); }
      el.textContent = '0'; requestAnimationFrame(step);
    });
  }, {threshold:.6});
  nums.forEach(function(n){ io.observe(n); });
})();

/* Capturas ampliables: al pulsar una captura se abre a pantalla completa, con flechas y tamaño real */
(function(){
  var imgs = [].slice.call(document.querySelectorAll('.tq-gallery figure img, .tq-shot img'));
  if(!imgs.length || typeof HTMLDialogElement === 'undefined') return;
  var d = document.createElement('dialog');
  d.className = 'img-dialog';
  d.setAttribute('aria-label', 'Captura ampliada');
  d.innerHTML = '<div class="img-head"><span class="img-count" aria-live="polite"></span><div class="img-tools">' +
    '<button type="button" class="img-btn img-prev" aria-label="Captura anterior">‹</button>' +
    '<button type="button" class="img-btn img-next" aria-label="Captura siguiente">›</button>' +
    '<button type="button" class="img-btn img-zoom" aria-pressed="false">Tamaño real</button>' +
    '<button type="button" class="img-btn img-close">Cerrar</button></div></div>' +
    '<div class="img-stage"><img alt=""></div><p class="img-cap"></p>';
  document.body.appendChild(d);
  var big = d.querySelector('.img-stage img'), stage = d.querySelector('.img-stage'), cap = d.querySelector('.img-cap'),
      count = d.querySelector('.img-count'), zoomBtn = d.querySelector('.img-zoom'), group = [], i = 0, last;
  function setZoom(on){ d.classList.toggle('is-zoom', on); zoomBtn.setAttribute('aria-pressed', on); zoomBtn.textContent = on ? 'Ajustar a la pantalla' : 'Tamaño real'; }
  function show(n){
    i = (n + group.length) % group.length;
    var im = group[i], fc = im.closest('figure') && im.closest('figure').querySelector('figcaption');
    big.src = im.currentSrc || im.src; big.alt = im.alt;
    if(fc){ var st = fc.querySelector('strong'), rest = fc.textContent.replace(st ? st.textContent : '', '').trim();
      cap.textContent = ''; if(st){ var b2 = document.createElement('strong'); b2.textContent = st.textContent; cap.appendChild(b2); cap.appendChild(document.createTextNode(rest ? ' · ' + rest : '')); } else cap.textContent = rest; }
    else cap.textContent = im.alt;
    count.textContent = group.length > 1 ? (i + 1) + ' de ' + group.length : '';
    d.querySelector('.img-prev').hidden = d.querySelector('.img-next').hidden = group.length < 2;
    setZoom(matchMedia('(max-width: 700px)').matches); stage.scrollTo(0, 0);
  }
  function open(im){
    var sec = im.closest('.tq-sec') || im.closest('.wrap') || document;
    group = [].slice.call(sec.querySelectorAll('.tq-gallery figure img, .tq-shot img'));
    last = im.parentNode; show(group.indexOf(im)); d.showModal();
  }
  imgs.forEach(function(im){
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'zoomable';
    b.setAttribute('aria-label', 'Ampliar captura: ' + (im.alt || ''));
    im.parentNode.insertBefore(b, im); b.appendChild(im);
    b.addEventListener('click', function(){ open(im); });
  });
  d.querySelector('.img-prev').addEventListener('click', function(){ show(i - 1); });
  d.querySelector('.img-next').addEventListener('click', function(){ show(i + 1); });
  d.querySelector('.img-close').addEventListener('click', function(){ d.close(); });
  zoomBtn.addEventListener('click', function(){ setZoom(!d.classList.contains('is-zoom')); });
  big.addEventListener('click', function(){ setZoom(!d.classList.contains('is-zoom')); });
  d.addEventListener('click', function(e){ if(e.target === d) d.close(); });
  d.addEventListener('keydown', function(e){
    if(e.key === 'ArrowRight'){ e.preventDefault(); show(i + 1); }
    else if(e.key === 'ArrowLeft'){ e.preventDefault(); show(i - 1); }
  });
  d.addEventListener('close', function(){ big.removeAttribute('src'); if(last) last.focus(); });
})();
