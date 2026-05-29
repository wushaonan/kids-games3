import '../../shared/kid-ui.css';
import '../../shared/animations.css';
import './style.css';
import { audio } from '../../shared/audio-engine.js';
import { onTap } from '../../shared/touch-utils.js';
import { icons } from '../../shared/svg-icons.js';

const animals = [
  { id: 'cat', name: '小猫' },
  { id: 'dog', name: '小狗' },
  { id: 'duck', name: '小鸭' },
  { id: 'cow', name: '奶牛' },
  { id: 'sheep', name: '小羊' },
  { id: 'bird', name: '小鸟' }
];

const stage = document.querySelector('#animalStage');
const homeButton = document.querySelector('#homeButton');
const concertButton = document.querySelector('#concertButton');

homeButton.innerHTML = icons.ui.home;

animals.forEach((animal, index) => {
  const button = document.createElement('button');
  button.className = 'animal-card kid-card anim-pop-in';
  button.type = 'button';
  button.style.animationDelay = `${index * 65}ms`;
  button.setAttribute('aria-label', animal.name);
  button.innerHTML = `<span class="animal-card__icon icon-wrap">${icons.animals[animal.id]}</span>`;

  onTap(button, () => {
    audio.init();
    audio.playAnimal(animal.id);
    button.classList.remove('is-singing');
    requestAnimationFrame(() => button.classList.add('is-singing'));
    window.setTimeout(() => button.classList.remove('is-singing'), 520);
  });

  stage.append(button);
});

onTap(concertButton, () => {
  audio.init();
  animals.slice(0, 4).forEach((animal, index) => {
    window.setTimeout(() => audio.playAnimal(animal.id), index * 190);
  });
});

audio.init();
