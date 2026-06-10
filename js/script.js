/* ═══════════════════════════════════════════════════════════════
   VALENTINES — script.js  (versão final)
   Módulos:
   1. CONFIG
   2. DADOS (fotos, memórias)
   3. UTILITÁRIOS
   4. PARTÍCULAS
   5. MÚSICA (player com progresso e volume)
   6. NAVEGAÇÃO (com histórico para botão Voltar)
   7. CORAÇÃO DE PALAVRAS (estático, responsivo)
   8. CORAÇÕES ESCONDIDOS
   9. GALERIA POLAROID
   10. CONTADOR DO RELACIONAMENTO
   11. LIVRO DE MEMÓRIAS (bug da capa corrigido)
   12. COFRE DO AMOR
   13. PÁGINA SECRETA
   14. EASTER EGGS
   15. MODAIS
   16. CONFETTI
   17. INIT
═══════════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────
   1. CONFIG — edite aqui as suas informações
───────────────────────────────────────── */
const CONFIG = {
  // Data de início do namoro: new Date(ano, mês-1, dia)
  startDate: new Date(2026, 3, 1, 0, 0, 0),   // 1 de abril de 2024

  // Senha do cofre (sem maiúsculas/minúsculas)
  vaultPassword: 'te amo',

  // Código secreto de teclado
  secretCode: 'amor',

  // Caminho do arquivo de música (deixe '' para desabilitar)
  musicUrl: 'audio/Brent Faiyaz - Butterflies.mp3',

  // Nome exibido no player
  musicName: '♫ Brent Faiyaz — Butterflies',
};

/* ─────────────────────────────────────────
   2. DADOS
───────────────────────────────────────── */

// Galeria Polaroid
const PHOTOS = [
  { src: 'img/ai ai.jpeg',       caption: 'Felizes ♥',        memory: 'Você é meu lugar preferido no mundo. Cada sorriso seu guardo no coração.' },
  { src: 'img/wallpaper.jpeg',   caption: 'Meu amor',          memory: 'Cada sorriso seu ilumina meu dia inteiro.' },
  { src: 'img/lado.jpeg',        caption: 'Ao seu lado',       memory: 'Ao seu lado, qualquer lugar vira o melhor lugar.' },
  { src: 'img/juntos.jpeg',      caption: 'Juntos ♡',          memory: 'Meu coração escolhe você todos os dias, sem hesitar.' },
  { src: 'img/WhatsApp Image 2026-06-09 at 10.33.59 (6).jpeg',  caption: 'Momento nosso',   memory: 'Juntos somos muito mais felizes do que separados.' },
  { src: 'img/WhatsApp Image 2026-06-09 at 10.33.59 (8).jpeg',  caption: 'Recordar é viver', memory: 'Você é a melhor parte de toda a minha história.' },
  { src: 'img/fotolegal.jpeg',   caption: 'Amor de verdade',   memory: 'Amor de verdade parece exatamente isso aqui.' },
  { src: 'img/parque2.jpeg',     caption: 'Para sempre',       memory: 'Para sempre e mais um pouco, com você ♥' },
  { src: 'img/WhatsApp Image 2026-06-09 at 10.33.59 (9).jpeg',  caption: 'Meu presente',    memory: 'Meu maior presente foi te encontrar nessa vida.' },
];

// Livro de Memórias
const MEMORIES = [
  { src: 'img/ai ai.jpeg',     title: 'O começo de tudo',      text: 'Quando você entrou na minha vida, tudo ficou mais colorido. Obrigado por existir.' },
  { src: 'img/wallpaper.jpeg', title: 'Olhares que dizem tudo', text: 'Há momentos em que não precisamos de palavras. O olhar já diz tudo o que o coração sente.' },
  { src: 'img/lado.jpeg',      title: 'Do meu lado',           text: 'Ao seu lado é onde quero estar. Sempre. Em todas as estações da vida.' },
  { src: 'img/juntos.jpeg',    title: 'Juntos somos mais',     text: 'Cada aventura é melhor quando você está aqui. Obrigado por cada momento compartilhado.' },
  { src: 'img/fotolegal.jpeg', title: 'Memórias que ficam',    text: 'Estas memórias vão ficar para sempre. Você faz parte das melhores páginas da minha vida.' },
];

/* ─────────────────────────────────────────
   3. UTILITÁRIOS
───────────────────────────────────────── */
const $ = id  => document.getElementById(id);
const $$= sel => document.querySelectorAll(sel);

function formatTime(sec) {
  if (!isFinite(sec) || isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/* ─────────────────────────────────────────
   4. PARTÍCULAS
───────────────────────────────────────── */
(function initParticles() {
  const canvas = $('particles-canvas');
  const ctx    = canvas.getContext('2d');
  const chars  = ['♥','❤','♡','✦','·','💕'];
  let   parts  = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function spawn() {
    return {
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      size:   Math.random() * 13 + 4,
      speedY: Math.random() * 1.5 + 0.4,
      speedX: (Math.random() - 0.5) * 0.8,
      opacity:Math.random() * 0.45 + 0.1,
      char:   chars[Math.floor(Math.random() * chars.length)],
    };
  }

  for (let i = 0; i < 35; i++) {
    const p = spawn();
    p.y = Math.random() * canvas.height;
    parts.push(p);
  }

  (function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts.forEach((p, i) => {
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle   = '#ff4d6d';
      ctx.font        = `${p.size}px serif`;
      ctx.fillText(p.char, p.x, p.y);
      p.y -= p.speedY;
      p.x += p.speedX;
      if (p.y < -20) parts[i] = spawn();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  })();
})();

/* ─────────────────────────────────────────
   5. MÚSICA — player com progresso e volume
───────────────────────────────────────── */
const MUSIC = (function() {
  let audio    = null;
  let playing  = false;
  let panelOpen = false;

  const toggleBtn  = $('music-toggle');
  const panel      = $('music-panel');
  const playBtn    = $('music-play-btn');
  const seekBar    = $('music-seek');
  const volBar     = $('music-volume');
  const curTime    = $('music-current');
  const durTime    = $('music-duration');
  const titleEl    = $('music-title');

  // Preenche o nome da música
  if (titleEl) titleEl.textContent = CONFIG.musicName;

  if (CONFIG.musicUrl) {
    audio = new Audio(CONFIG.musicUrl);
    audio.loop   = true;
    audio.volume = 0.5;

    // Atualiza barra de progresso a cada segundo
    audio.addEventListener('timeupdate', () => {
      if (!audio.duration) return;
      const pct = (audio.currentTime / audio.duration) * 100;
      seekBar.value = pct;
      curTime.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener('loadedmetadata', () => {
      durTime.textContent = formatTime(audio.duration);
    });

    // Drag na seek bar
    seekBar.addEventListener('input', () => {
      if (!audio.duration) return;
      audio.currentTime = (seekBar.value / 100) * audio.duration;
    });

    // Volume
    volBar.addEventListener('input', () => {
      audio.volume = parseFloat(volBar.value);
    });
  } else {
    // Sem música: desabilita controles
    if (playBtn) playBtn.disabled = true;
    if (seekBar) seekBar.disabled = true;
    if (volBar)  volBar.disabled  = true;
    toggleBtn.style.opacity = '0.4';
    toggleBtn.title = 'Adicione uma música em CONFIG.musicUrl';
  }

  function setPlayState(state) {
    playing = state;
    if (playBtn) playBtn.textContent = playing ? '⏸' : '▶';
    toggleBtn.classList.toggle('active', playing);
  }

  function playPause() {
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlayState(false);
    } else {
      audio.play().catch(() => {});
      setPlayState(true);
    }
  }

  function togglePanel() {
    panelOpen = !panelOpen;
    panel.classList.toggle('open', panelOpen);
  }

  // Botão circular: abre/fecha painel
  toggleBtn.addEventListener('click', togglePanel);

  // Botão play/pause dentro do painel
  if (playBtn) playBtn.addEventListener('click', playPause);

  // Fecha painel ao clicar fora
  document.addEventListener('click', (e) => {
    if (panelOpen && !$('music-player').contains(e.target)) {
      panelOpen = false;
      panel.classList.remove('open');
    }
  });

  return { playPause, isPlaying: () => playing };
})();

/* ─────────────────────────────────────────
   6. NAVEGAÇÃO
───────────────────────────────────────── */
let secretUnlocked = false;
let pageHistory    = [];   // histórico para suporte ao botão Voltar

function goTo(pageId) {
  if (pageId === 'page-secret' && !secretUnlocked) return;

  // Guarda página atual no histórico (evita duplicatas)
  const current = document.querySelector('.page.active');
  if (current && current.id !== pageId) {
    pageHistory.push(current.id);
  }

  // Esconde todas
  $$('.page').forEach(p => {
    p.style.display = 'none';
    p.classList.remove('active', 'entering');
  });

  const target = $(pageId);
  if (!target) return;

  target.style.display = 'flex';
  void target.offsetWidth;           // força reflow
  target.classList.add('active', 'entering');

  // Scroll suave pro topo (mobile)
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Ações especiais por página
  if (pageId === 'page2') drawHeart();
  if (pageId === 'page4') startCounter();
}

/* ─────────────────────────────────────────
   7. CORAÇÃO DE PALAVRAS — estático, responsivo
   Redesenhado para funcionar igual em qualquer
   tamanho de tela, incluindo celular.
───────────────────────────────────────── */
function drawHeart() {
  const canvas = $('heart-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Determina tamanho baseado no container
  const parent    = canvas.parentElement;
  const maxW      = Math.min(parent.offsetWidth - 24, 560);
  const SIZE      = maxW;               // canvas quadrado
  canvas.width    = SIZE;
  canvas.height   = SIZE;
  // Atualiza o estilo para que o CSS max-width funcione corretamente
  canvas.style.width  = SIZE + 'px';
  canvas.style.height = SIZE + 'px';

  ctx.clearRect(0, 0, SIZE, SIZE);

  const cx  = SIZE / 2;
  const cy  = SIZE / 2;
  // Escala proporcional ao tamanho do canvas
  const sc  = SIZE / 560;
  const R   = 15 * sc;   // raio base para a curva paramétrica

  /* ── Gera os vértices do polígono do coração ── */
  const verts = [];
  for (let t = 0; t <= Math.PI * 2; t += 0.025) {
    verts.push({
      x: cx + 16 * Math.pow(Math.sin(t), 3) * R,
      y: cy - (13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t)) * R,
    });
  }

  /* ── Ray-casting: ponto dentro do polígono? ── */
  function inside(px, py) {
    let inside = false;
    for (let i = 0, j = verts.length - 1; i < verts.length; j = i++) {
      const xi = verts[i].x, yi = verts[i].y;
      const xj = verts[j].x, yj = verts[j].y;
      if (((yi > py) !== (yj > py)) &&
          (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  }

  /* ── Palavras e cores ── */
  const words = [
    'I love you', 'Te amo', 'Meu amor', 'Você é tudo',
    'Para sempre', 'Meu coração', 'I love you', 'Feliz',
    'Juntos', 'Especial', 'Meu bem', 'I love you',
    'Te amo', 'Meu mundo', 'Você', 'Sorrir',
    'Eterno', 'I love you', 'Com você', 'Minha vida',
    'Te quero', 'Amor', 'I love you', 'Carinho',
    'Abraço', 'Meu tudo', 'Te amo', 'Nosso amor',
    'I love you', 'Pra sempre', 'Especial', 'Lindo(a)',
  ];
  const colors = ['#ff4d6d','#ff758f','#ffb3c1','#c9184a','#ff85a1','#ffc2d4'];

  /* ── Bounding-box do coração para iterar ── */
  const bx1 = Math.min(...verts.map(v => v.x));
  const bx2 = Math.max(...verts.map(v => v.x));
  const by1 = Math.min(...verts.map(v => v.y));
  const by2 = Math.max(...verts.map(v => v.y));

  // Espaçamento adaptativo: proporcional ao canvas
  const step = Math.round(26 * sc);
  let wi = 0;

  for (let y = by1 + 4; y < by2; y += step) {
    for (let x = bx1 + 4; x < bx2; x += step + Math.round(6 * sc)) {
      if (inside(x, y)) {
        const word  = words[wi % words.length];
        const big   = word === 'I love you' || word === 'Te amo';
        const fs    = Math.round((big ? 13 : 10) * sc);
        wi++;
        ctx.font        = `italic ${fs}px Georgia, serif`;
        ctx.fillStyle   = colors[wi % colors.length];
        ctx.globalAlpha = 0.82 + (Math.random() * 0.18);
        ctx.fillText(word, x - ctx.measureText(word).width / 2, y);
      }
    }
  }
  ctx.globalAlpha = 1;

  /* ── Contorno suave ── */
  ctx.beginPath();
  verts.forEach((v, i) => i === 0 ? ctx.moveTo(v.x, v.y) : ctx.lineTo(v.x, v.y));
  ctx.closePath();
  ctx.strokeStyle = 'rgba(255,77,109,0.55)';
  ctx.lineWidth   = Math.max(1, 2 * sc);
  ctx.stroke();

  /* ── Brilho central ── */
  const grd = ctx.createRadialGradient(cx, cy - 10 * sc, 0, cx, cy, SIZE * 0.48);
  grd.addColorStop(0,   'rgba(255,100,150,0.08)');
  grd.addColorStop(1,   'rgba(255,100,150,0)');
  ctx.fillStyle = grd;
  ctx.beginPath();
  verts.forEach((v, i) => i === 0 ? ctx.moveTo(v.x, v.y) : ctx.lineTo(v.x, v.y));
  ctx.closePath();
  ctx.fill();
}

// Redesenha o coração se a janela for redimensionada enquanto page2 estiver ativa
window.addEventListener('resize', () => {
  if (document.querySelector('#page2.active')) drawHeart();
});

/* ─────────────────────────────────────────
   8. CORAÇÕES ESCONDIDOS
───────────────────────────────────────── */
const HEARTS = (function() {
  const found = new Set();
  const total = 5;

  function updateCounter() {
    $('hearts-found').textContent = found.size;
    if (found.size > 0) $('heart-counter').classList.add('glow');
    if (found.size === total) setTimeout(() => openModal('modal-conquista'), 600);
  }

  function showNotif() {
    const n = $('heart-notif');
    n.classList.add('show');
    setTimeout(() => n.classList.remove('show'), 2200);
  }

  function init() {
    $$('.hidden-heart').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.dataset.id;
        if (found.has(id)) return;
        found.add(id);
        el.classList.add('found');
        showNotif();
        updateCounter();
      });
    });
  }

  return { init };
})();

/* ─────────────────────────────────────────
   9. GALERIA POLAROID
───────────────────────────────────────── */
(function buildGallery() {
  const gallery   = $('gallery');
  if (!gallery) return;
  const rotations = [-3, 2, -2, 3, -1, 2, -3, 1, -2];

  PHOTOS.forEach((photo, i) => {
    const card = document.createElement('div');
    card.className = 'polaroid';
    card.style.setProperty('--rot', `${rotations[i % rotations.length]}deg`);
    card.title = 'Clique para ampliar';

    const img = document.createElement('img');
    img.src     = photo.src;
    img.alt     = photo.caption;
    img.loading = 'lazy';

    const cap = document.createElement('p');
    cap.className   = 'polaroid-caption';
    cap.textContent = photo.caption;

    card.appendChild(img);
    card.appendChild(cap);
    gallery.appendChild(card);

    card.addEventListener('click', () => openPhotoModal(photo));
  });
})();

function openPhotoModal(photo) {
  $('modal-foto-img').src               = photo.src;
  $('modal-foto-caption').textContent   = photo.caption;
  $('modal-foto-memory').textContent    = photo.memory;
  openModal('modal-foto');
}

/* ─────────────────────────────────────────
   10. CONTADOR DO RELACIONAMENTO
───────────────────────────────────────── */
let counterInterval = null;

function startCounter() {
  if (counterInterval) clearInterval(counterInterval);

  function update() {
    const now  = new Date();
    let   years  = now.getFullYear()  - CONFIG.startDate.getFullYear();
    let   months = now.getMonth()     - CONFIG.startDate.getMonth();
    if (months < 0) { years--; months += 12; }

    const after = new Date(CONFIG.startDate);
    after.setFullYear(after.getFullYear() + years);
    after.setMonth(after.getMonth() + months);
    const remDays = Math.floor((now - after) / 86400000);

    $('cnt-years').textContent  = years;
    $('cnt-months').textContent = months;
    $('cnt-days').textContent   = remDays;
    $('cnt-hours').textContent  = String(now.getHours()).padStart(2, '0');
    $('cnt-mins').textContent   = String(now.getMinutes()).padStart(2, '0');
    $('cnt-secs').textContent   = String(now.getSeconds()).padStart(2, '0');
  }

  update();
  counterInterval = setInterval(update, 1000);
}

/* ─────────────────────────────────────────
   11. LIVRO DE MEMÓRIAS
   BUG CORRIGIDO: a capa agora aparece
   imediatamente ao entrar na página 5,
   sem precisar navegar e voltar.
───────────────────────────────────────── */
const BOOK = (function() {
  let currentPage = 0;
  const totalPages = MEMORIES.length;

  /* Constrói as páginas de memória dinamicamente */
  function build() {
    const book = $('book');
    if (!book) return;

    MEMORIES.forEach((mem, i) => {
      const page  = document.createElement('div');
      page.className = 'book-page';
      page.id        = `book-mem-${i}`;

      const inner = document.createElement('div');
      inner.className = 'memory-page-inner';

      const img = document.createElement('img');
      img.src     = mem.src;
      img.alt     = mem.title;
      img.loading = 'lazy';

      const h4 = document.createElement('h4');
      h4.textContent = mem.title;

      const p = document.createElement('p');
      p.textContent = mem.text;

      inner.appendChild(img);
      inner.appendChild(h4);
      inner.appendChild(p);
      page.appendChild(inner);
      book.appendChild(page);
    });

    // ── CORREÇÃO: ativa a capa imediatamente, sem chamar showPage()
    //    que tentaria fazer animação de uma página "atual" inexistente
    const cover = $('book-cover');
    if (cover) cover.classList.add('active-page');
    currentPage = 0;
    syncControls();
  }

  function getPageEl(n) {
    return n === 0 ? $('book-cover') : $(`book-mem-${n - 1}`);
  }

  function showPage(n) {
    if (n === currentPage) return;
    const leaving  = getPageEl(currentPage);
    const arriving = getPageEl(n);
    if (!leaving || !arriving) return;

    // Remove classes de animação anteriores
    leaving.classList.remove('flipping-out', 'flipping-in', 'active-page');
    arriving.classList.remove('flipping-out', 'flipping-in', 'active-page');

    // Anima saída
    leaving.classList.add('flipping-out');

    // Após metade da animação, troca e anima entrada
    setTimeout(() => {
      leaving.classList.remove('flipping-out', 'active-page');
      arriving.classList.add('flipping-in', 'active-page');
      setTimeout(() => arriving.classList.remove('flipping-in'), 460);
    }, 230);

    currentPage = n;
    syncControls();
  }

  function syncControls() {
    const btnPrev = $('btn-prev-page');
    const btnNext = $('btn-next-page');
    const indic   = $('page-indicator');
    if (btnPrev) btnPrev.disabled = (currentPage === 0);
    if (btnNext) btnNext.disabled = (currentPage === totalPages);
    if (indic)   indic.textContent = currentPage === 0 ? 'Capa' : `${currentPage} / ${totalPages}`;
  }

  return {
    build,
    next: () => { if (currentPage < totalPages) showPage(currentPage + 1); },
    prev: () => { if (currentPage > 0)          showPage(currentPage - 1); },
  };
})();

function nextPage() { BOOK.next(); }
function prevPage() { BOOK.prev(); }

/* ─────────────────────────────────────────
   12. COFRE DO AMOR
───────────────────────────────────────── */
function checkVault() {
  const input = $('vault-input');
  const msg   = $('vault-msg');
  const lock  = $('vault-lock');
  const val   = input.value.trim().toLowerCase();

  if (val === CONFIG.vaultPassword.toLowerCase()) {
    lock.textContent = '🔓';
    lock.classList.add('unlock-anim');
    msg.textContent  = 'Você acertou! Abrindo a surpresa... ✨';
    msg.className    = 'vault-msg success';
    setTimeout(() => {
      lock.classList.remove('unlock-anim');
      unlockSecret();
    }, 1400);

  } else if (val === '') {
    msg.textContent = 'Você sabe o que dizer para mim, né? 😉';
    msg.className   = 'vault-msg error';

  } else {
    const errors = [
      'Quase... pensa com o coração 💕',
      'Hmm, não é isso. O que você sente por mim? 😊',
      'Tente de novo. A resposta está no coração ♥',
      'Você sabe! Pensa... o que você me diz toda hora? 💭',
    ];
    msg.textContent = errors[Math.floor(Math.random() * errors.length)];
    msg.className   = 'vault-msg error';

    // Shake no input
    input.style.transform  = 'translateX(-8px)';
    setTimeout(() => { input.style.transform = 'translateX(8px)';  }, 100);
    setTimeout(() => { input.style.transform = 'translateX(0)';    }, 200);
  }
}

/* ─────────────────────────────────────────
   13. PÁGINA SECRETA
───────────────────────────────────────── */
function unlockSecret() {
  secretUnlocked = true;
  goTo('page-secret');
  spawnConfettiRain();
}

/* ─────────────────────────────────────────
   14. EASTER EGGS
───────────────────────────────────────── */

// — 5 cliques no coração = carta secreta —
(function() {
  const heartEl  = $('main-heart');
  const counter  = $('click-counter');
  let   clicks   = 0;
  if (!heartEl) return;

  heartEl.addEventListener('click', () => {
    clicks++;
    const rem = 5 - clicks;
    counter.textContent = clicks < 5 ? `${rem} cliques...` : '';

    // Feedback visual
    const g = heartEl.querySelector('.heart-glyph');
    g.style.transform = 'scale(1.35)';
    setTimeout(() => g.style.transform = '', 140);

    if (clicks >= 5) {
      clicks = 0;
      openModal('modal-carta');
    }
  });
})();

// — Digitar "amor" no teclado —
(function() {
  const code   = CONFIG.secretCode.toLowerCase();
  let   buffer = '';

  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    buffer = (buffer + e.key.toLowerCase()).slice(-code.length);
    if (buffer === code) { buffer = ''; showEasterEgg(); }
  });
})();

function showEasterEgg() {
  const el = $('easter-egg');
  el.classList.add('show');
  const hide = () => { el.classList.remove('show'); el.removeEventListener('click', hide); };
  el.addEventListener('click', hide);
  setTimeout(hide, 4000);
}

// — Triple-click no título da página secreta —
document.addEventListener('DOMContentLoaded', () => {
  const t = document.querySelector('.secret-title');
  if (!t) return;
  let tc = 0;
  t.addEventListener('click', () => { if (++tc >= 3) { tc = 0; spawnConfettiRain(); } });
});

/* ─────────────────────────────────────────
   15. MODAIS
───────────────────────────────────────── */
function openModal(id) {
  const m = $(id);
  if (!m) return;
  m.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (id === 'modal-conquista') spawnModalConfetti();
}

function closeModal(id) {
  const m = $(id);
  if (!m) return;
  m.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    $$('.modal.open').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
  }
});

/* ─────────────────────────────────────────
   16. CONFETTI
───────────────────────────────────────── */
function spawnModalConfetti() {
  const burst = $('confetti-burst');
  if (!burst) return;
  burst.innerHTML = '';
  const cols = ['#ff4d6d','#ffb3c1','#f5c842','#a0e4ff','#c9b1ff'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.cssText = `
      left:${Math.random()*100}%;
      top:${Math.random()*30}%;
      background:${cols[i % cols.length]};
      animation-delay:${Math.random()*0.8}s;
      animation-duration:${1.2+Math.random()*0.8}s;
      transform:rotate(${Math.random()*360}deg);
    `;
    burst.appendChild(p);
  }
}

// Injeta keyframe de queda para confetti global
(function() {
  const s = document.createElement('style');
  s.textContent = `
    @keyframes confettiFallGlobal {
      0%   { opacity:1; transform:translateY(0)    rotate(0deg); }
      100% { opacity:0; transform:translateY(105vh) rotate(720deg); }
    }
  `;
  document.head.appendChild(s);
})();

function spawnConfettiRain() {
  const cols = ['#ff4d6d','#ffb3c1','#f5c842','#a0e4ff','#c9b1ff','#fff'];
  for (let i = 0; i < 80; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position:fixed;
      left:${Math.random()*100}vw;
      top:-20px;
      width:${Math.random()*10+6}px;
      height:${Math.random()*10+6}px;
      background:${cols[Math.floor(Math.random()*cols.length)]};
      border-radius:${Math.random()>.5?'50%':'2px'};
      z-index:9999;
      pointer-events:none;
      animation:confettiFallGlobal ${1.5+Math.random()}s ease ${Math.random()*0.5}s forwards;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 3000);
  }
}

/* ─────────────────────────────────────────
   17. INIT
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Corações escondidos
  HEARTS.init();

  // Livro (constrói páginas + ativa capa corretamente)
  BOOK.build();

  // Reposiciona hover secret aleatoriamente
  const hs = $('hover-secret');
  if (hs) hs.style.bottom = `${3 + Math.random() * 4}rem`;

  // Garante que a página 1 está visível
  goTo('page1');
});