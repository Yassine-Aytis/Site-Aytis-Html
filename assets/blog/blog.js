(function(){
  'use strict';
  var els = document.querySelectorAll('[data-r]');
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('on'); obs.unobserve(e.target); }
    });
  },{threshold:0.06,rootMargin:'0px 0px -24px 0px'});
  els.forEach(function(el){ obs.observe(el); });

  var burger = document.querySelector('.nav__burger');
  var menu   = document.querySelector('.nav__mobile');
  var open   = false;
  if(burger && menu){
    burger.addEventListener('click',function(){
      open = !open;
      burger.setAttribute('aria-expanded', String(open));burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      if(open){ menu.hidden = false; document.body.style.overflow = 'hidden'; }
      else    { menu.hidden = true;  document.body.style.overflow = ''; }
    });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape' && open){ burger.click(); burger.focus(); } });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){ open=false; menu.hidden=true; burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Ouvrir le menu'); document.body.style.overflow=''; });
    });
  }
})();

(function(){
  var linksWrap = document.querySelector('.nav__links');
  if(!linksWrap) return;
  var highlight = linksWrap.querySelector('.nav__highlight');
  var links = Array.prototype.slice.call(linksWrap.querySelectorAll('.nav__link'));
  var current = linksWrap.querySelector('.nav__link.current');

  function moveTo(el){
    if(!el || !highlight) return;
    highlight.style.left = el.offsetLeft + 'px';
    highlight.style.width = el.offsetWidth + 'px';
  }
  function showCurrentOrHide(){
    if(current){ moveTo(current); linksWrap.classList.add('is-ready'); }
    else { linksWrap.classList.remove('is-ready'); }
  }

  if(links.length){
    showCurrentOrHide();
    links.forEach(function(link){
      link.addEventListener('mouseenter', function(){
        moveTo(link);
        linksWrap.classList.add('is-ready');
      });
    });
    linksWrap.addEventListener('mouseleave', showCurrentOrHide);
    window.addEventListener('resize', showCurrentOrHide);
  }

})();

(function(){
  var navEl = document.querySelector('.nav');
  if(!navEl) return;
  var lastY = window.scrollY, ticking = false;
  function isMenuOpen(){ return document.body.style.overflow === 'hidden'; }
  var root = document.documentElement;
  function onScroll(){
    var y = window.scrollY;
    var scrolled = y > 40;
    navEl.classList.toggle('nav--scrolled', scrolled);
    root.classList.toggle('is-nav-scrolled', scrolled);
    if(!isMenuOpen()){
      var hidden = (y > lastY && y > 140);
      navEl.classList.toggle('nav--hidden', hidden);
      /* La barre d'onglets sticky s'appuie sur cet état pour recaler sa position */
      root.classList.toggle('is-nav-hidden', hidden);
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function(){
    if(!ticking){ window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
})();

(function(){
  var KEY = 'aytis_cookie_info';
  var banner = document.getElementById('cookie-banner');
  var closeBtn = document.getElementById('cookie-close');
  if(!banner) return;
  try {
    if(localStorage.getItem(KEY) === '1') return;
  } catch(e) {}
  banner.removeAttribute('hidden');
  if(closeBtn) {
    closeBtn.addEventListener('click', function(){
      banner.setAttribute('hidden','');
      try { localStorage.setItem(KEY, '1'); } catch(e) {}
    });
  }
})();

/* Menu mobile ouvert : le bandeau d'information s'efface, la page derrière n'est plus atteignable
   au clavier, et Échap referme le menu. Bandeau visible : le champ actif ne passe jamais dessous. */
(function(){
  var menu = document.querySelector('.nav__mobile');
  var burger = document.querySelector('.nav__burger');
  var bandeau = document.getElementById('cookie-banner');
  if(!menu || !burger || !window.MutationObserver) return;
  function menuChange(){
    var ouvert = !menu.hidden;
    document.querySelectorAll('main, .footer').forEach(function(el){ el.inert = ouvert; });
    if(bandeau) bandeau.style.visibility = ouvert ? 'hidden' : '';
  }
  function marge(){
    var h = bandeau && !bandeau.hidden ? bandeau.offsetHeight : 0;
    document.documentElement.style.scrollPaddingBottom = h ? (h + 16) + 'px' : '';
    document.body.style.paddingBottom = h ? h + 'px' : ''; /* la fin de page reste atteignable au-dessus du bandeau */
  }
  new MutationObserver(menuChange).observe(menu, { attributes: true, attributeFilter: ['hidden'] });
  if(bandeau) new MutationObserver(marge).observe(bandeau, { attributes: true, attributeFilter: ['hidden'] });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && !menu.hidden){ burger.click(); burger.focus(); }
  }, true);
  /* Écran élargi, menu ouvert : le bouton disparaît, donc le menu se referme. */
  window.addEventListener('resize', function(){
    marge();
    if(!menu.hidden && getComputedStyle(burger).display === 'none') burger.click();
  });
  marge();
})();

(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var coarse = window.matchMedia('(pointer:coarse)').matches; /* tactile : pas de 3D ni magnétisme */

  /* ── 1. Barre de progression de lecture ─────────────────── */
  if(!reduce){
    var bar = document.createElement('div');
    bar.className = 'wow-progress';
    document.body.appendChild(bar);
    var ticking = false;
    window.addEventListener('scroll', function(){
      if(ticking) return; ticking = true;
      window.requestAnimationFrame(function(){
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
        ticking = false;
      });
    }, {passive:true});
  }

  /* ── 2. Compteurs animés ────────────────────────────────── */
  var COUNTER_SEL = ['.hero__mn','.diff-stat__num','.cas__meta-chiffre',
                     '.mission-actuelle__stat-num','.hero-ex__mn'];
  function animateCounter(el){
    if(el.dataset.wowDone) return;
    /* on ne touche qu'au premier nœud texte : les suffixes (%, +, ×) restent intacts */
    var node = null;
    for(var i=0;i<el.childNodes.length;i++){
      if(el.childNodes[i].nodeType === 3 && el.childNodes[i].nodeValue.trim() !== ''){ node = el.childNodes[i]; break; }
    }
    if(!node) return;
    var raw = node.nodeValue.trim();
    var m = raw.match(/^(\D*)(\d+)(\D*)$/);
    if(!m) return;
    el.dataset.wowDone = '1';
    var pre = m[1], target = parseInt(m[2],10), post = m[3];
    if(reduce){ return; }
    var dur = 1400, t0 = null;
    function step(ts){
      if(!t0) t0 = ts;
      var p = Math.min((ts - t0)/dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      node.nodeValue = pre + Math.round(target * eased) + post;
      if(p < 1){ window.requestAnimationFrame(step); }
      else { node.nodeValue = pre + target + post; el.classList.add('wow-counted'); }
    }
    node.nodeValue = pre + '0' + post;
    window.requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll(COUNTER_SEL.join(','));
  if(counters.length && 'IntersectionObserver' in window){
    var co = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ animateCounter(e.target); co.unobserve(e.target); } });
    }, {threshold:0.5});
    counters.forEach(function(c){ co.observe(c); });
  }

  /* ── 3. Cartes en relief 3D + halo au curseur ───────────── */
  var CARD_SEL = ['.cas-dossier','.exp-panel__visual','.engagement-card',
                  '.modes__card','.clarity-card','.sommaire__item','.autorite-v2__item',
                  '.synthese__col','.diagnostic__card'];
  var cards = document.querySelectorAll(CARD_SEL.join(','));
  cards.forEach(function(card){
    if(reduce || coarse) return;
    card.classList.add('wow-tilt');
    card.addEventListener('mousemove', function(e){
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      card.classList.add('is-tilting');
      var rx = (0.5 - py) * 7;   /* inclinaison volontairement contenue */
      var ry = (px - 0.5) * 7;
      card.style.transform = 'perspective(1100px) rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg) translateZ(6px)';
    });
    card.addEventListener('mouseleave', function(){
      card.classList.remove('is-tilting');
      card.style.transform = 'perspective(1100px) rotateX(0) rotateY(0) translateZ(0)';
    });
  });

  /* ── 4. Projecteur sur les sections sombres ─────────────── */
  var SPOT_SEL = ['.mv-section','.demarche','.cta-final','.mission-actuelle','.sm05','.hero-f'];
  document.querySelectorAll(SPOT_SEL.join(',')).forEach(function(sec){
    if(reduce || coarse) return;
    sec.classList.add('wow-spot');
    if(getComputedStyle(sec).position === 'static'){ sec.style.position = 'relative'; }
    sec.addEventListener('mousemove', function(e){
      var r = sec.getBoundingClientRect();
      sec.style.setProperty('--sx', (e.clientX - r.left)+'px');
      sec.style.setProperty('--sy', (e.clientY - r.top)+'px');
    });
  });

  /* ── 5. Fil conducteur du parcours (page Fondateur) ─────── */
  var jalons = document.querySelectorAll('.jalon');
  if(jalons.length > 1 && !reduce){
    var host = jalons[0].parentNode;
    if(getComputedStyle(host).position === 'static'){ host.style.position = 'relative'; }
    var spine = document.createElement('div');
    spine.className = 'wow-spine';
    var fill = document.createElement('div');
    fill.className = 'wow-spine__fill';
    spine.appendChild(fill);
    host.appendChild(spine);
    var st = false;
    window.addEventListener('scroll', function(){
      if(st) return; st = true;
      window.requestAnimationFrame(function(){
        var r = host.getBoundingClientRect();
        var total = r.height - window.innerHeight*0.4;
        var done = Math.min(Math.max(-r.top + window.innerHeight*0.6, 0), total);
        fill.style.height = (total > 0 ? (done/total)*100 : 0) + '%';
        st = false;
      });
    }, {passive:true});
  }


  /* ── 7. Apparition en cascade des éléments révélés ──────── */
  if('IntersectionObserver' in window){
    var groups = new WeakMap();
    var ro = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return;
        var el = e.target;
        var parent = el.parentNode;
        var idx = groups.get(el);
        if(idx === undefined){
          var sibs = Array.prototype.filter.call(parent.children, function(s){ return s.hasAttribute && s.hasAttribute('data-r'); });
          idx = sibs.indexOf(el); if(idx < 0) idx = 0;
          groups.set(el, idx);
        }
        setTimeout(function(){ el.classList.add('on'); }, Math.min(idx,6) * 90);
        ro.unobserve(el);
      });
    }, {threshold:0.06, rootMargin:'0px 0px -30px 0px'});
    document.querySelectorAll('[data-r]').forEach(function(el){ ro.observe(el); });
  } else {
    document.querySelectorAll('[data-r]').forEach(function(el){ el.classList.add('on'); });
  }
})();