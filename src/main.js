import './style.css';
import './shared/kid-ui.css';
import './shared/animations.css';
import { audio } from './shared/audio-engine.js';
import { onTap } from './shared/touch-utils.js';
import { icons } from './shared/svg-icons.js';

const games = [
  { id: 'colors', title: '颜色碰碰乐', hint: '点亮颜色泡泡', color: '#ffe8d6', icon: icons.ui.palette },
  { id: 'animals', title: '动物音乐会', hint: '听听小动物', color: '#e3f6df', icon: icons.animals.cat },
  { id: 'shapes', title: '形状小管家', hint: '拖到小房子里', color: '#ddf2ff', icon: icons.shapes.star },
  { id: 'drawing', title: '涂鸦小画家', hint: '手指自由画', color: '#ffe1ef', icon: icons.ui.brush }
];

const grid = document.querySelector('#gameGrid');
const soundButton = document.querySelector('#soundButton');

games.forEach((game, index) => {
  const card = document.createElement('a');
  card.className = 'lobby-card anim-pop-in';
  card.href = `./src/games/${game.id}/index.html`;
  card.style.setProperty('--card-bg', game.color);
  card.style.animationDelay = `${index * 70}ms`;
  card.setAttribute('aria-label', `${game.title}，${game.hint}`);
  card.innerHTML = `
    <span class="lobby-card__icon" aria-hidden="true">${game.icon}</span>
    <span class="lobby-card__title">${game.title}</span>
    <span class="lobby-card__hint">${game.hint}</span>
  `;

  onTap(card, () => {
    audio.init();
    audio.playPop();
  });

  grid.append(card);
});

onTap(soundButton, () => {
  audio.init();
  audio.playSuccess();
});

audio.init();

if ('serviceWorker' in navigator && location.protocol !== 'http:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
