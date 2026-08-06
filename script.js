var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================================
   PARTÍCULAS — canvas leve (substitui Three.js, mais performático)
   ============================================================ */
function startParticles(canvas, opts) {
  if (!canvas || reduceMotion) return;
  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var particles = [];
  var count = opts.count;
  var w, h;

  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    particles = [];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * opts.maxR + 0.4,
        vy: -(Math.random() * 0.28 + 0.06),
        vx: (Math.random() - 0.5) * 0.14,
        a: Math.random() * 0.5 + 0.1
      });
    }
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.y += p.vy; p.x += p.vx;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(236, 154, 92, ' + p.a + ')';
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(214, 108, 34, 0.6)';
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  }

  var raf;
  resize(); seed(); tick();
  window.addEventListener('resize', function () { resize(); seed(); });
}

var particleCount = window.matchMedia('(max-width: 720px)').matches ? 16 : 30;
startParticles(document.getElementById('bg-particles'), { count: particleCount, maxR: 1.6 });
startParticles(document.getElementById('intro-particles'), { count: particleCount - 6, maxR: 1.9 });

/* ============================================================
   INTRO CINEMATOGRÁFICA — 1x por sessão de aba
   ============================================================ */
(function () {
  var intro = document.getElementById('intro');
  var skipBtn = document.getElementById('intro-skip');
  var shell = document.querySelector('.page-shell');
  if (!intro) return;

  function endIntro() {
    intro.style.display = 'none';
    document.body.classList.remove('intro-active');
  }

  var alreadySeen = sessionStorage.getItem('ss_intro_seen');
  if (alreadySeen || reduceMotion || typeof gsap === 'undefined') {
    endIntro();
    return;
  }

  sessionStorage.setItem('ss_intro_seen', '1');
  var words = intro.querySelectorAll('.iw');
  var highlight = intro.querySelector('.iw-highlight');
  var finalWord = intro.querySelector('.iw-final');

  var tl = gsap.timeline({ onComplete: endIntro });

  // frase entra palavra por palavra, de baixo pra cima + motion blur
  tl.to(words, {
    opacity: 1, y: 0, filter: 'blur(0px)',
    duration: 0.7, ease: 'power3.out', stagger: 0.13
  });

  // destaque na palavra "digitais"
  tl.to(highlight, {
    textShadow: '0 0 26px rgba(236,154,92,.9)',
    duration: 0.5, ease: 'power2.out'
  }, '-=1.6');

  // "desejadas" aparece com mais impacto e brilho laranja
  tl.to(finalWord, {
    scale: 1.08, textShadow: '0 0 40px rgba(214,108,34,.95)',
    duration: 0.5, ease: 'back.out(2)'
  }, '-=0.2')
  .to(finalWord, { scale: 1, duration: 0.4, ease: 'power2.out' });

  // zoom out revelando a homepage ao fundo, sem corte
  tl.add(function () { document.body.classList.remove('intro-active'); }, '+=0.35');
  if (shell) {
    tl.fromTo(shell, { scale: 1.05 }, { scale: 1, duration: 1.1, ease: 'power2.out' }, '<');
  }
  tl.to(intro, {
    opacity: 0, scale: 1.08, filter: 'blur(16px)',
    duration: 1, ease: 'power2.inOut'
  }, '<');

  skipBtn.addEventListener('click', function () {
    tl.kill();
    if (shell) gsap.set(shell, { scale: 1 });
    endIntro();
  });
})();

/* ============================================================
   SCROLL — nativo (âncoras do menu com scroll suave curto)
   ============================================================ */
// Scroll NATIVO — sem inércia/smooth-scroll (resposta imediata da rodinha/dedo).
// Apenas os cliques do menu usam um scroll suave curto até a seção.
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    var y = target.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
});

/* ============================================================
   NAV — vidro ao rolar
   ============================================================ */
var navEl = document.querySelector('.nav');
if (navEl) {
  var navTicking = false;
  window.addEventListener('scroll', function () {
    if (navTicking) return;
    navTicking = true;
    requestAnimationFrame(function () {
      navEl.classList.toggle('is-scrolled', window.scrollY > 40);
      navTicking = false;
    });
  });
}

/* ============================================================
   SCROLL REVEAL — elementos e grupos com stagger
   ============================================================ */
document.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('reveal'); });

// stagger interno dos filhos do hero
document.querySelectorAll('.hero-copy > [data-reveal]').forEach(function (el, i) {
  el.style.transitionDelay = (120 + i * 110) + 'ms';
});

function setupStaggerGroup(groupEl, step) {
  Array.prototype.slice.call(groupEl.children).forEach(function (child, i) {
    child.classList.add('reveal-stagger');
    child.style.transitionDelay = (i * step) + 'ms';
  });
}

var revealTargets = [];
document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
  setupStaggerGroup(group, 90);
  revealTargets.push(group);
});
document.querySelectorAll('[data-reveal]').forEach(function (el) { revealTargets.push(el); });

if (reduceMotion || !('IntersectionObserver' in window)) {
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(function (el) { el.classList.add('is-visible'); });
} else {
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var t = entry.target;
      if (t.hasAttribute('data-reveal-group')) {
        t.querySelectorAll('.reveal-stagger').forEach(function (c) { c.classList.add('is-visible'); });
      } else {
        t.classList.add('is-visible');
      }
      revealObserver.unobserve(t);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealTargets.forEach(function (el) { revealObserver.observe(el); });
}

/* ============================================================
   TIMELINE DO PROCESSO — linha cresce + passos em sequência
   ============================================================ */
var timeline = document.querySelector('[data-timeline]');
if (timeline) {
  timeline.querySelectorAll('.tl-step').forEach(function (step, i) {
    step.style.transitionDelay = (i * 90) + 'ms';
    step.style.setProperty('--i', i); // sequência "ao vivo" dos ícones
  });
  var procToast = timeline.parentNode.querySelector('.proc-toast');
  function activateProc() {
    timeline.classList.add('is-active');
    if (procToast && !reduceMotion) procToast.classList.add('live');
  }
  if (reduceMotion || !('IntersectionObserver' in window)) {
    activateProc();
  } else {
    var tlObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { activateProc(); tlObserver.unobserve(timeline); }
      });
    }, { threshold: 0.2 });
    tlObserver.observe(timeline);
  }
}

/* ============================================================
   PREÇOS — contagem numérica ao entrar na viewport
   ============================================================ */
function countUp(el) {
  var target = parseInt(el.getAttribute('data-target'), 10);
  var dur = 1300;
  var start = null;
  function frame(ts) {
    if (!start) start = ts;
    var p = Math.min((ts - start) / dur, 1);
    var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
    var val = Math.round(target * eased);
    el.textContent = 'R$ ' + val.toLocaleString('pt-BR');
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

var priceEls = document.querySelectorAll('.price-val');
if (reduceMotion || !('IntersectionObserver' in window)) {
  priceEls.forEach(function (el) { el.textContent = 'R$ ' + parseInt(el.getAttribute('data-target'), 10).toLocaleString('pt-BR'); });
} else {
  var priceObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { countUp(entry.target); priceObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.6 });
  priceEls.forEach(function (el) { priceObserver.observe(el); });
}

/* ============================================================
   PARALLAX SUAVE DO FUNDO
   ============================================================ */
// Parallax do fundo desativado de propósito: repintar a imagem grande a cada
// scroll causava travadas. O fundo fica fixo (mais leve e fluido).

/* ============================================================
   CURSOR + MICROINTERAÇÕES (desktop / ponteiro fino)
   ============================================================ */
var supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (supportsFinePointer && !reduceMotion) {
  var dot = document.getElementById('cursor-dot');
  var mouseX = 0, mouseY = 0, dotX = 0, dotY = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.classList.add('is-active');
  });

  (function raf() {
    dotX += (mouseX - dotX) * 0.18;
    dotY += (mouseY - dotY) * 0.18;
    dot.style.transform = 'translate(' + dotX + 'px, ' + dotY + 'px) translate(-50%, -50%)';
    requestAnimationFrame(raf);
  })();

  document.querySelectorAll('a, button, .serv-card, .plan-card').forEach(function (el) {
    el.addEventListener('mouseenter', function () { dot.classList.add('is-hovering'); });
    el.addEventListener('mouseleave', function () { dot.classList.remove('is-hovering'); });
  });

  // botões magnéticos
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = btn.getBoundingClientRect();
      var relX = e.clientX - rect.left - rect.width / 2;
      var relY = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = 'translate(' + relX * 0.16 + 'px, ' + relY * 0.3 + 'px)';
    });
    btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
  });
}

/* ============================================================
   ECOSSISTEMA — stagger da frase + parallax magnético dos ícones
   ============================================================ */
document.querySelectorAll('[data-eco] .eco-headline .hw').forEach(function (w, i) {
  w.style.transitionDelay = (i * 45) + 'ms';
});

var ecoStage = document.querySelector('[data-eco]');
var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (ecoStage && fine && !reduceMotion) {
  var chips = ecoStage.querySelectorAll('.eco-chip');
  ecoStage.addEventListener('mousemove', function (e) {
    var r = ecoStage.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width - 0.5;
    var py = (e.clientY - r.top) / r.height - 0.5;
    chips.forEach(function (c) {
      var d = parseFloat(c.getAttribute('data-depth')) || 4;
      c.style.transform = 'translate3d(' + (px * d * 3.2) + 'px,' + (py * d * 3.2) + 'px,0)';
    });
  });
  ecoStage.addEventListener('mouseleave', function () {
    chips.forEach(function (c) { c.style.transform = ''; });
  });
}

/* ============================================================
   DASHBOARD — contadores numéricos genéricos ([data-count])
   ============================================================ */
function countGeneric(el) {
  var target = parseInt(el.getAttribute('data-count'), 10);
  var prefix = el.getAttribute('data-prefix') || '';
  var dur = 1500, start = null;
  function frame(ts) {
    if (!start) start = ts;
    var p = Math.min((ts - start) / dur, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    el.textContent = prefix + Math.round(target * eased).toLocaleString('pt-BR');
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

var countEls = document.querySelectorAll('[data-count]');
if (reduceMotion || !('IntersectionObserver' in window)) {
  countEls.forEach(function (el) {
    el.textContent = (el.getAttribute('data-prefix') || '') + parseInt(el.getAttribute('data-count'), 10).toLocaleString('pt-BR');
  });
} else {
  var countObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { countGeneric(entry.target); countObs.unobserve(entry.target); }
    });
  }, { threshold: 0.6 });
  countEls.forEach(function (el) { countObs.observe(el); });
}

/* ============================================================
   AGENDAMENTO IA — ativa o fluxo (linha + nós em sequência) ao ver
   ============================================================ */
var flowEl = document.querySelector('[data-flow]');
if (flowEl) {
  if (reduceMotion || !('IntersectionObserver' in window)) {
    flowEl.classList.add('is-active');
  } else {
    var flowObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { flowEl.classList.add('is-active'); flowObs.unobserve(flowEl); }
      });
    }, { threshold: 0.3 });
    flowObs.observe(flowEl);
  }
}

/* ============================================================
   FORMULÁRIO DE LEAD — intercepta os CTAs de WhatsApp
   Coleta os dados e monta a mensagem antes de abrir o WhatsApp.
   ============================================================ */
(function () {
  var modal = document.getElementById('lead-modal');
  var form = document.getElementById('lead-form');
  if (!modal || !form) return;

  var pendingHref = '';   // link original do WhatsApp que foi clicado
  var lastFocus = null;   // pra devolver o foco ao fechar

  // Extrai o "assunto" original do link (o texto pré-pronto de cada botão)
  function assuntoDoLink(href) {
    try {
      var u = new URL(href);
      var t = u.searchParams.get('text') || '';
      return t.replace(/^Ol[áa]!\s*/i, '').trim();
    } catch (e) { return ''; }
  }

  function openModal(href, trigger) {
    pendingHref = href;
    lastFocus = trigger || null;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lead-open');
    var first = document.getElementById('lf-empresa');
    if (first) setTimeout(function () { first.focus(); }, 60);
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lead-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  // Intercepta TODOS os links de WhatsApp
  document.querySelectorAll('a[href*="wa.me/"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(link.getAttribute('href'), link);
    });
  });

  // Fechar: botão X, overlay ou ESC
  modal.querySelectorAll('[data-lead-close]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  // Envio: valida, monta a mensagem e abre o WhatsApp
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var campos = {
      empresa:   form.empresa.value.trim(),
      dono:      form.dono.value.trim(),
      nicho:     form.nicho.value.trim(),
      instagram: form.instagram.value.trim(),
      site:      form.site.value.trim(),
      interesse: form.interesse.value.trim()
    };

    // Validação dos obrigatórios
    var obrigatorios = ['empresa', 'dono', 'nicho', 'interesse'];
    var ok = true;
    obrigatorios.forEach(function (nome) {
      var el = form[nome];
      if (!campos[nome]) {
        el.classList.add('is-invalid');
        if (ok) el.focus();
        ok = false;
      } else {
        el.classList.remove('is-invalid');
      }
    });
    if (!ok) return;

    var assunto = assuntoDoLink(pendingHref);

    // Grava o lead no Supabase (não bloqueia o WhatsApp se falhar)
    salvarLeadNoSupabase(campos, assunto);

    // Monta a mensagem
    var linhas = ['Olá! Vim pelo site do Studio Sette.'];
    if (assunto) linhas.push('_' + assunto + '_');
    linhas.push('');
    linhas.push('*Empresa:* ' + campos.empresa);
    linhas.push('*Responsável:* ' + campos.dono);
    linhas.push('*Nicho:* ' + campos.nicho);
    if (campos.instagram) linhas.push('*Instagram:* ' + campos.instagram);
    if (campos.site) linhas.push('*Site:* ' + campos.site);
    linhas.push('*Interesse:* ' + campos.interesse);

    // Preserva o número de telefone do link original
    var phone = '5511954324201';
    var m = /wa\.me\/(\d+)/.exec(pendingHref || '');
    if (m) phone = m[1];

    var url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(linhas.join('\n'));
    window.open(url, '_blank', 'noopener');

    closeModal();
    form.reset();
  });

  // Tira o estado de erro assim que o usuário corrige
  form.querySelectorAll('input, select').forEach(function (el) {
    el.addEventListener('input', function () { el.classList.remove('is-invalid'); });
    el.addEventListener('change', function () { el.classList.remove('is-invalid'); });
  });

  // Grava o lead na tabela "leads" do Supabase (REST). Silencioso: se falhar,
  // o fluxo do WhatsApp continua normalmente.
  function salvarLeadNoSupabase(campos, assunto) {
    var url = window.SUPABASE_URL;
    var key = window.SUPABASE_ANON_KEY;
    if (!url || !key || url.indexOf('__') === 0) return; // ainda não configurado

    fetch(url.replace(/\/$/, '') + '/rest/v1/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': key,
        'Authorization': 'Bearer ' + key,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        empresa:   campos.empresa,
        dono:      campos.dono,
        nicho:     campos.nicho,
        instagram: campos.instagram || null,
        site:      campos.site || null,
        interesse: campos.interesse,
        assunto:   assunto || null,
        status:    'novo'
      })
    }).then(function (res) {
      // Não trava o visitante, mas avisa no console se a gravação falhar
      // (ex.: policy de RLS ausente, chave expirada) pra não perder leads em silêncio.
      if (!res.ok) {
        res.text().then(function (t) {
          console.error('[Studio Sette] Lead NÃO gravado no Supabase — HTTP ' + res.status + ':', t);
        });
      }
    }).catch(function (err) {
      console.error('[Studio Sette] Falha de rede ao gravar lead no Supabase:', err);
    });
  }
})();
