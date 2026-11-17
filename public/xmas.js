// =============================================================================
//  xmas.js  -  Efecto navide&#241;o para ConsigControl
//  Encoding: UTF-8
// =============================================================================
(function () {
  'use strict';

  // ── Configuraci&#243;n ───────────────────────────────────────────────────────────
  var ENABLED  = true;   // false → desactiva todo sin borrar el archivo
  var SEASONAL = false;  // true  → solo activo del 1 dic al 6 ene

  if (!ENABLED) return;

  if (SEASONAL) {
    var now   = new Date();
    var month = now.getMonth() + 1; // 1-12
    var day   = now.getDate();
    var active = (month === 12) || (month === 1 && day <= 6);
    if (!active) return;
  }

  // Guard: evitar duplicados si el script se ejecuta dos veces
  if (document.querySelector('.xmas-greet-login, .xmas-greet-banner')) return;

  // ── Helpers ──────────────────────────────────────────────────────────────
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isDark() {
    // Detecta el tema oscuro por clase en <html> o <body>, o por color de fondo
    var html = document.documentElement;
    var body = document.body;
    if (html.classList.contains('dark') || body.classList.contains('dark')) return true;
    if (html.classList.contains('light') || body.classList.contains('light')) return false;
    // Fallback: leer el color de fondo computado
    var bg = getComputedStyle(body).backgroundColor;
    var rgb = bg.match(/\d+/g);
    if (rgb) {
      var lum = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
      return lum < 128;
    }
    return true; // asumir dark
  }

  // ── 1. NIEVE ─────────────────────────────────────────────────────────────
  if (!reducedMotion) {
    var snowCanvas = document.createElement('canvas');
    snowCanvas.className = 'xmas-snow';
    Object.assign(snowCanvas.style, {
      position:      'fixed',
      top:           '0',
      left:          '0',
      width:         '100%',
      height:        '100%',
      pointerEvents: 'none',
      zIndex:        '9999',
    });
    document.body.appendChild(snowCanvas);

    var FLAKE_COUNT = 80;
    var flakes = [];

    function resizeSnow() {
      snowCanvas.width  = window.innerWidth;
      snowCanvas.height = window.innerHeight;
    }
    resizeSnow();
    window.addEventListener('resize', resizeSnow);

    function randomFlake() {
      return {
        x:     Math.random() * snowCanvas.width,
        y:     Math.random() * snowCanvas.height,
        r:     1.2 + Math.random() * 2.2,       // radio 1.2–3.4 px
        speed: 0.4 + Math.random() * 0.7,        // ca&#237;da lenta
        swing: Math.random() * Math.PI * 2,      // fase de balanceo
        swingSpeed: 0.008 + Math.random() * 0.012,
        amp:   15 + Math.random() * 25,          // amplitud balanceo
      };
    }

    for (var i = 0; i < FLAKE_COUNT; i++) flakes.push(randomFlake());

    var snowPaused = false;
    var rafId;

    function drawSnow() {
      if (snowPaused) return;
      var ctx = snowCanvas.getContext('2d');
      ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);

      var color = isDark() ? '255,255,255' : '50,50,60';

      for (var j = 0; j < flakes.length; j++) {
        var f = flakes[j];
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + color + ',0.30)';
        ctx.fill();

        // Mover
        f.y += f.speed;
        f.swing += f.swingSpeed;
        f.x += Math.sin(f.swing) * 0.5;

        // Reiniciar al salir por abajo o por los lados
        if (f.y > snowCanvas.height + 10) {
          f.y = -10;
          f.x = Math.random() * snowCanvas.width;
        }
        if (f.x > snowCanvas.width + 20)  f.x = -10;
        if (f.x < -20) f.x = snowCanvas.width + 10;
      }

      rafId = requestAnimationFrame(drawSnow);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        snowPaused = true;
        cancelAnimationFrame(rafId);
      } else {
        snowPaused = false;
        drawSnow();
      }
    });

    drawSnow();
  }

  // ── 2. GORRO DE NAVIDAD ──────────────────────────────────────────────────
  var hatCanvas = document.createElement('canvas');
  var HAT_W = 56;
  var HAT_H = 56;
  hatCanvas.width  = HAT_W;
  hatCanvas.height = HAT_H;
  hatCanvas.className = 'xmas-hat';
  Object.assign(hatCanvas.style, {
    position:      'fixed',
    pointerEvents: 'none',
    zIndex:        '10000',
    transform:     'rotate(-45deg)',
    transformOrigin: 'center center',
  });

  function drawHat() {
    var ctx = hatCanvas.getContext('2d');
    ctx.clearRect(0, 0, HAT_W, HAT_H);

    // ── Cuerpo del gorro (tri&#225;ngulo rojo) ──
    ctx.beginPath();
    ctx.moveTo(HAT_W * 0.5,  2);           // punta
    ctx.lineTo(HAT_W * 0.92, HAT_H * 0.78); // base derecha
    ctx.lineTo(HAT_W * 0.08, HAT_H * 0.78); // base izquierda
    ctx.closePath();
    var bodyGrad = ctx.createLinearGradient(0, 2, 0, HAT_H * 0.78);
    bodyGrad.addColorStop(0,   '#cc1414');
    bodyGrad.addColorStop(1,   '#ff2a2a');
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // ── Dobladillo blanco ──
    ctx.beginPath();
    ctx.rect(HAT_W * 0.05, HAT_H * 0.76, HAT_W * 0.9, HAT_H * 0.14);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.beginPath();
    ctx.rect(HAT_W * 0.05, HAT_H * 0.76, HAT_W * 0.9, HAT_H * 0.14);
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fill();

    // ── Pom-pom blanco en la punta ──
    ctx.beginPath();
    ctx.arc(HAT_W * 0.5, 7, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(255,255,255,0.6)';
    ctx.shadowBlur  = 4;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
  drawHat();

  document.body.appendChild(hatCanvas);

  // Posicionar el gorro sobre la esquina superior izquierda del elemento objetivo
  function positionHat() {
    // Intentar el card del login primero, luego el topbar
    var target = document.querySelector('.xmas-hat-target') ||
                 document.querySelector('.card')            ||
                 document.querySelector('.topbar')          ||
                 document.querySelector('header');
    if (!target) return;

    var r = target.getBoundingClientRect();
    hatCanvas.style.left = (r.left - HAT_W * 0.5) + 'px';
    hatCanvas.style.top  = (r.top  - HAT_H * 0.5) + 'px';
    hatCanvas.style.display = 'block';
  }

  positionHat();
  window.addEventListener('resize', positionHat);
  // Re-posicionar en cada frame para seguir el elemento si hay animaciones/scroll
  if (!reducedMotion) {
    (function loop() { positionHat(); requestAnimationFrame(loop); })();
  }

  // ── 3. TEXTO FESTIVO ─────────────────────────────────────────────────────

  // Estilos comunes del degradado
  var GRAD_STYLE = [
    'background: linear-gradient(90deg, #fbbf24, #ef4444, #22c55e)',
    '-webkit-background-clip: text',
    'background-clip: text',
    '-webkit-text-fill-color: transparent',
    'color: transparent',
  ].join(';');

  var EMOJI_STYLE = [
    'background: none',
    '-webkit-text-fill-color: initial',
    'color: inherit',
    'display: inline',
  ].join(';');

  // ── 3a. Saludo en Login ──
  function injectLoginGreet() {
    // Ya existe?
    if (document.querySelector('.xmas-greet-login')) return;

    // Buscar el <h1> del card del login (texto "ConsigControl")
    var h1 = document.querySelector('.card h1');
    if (!h1) return;

    var greet = document.createElement('p');
    greet.className = 'xmas-greet-login';
    Object.assign(greet.style, {
      margin:     '0.35rem 0 0',
      fontSize:   '0.95rem',
      fontWeight: '700',
      lineHeight: '1.4',
      textAlign:  'center',
      letterSpacing: '-0.01em',
    });
    // Usar innerHTML con entidades para evitar problemas de encoding
    greet.innerHTML =
      '<span style="' + EMOJI_STYLE + '">&#127876;</span>' +
      '<span style="' + GRAD_STYLE  + '"> &iexcl;Feliz Navidad! </span>' +
      '<span style="' + EMOJI_STYLE + '">&#127877;</span>';

    h1.insertAdjacentElement('afterend', greet);
  }

  // ── 3b. Banner en Dashboard ──
  function injectDashboardBanner() {
    if (document.querySelector('.xmas-greet-banner')) return;

    var topbar = document.querySelector('.topbar-content') || document.querySelector('.topbar');
    if (!topbar) return;

    var banner = document.createElement('div');
    banner.className = 'xmas-greet-banner';
    Object.assign(banner.style, {
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'center',
      gap:            '0.4rem',
      padding:        '0.3rem 1rem',
      background:     isDark()
        ? 'rgba(251,191,36,0.07)'
        : 'rgba(239,68,68,0.06)',
      borderBottom:   isDark()
        ? '1px solid rgba(251,191,36,0.15)'
        : '1px solid rgba(239,68,68,0.15)',
      fontSize:       '0.78rem',
      fontWeight:     '700',
      letterSpacing:  '0.01em',
      textAlign:      'center',
      userSelect:     'none',
    });
    banner.innerHTML =
      '<span style="' + EMOJI_STYLE + '">&#127876;</span>' +
      '<span style="' + GRAD_STYLE  + '">&iexcl;Feliz Navidad y Pr&oacute;spero A&ntilde;o Nuevo!</span>' +
      '<span style="' + EMOJI_STYLE + '">&#127877;</span>';

    // Insertar antes del topbar (o al inicio del body como fallback)
    var topbarEl = document.querySelector('.topbar') || topbar;
    topbarEl.parentNode.insertBefore(banner, topbarEl);
  }

  // ── Lanzar la l&#243;gica correcta seg&#250;n la vista actual ──
  function applyGreeting() {
    var isLoginView = !!document.querySelector('.card h1');
    if (isLoginView) {
      injectLoginGreet();
    } else if (document.querySelector('.topbar')) {
      injectDashboardBanner();
    }
    // Reposicionar el gorro con la vista actual
    positionHat();
  }

  // Esperar al DOM y volver a intentar si la SPA a&#250;n no renderiz&#243;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      applyGreeting();
    });
  } else {
    applyGreeting();
  }

  // Observar cambios en el DOM para detectar navegaci&#243;n dentro de la SPA
  var observer = new MutationObserver(function () {
    applyGreeting();
  });
  observer.observe(document.body, { childList: true, subtree: true });

})();
