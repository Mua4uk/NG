// --- НАСТРОЙКИ ---
const CLICKS_TO_OPEN = 10;
const FRIENDSHIP_START = new Date('2025-09-01T00:00:00');

// Палитра смен цвета подарка в стиле зимней сказки
const GIFT_THEMES = [
  { bg: 'radial-gradient(circle at top, #1e293b 0%, #0f172a 60%, #1e1b4b 100%)', box: '#be123c', ribbon: '#fbbf24' },
  { bg: 'radial-gradient(circle at top, #3b0764 0%, #1e1b4b 65%, #0f172a 100%)', box: '#f472b6', ribbon: '#fef08a' },
  { bg: 'radial-gradient(circle at top, #4c0519 0%, #1f122b 65%, #0f172a 100%)', box: '#e11d48', ribbon: '#fde047' },
  { bg: 'radial-gradient(circle at top, #064e3b 0%, #0f172a 65%, #1e1b4b 100%)', box: '#fb7185', ribbon: '#ffffff' },
  { bg: 'radial-gradient(circle at top, #311042 0%, #170f2e 65%, #090d16 100%)', box: '#d946ef', ribbon: '#fde68a' }
];

const HINT_MESSAGES = [
  'Нажимай смелее, Милита! ✨',
  'Ого, коробка зашевелилась! 🎄',
  'Ещё немного, золотая лента развязывается 🎀',
  'Там внутри кое-что особенное... 👀',
  'Не останавливайся, жми дальше! ❄️',
  'Уже почти получилось! 🎁',
  'Слышишь? Внутри звенят колокольчики ✨',
  'Осталось совсем чуть-чуть! 🔥',
  'Последний рывок, Милита! 🎉',
  'Ура! Подарок открыт! 🥳'
];

// --- ГЕНЕРАТОР ПАДАЮЩЕГО СНЕГА ---
function createSnowflakes() {
  const container = document.getElementById('snow-container');
  const symbols = ['❄', '❅', '❆', '•'];

  for (let i = 0; i < 38; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.fontSize = (Math.random() * 12 + 8) + 'px';
    flake.style.opacity = (Math.random() * 0.6 + 0.25).toFixed(2);
    flake.style.animationDuration = (Math.random() * 6 + 5) + 's';
    flake.style.animationDelay = (Math.random() * 5) + 's';
    container.appendChild(flake);
  }
}

createSnowflakes();

// --- ЭЛЕМЕНТЫ ЭКРАНА 1 И 2 ---
const giftScreen = document.getElementById('gift-screen');
const readyScreen = document.getElementById('ready-screen');
const mainScreen = document.getElementById('main-screen');

const giftBox = document.getElementById('gift-box');
const giftLid = document.getElementById('gift-lid');
const giftBody = document.getElementById('gift-body');
const lidRibbon = document.querySelector('.lid-ribbon');
const bodyRibbon = document.querySelector('.body-ribbon');
const bow = document.querySelector('.bow');

const giftTitle = document.getElementById('gift-title');
const giftHint = document.getElementById('gift-hint');
const progressBar = document.getElementById('progress-bar');
const journeyStats = document.getElementById('journey-stats');
const openFinalBtn = document.getElementById('open-final-btn');

let clicks = 0;
let startTime = Date.now();
let isBusy = false;

giftBox.addEventListener('click', () => {
  if (isBusy) return;
  clicks++;
  isBusy = true;

  giftBox.classList.add('shake');
  giftLid.classList.add('open-jump');

  if (clicks === 1) {
    giftTitle.style.opacity = '0';
  }

  const progress = Math.min((clicks / CLICKS_TO_OPEN) * 100, 100);
  progressBar.style.width = `${progress}%`;
  const msgIndex = Math.min(clicks - 1, HINT_MESSAGES.length - 1);
  giftHint.textContent = HINT_MESSAGES[msgIndex];

  if (clicks % 2 === 0 && clicks < CLICKS_TO_OPEN) {
    const themeIndex = Math.floor(clicks / 2) % GIFT_THEMES.length;
    const theme = GIFT_THEMES[themeIndex];
    document.body.style.background = theme.bg;
    giftLid.style.backgroundColor = theme.box;
    giftBody.style.backgroundColor = theme.box;
    lidRibbon.style.backgroundColor = theme.ribbon;
    bodyRibbon.style.backgroundColor = theme.ribbon;
    bow.style.borderColor = theme.ribbon;
  }

  setTimeout(() => {
    giftBox.classList.remove('shake');
    giftLid.classList.remove('open-jump');
    isBusy = false;

    if (clicks >= CLICKS_TO_OPEN) {
      const secondsSpent = Math.max(1, Math.round((Date.now() - startTime) / 1000));
      journeyStats.textContent = `Твой путь занял ${clicks} кликов и ${secondsSpent} сек. 🥳`;
      giftScreen.classList.remove('active');
      readyScreen.classList.add('active');
    }
  }, 320);
});

openFinalBtn.addEventListener('click', () => {
  readyScreen.classList.remove('active');
  mainScreen.classList.add('active');
  drawGrid();
  startFriendshipTimer();
});
// --- ГРАФИК ФУНКЦИИ СЕРДЦА ---
const canvas = document.getElementById('graph-canvas');
const ctx = canvas.getContext('2d');
const statusText = document.getElementById('draw-status');
const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');

let isDrawing = false;
let userPoints = [];
let isAutoDrawn = false;

function drawGrid() {
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2 + 24;
  const scale = 92;

  ctx.clearRect(0, 0, w, h);
  ctx.shadowBlur = 0;

  // Тёмно-синяя сетка
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let x = cx % (scale / 2); x < w; x += scale / 2) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = cy % (scale / 2); y < h; y += scale / 2) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  // Золотистые оси X и Y
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();

  // Подписи делений
  ctx.fillStyle = '#fde68a';
  ctx.font = '12px sans-serif';
  ctx.fillText('1', cx + scale - 4, cy + 15);
  ctx.fillText('-1', cx - scale - 8, cy + 15);
  ctx.fillText('1', cx + 6, cy - scale + 4);
  ctx.fillText('-1', cx + 6, cy + scale + 4);
  ctx.fillText('x', w - 14, cy - 6);
  ctx.fillText('y', cx + 8, 14);
}

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return { x: clientX - rect.left, y: clientY - rect.top };
}

function startDraw(e) {
  if (isAutoDrawn) return;
  isDrawing = true;
  const pos = getPos(e);
  userPoints.push(pos);
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
}

function moveDraw(e) {
  if (!isDrawing || isAutoDrawn) return;
  e.preventDefault();
  const pos = getPos(e);
  userPoints.push(pos);
  ctx.strokeStyle = '#fbbf24';
  ctx.shadowColor = '#f59e0b';
  ctx.shadowBlur = 8;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
}

function endDraw() {
  isDrawing = false;
  ctx.shadowBlur = 0;
}

canvas.addEventListener('mousedown', startDraw);
canvas.addEventListener('mousemove', moveDraw);
window.addEventListener('mouseup', endDraw);
canvas.addEventListener('touchstart', startDraw, { passive: false });
canvas.addEventListener('touchmove', moveDraw, { passive: false });
canvas.addEventListener('touchend', endDraw);

checkBtn.addEventListener('click', () => {
  if (isAutoDrawn) return;

  if (userPoints.length < 15) {
    statusText.textContent = 'Милита, сначала нарисуй линию на сетке! ✏️';
    statusText.style.color = '#fbbf24';
    return;
  }

  const cx = canvas.width / 2;
  const cy = canvas.height / 2 + 24;
  const scale = 92;
  let errorSum = 0;

  userPoints.forEach(p => {
    const mathX = (p.x - cx) / scale;
    const mathY = (cy - p.y) / scale;
    const val = Math.pow(mathX, 2) + Math.pow(mathY - Math.cbrt(Math.pow(mathX, 2)), 2);
    errorSum += Math.abs(val - 1);
  });

  const avgError = errorSum / userPoints.length;
  isAutoDrawn = true;

  if (avgError < 0.25 && userPoints.length > 40) {
    statusText.textContent = 'Вау, Милита, почти идеально! Смотри, какое волшебство ❤️';
    statusText.style.color = '#fde68a';
  } else {
    statusText.textContent = 'Почти получилось! Смотри, что скрывала формула ❤️✨';
    statusText.style.color = '#f9a8d4';
  }

  animateHeartGraph();
});

function animateHeartGraph() {
  drawGrid();
  const cx = canvas.width / 2;
  const cy = canvas.height / 2 + 24;
  const scale = 92;

  const points = [];
  for (let x = -1; x <= 1; x += 0.01) {
    const rootPart = Math.cbrt(x * x);
    const yTop = rootPart + Math.sqrt(Math.max(0, 1 - x * x));
    points.push({ x: cx + x * scale, y: cy - yTop * scale });
  }
  for (let x = 1; x >= -1; x -= 0.01) {
    const rootPart = Math.cbrt(x * x);
    const yBottom = rootPart - Math.sqrt(Math.max(0, 1 - x * x));
    points.push({ x: cx + x * scale, y: cy - yBottom * scale });
  }

  let idx = 0;
  ctx.strokeStyle = '#fb7185';
  ctx.shadowColor = '#f43f5e';
  ctx.shadowBlur = 14;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  const anim = setInterval(() => {
    if (idx >= points.length) {
      clearInterval(anim);
      ctx.closePath();
      ctx.fillStyle = 'rgba(244, 63, 94, 0.22)';
      ctx.fill();
      ctx.shadowBlur = 0;
      return;
    }
    ctx.lineTo(points[idx].x, points[idx].y);
    ctx.stroke();
    idx += 3;
  }, 15);
}

clearBtn.addEventListener('click', () => {
  userPoints = [];
  isAutoDrawn = false;
  statusText.textContent = 'Рисуй пальцем или мышкой прямо на сетке! ✨';
  statusText.style.color = '#fbcfe8';
  drawGrid();
});

// --- СЧЁТЧИК ДРУЖБЫ С 1 СЕНТЯБРЯ 2025 ---
function startFriendshipTimer() {
  function update() {
    const now = new Date();
    const diff = now - FRIENDSHIP_START;
    if (diff < 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}
