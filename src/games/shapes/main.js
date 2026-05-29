import '../../shared/kid-ui.css';
import '../../shared/animations.css';
import './style.css';
import { audio } from '../../shared/audio-engine.js';
import { onDrag, onTap, preventScroll } from '../../shared/touch-utils.js';
import { icons } from '../../shared/svg-icons.js';

const shapeIds = ['circle', 'triangle', 'square', 'star'];
const targetArea = document.querySelector('#targetArea');
const pieceArea = document.querySelector('#pieceArea');
const homeButton = document.querySelector('#homeButton');
const resetButton = document.querySelector('#resetButton');
const celebration = document.querySelector('#celebration');
let matched = new Set();

homeButton.innerHTML = icons.ui.home;
resetButton.innerHTML = icons.ui.refresh;
preventScroll(document.querySelector('.shapes-screen'));

function rectCenter(rect) {
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  };
}

function showCelebration() {
  celebration.classList.remove('is-visible');
  requestAnimationFrame(() => celebration.classList.add('is-visible'));
  window.setTimeout(() => celebration.classList.remove('is-visible'), 700);
}

function render() {
  matched = new Set();
  targetArea.innerHTML = '';
  pieceArea.innerHTML = '';

  shapeIds.forEach((id) => {
    const target = document.createElement('div');
    target.className = `shape-target shape-target--${id}`;
    target.dataset.shape = id;
    target.setAttribute('aria-label', `${id} 的位置`);
    target.innerHTML = icons.shapes[id];
    targetArea.append(target);
  });

  [...shapeIds].sort(() => Math.random() - 0.5).forEach((id, index) => {
    const piece = document.createElement('button');
    piece.className = 'shape-piece kid-card anim-pop-in';
    piece.type = 'button';
    piece.dataset.shape = id;
    piece.style.animationDelay = `${index * 70}ms`;
    piece.setAttribute('aria-label', `拖动 ${id}`);
    piece.innerHTML = icons.shapes[id];
    pieceArea.append(piece);

    onDrag(piece, {
      onStart() {
        audio.init();
        piece.classList.remove('anim-pop-in');
        piece.classList.add('is-dragging');
      },
      onMove(event, { dx, dy }) {
        event.preventDefault();
        piece.style.transform = `translate(${dx}px, ${dy}px) scale(1.05)`;
      },
      onEnd() {
        const pieceCenter = rectCenter(piece.getBoundingClientRect());
        const target = [...targetArea.children].find((item) => item.dataset.shape === id);
        const targetCenter = rectCenter(target.getBoundingClientRect());
        const distance = Math.hypot(pieceCenter.x - targetCenter.x, pieceCenter.y - targetCenter.y);

        piece.classList.remove('is-dragging');
        if (distance < 72) {
          matched.add(id);
          target.classList.add('is-filled');
          piece.classList.add('is-matched');
          piece.style.transform = 'scale(0.88)';
          piece.disabled = true;
          audio.playSuccess();

          if (matched.size === shapeIds.length) {
            showCelebration();
          }
        } else {
          piece.style.transform = '';
          audio.playGentle();
        }
      }
    });
  });
}

onTap(resetButton, () => {
  audio.init();
  audio.playPop();
  render();
});

audio.init();
render();
