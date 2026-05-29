import '../../shared/kid-ui.css';
import '../../shared/animations.css';
import './style.css';
import { audio } from '../../shared/audio-engine.js';
import { onTap } from '../../shared/touch-utils.js';
import { icons } from '../../shared/svg-icons.js';

const colors = [
  { name: '红色', value: '#ff6b6b', note: 523.25 },
  { name: '黄色', value: '#ffd166', note: 659.25 },
  { name: '蓝色', value: '#6ec6ff', note: 783.99 },
  { name: '绿色', value: '#70d87b', note: 587.33 },
  { name: '紫色', value: '#b388ff', note: 698.46 },
  { name: '橙色', value: '#ff9f43', note: 440 }
];

const stage = document.querySelector('#bubbleStage');
const refreshButton = document.querySelector('#refreshButton');
const homeButton = document.querySelector('#homeButton');
const celebration = document.querySelector('#celebration');
let offset = 0;

homeButton.innerHTML = icons.ui.home;
refreshButton.innerHTML = icons.ui.refresh;

function showCelebration() {
  celebration.classList.remove('is-visible');
  requestAnimationFrame(() => celebration.classList.add('is-visible'));
  window.setTimeout(() => celebration.classList.remove('is-visible'), 700);
}

function render() {
  stage.innerHTML = '';
  const group = colors.slice(offset, offset + 4);
  if (group.length < 4) group.push(...colors.slice(0, 4 - group.length));

  group.forEach((color, index) => {
    const bubble = document.createElement('button');
    bubble.className = 'color-bubble anim-pop-in';
    bubble.type = 'button';
    bubble.style.setProperty('--bubble-color', color.value);
    bubble.style.animationDelay = `${index * 80}ms`;
    bubble.setAttribute('aria-label', color.name);
    bubble.innerHTML = '<span class="bubble-shine" aria-hidden="true"></span>';

    onTap(bubble, () => {
      audio.init();
      audio.playNote(color.note, 0.22);
      bubble.classList.remove('anim-bounce');
      requestAnimationFrame(() => bubble.classList.add('anim-bounce'));
      showCelebration();
    });

    stage.append(bubble);
  });
}

onTap(refreshButton, () => {
  audio.init();
  audio.playGentle();
  offset = (offset + 2) % colors.length;
  render();
});

audio.init();
render();
