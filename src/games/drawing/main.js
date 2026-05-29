import '../../shared/kid-ui.css';
import '../../shared/animations.css';
import './style.css';
import { audio } from '../../shared/audio-engine.js';
import { onTap, preventScroll } from '../../shared/touch-utils.js';
import { icons } from '../../shared/svg-icons.js';

const colors = ['#ff6b6b', '#ffd166', '#4ecdc4', '#6ec6ff', '#b388ff'];
const canvas = document.querySelector('#canvas');
const board = document.querySelector('.drawing-board');
const ctx = canvas.getContext('2d');
const homeButton = document.querySelector('#homeButton');
const clearButton = document.querySelector('#clearButton');
const colorDots = document.querySelector('#colorDots');
let activeColor = colors[0];
let drawing = false;
let lastPoint = null;

homeButton.innerHTML = icons.ui.home;
clearButton.innerHTML = icons.ui.trash;
preventScroll(board);

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const previous = ctx.getImageData(0, 0, canvas.width || 1, canvas.height || 1);

  canvas.width = Math.max(1, Math.floor(rect.width * ratio));
  canvas.height = Math.max(1, Math.floor(rect.height * ratio));
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (previous.width > 1 && previous.height > 1) {
    const backup = document.createElement('canvas');
    backup.width = previous.width;
    backup.height = previous.height;
    backup.getContext('2d').putImageData(previous, 0, 0);
    ctx.drawImage(backup, 0, 0, rect.width, rect.height);
  }
}

function pointFromEvent(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

function drawTo(point) {
  if (!lastPoint) {
    lastPoint = point;
  }

  ctx.strokeStyle = activeColor;
  ctx.lineWidth = Math.max(18, Math.min(canvas.clientWidth, canvas.clientHeight) * 0.055);
  ctx.beginPath();
  ctx.moveTo(lastPoint.x, lastPoint.y);
  ctx.lineTo(point.x, point.y);
  ctx.stroke();
  lastPoint = point;
}

colors.forEach((color, index) => {
  const button = document.createElement('button');
  button.className = 'color-dot';
  button.type = 'button';
  button.style.background = color;
  button.setAttribute('aria-label', `颜色 ${index + 1}`);
  if (index === 0) button.classList.add('is-active');

  onTap(button, () => {
    activeColor = color;
    audio.init();
    audio.playNote(520 + index * 80, 0.12);
    [...colorDots.children].forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
  });

  colorDots.append(button);
});

canvas.addEventListener('pointerdown', (event) => {
  audio.init();
  drawing = true;
  lastPoint = pointFromEvent(event);
  canvas.setPointerCapture(event.pointerId);
  drawTo(lastPoint);
});

canvas.addEventListener('pointermove', (event) => {
  if (!drawing) return;
  event.preventDefault();
  drawTo(pointFromEvent(event));
});

canvas.addEventListener('pointerup', () => {
  drawing = false;
  lastPoint = null;
  audio.playPop();
});

canvas.addEventListener('pointercancel', () => {
  drawing = false;
  lastPoint = null;
});

onTap(clearButton, () => {
  audio.init();
  audio.playGentle();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

window.addEventListener('resize', resizeCanvas);
audio.init();
requestAnimationFrame(resizeCanvas);
