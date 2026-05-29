import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { onDrag } from '../src/shared/touch-utils.js';

const requiredFiles = [
  'index.html',
  'src/main.js',
  'src/shared/audio-engine.js',
  'src/shared/touch-utils.js',
  'src/shared/svg-icons.js',
  'src/games/colors/index.html',
  'src/games/animals/index.html',
  'src/games/shapes/index.html',
  'src/games/drawing/index.html',
  'public/manifest.json',
  'public/sw.js',
  '.github/workflows/deploy.yml'
];

test('first release contains only the four polished games', async () => {
  for (const file of requiredFiles) {
    assert.equal(existsSync(file), true, `${file} should exist`);
  }

  const main = await readFile('src/main.js', 'utf8');
  const gameIds = [...main.matchAll(/id:\s*'([^']+)'/g)].map((match) => match[1]);

  assert.deepEqual(gameIds, ['colors', 'animals', 'shapes', 'drawing']);
  assert.equal(main.includes('memory'), false);
  assert.equal(main.includes('instruments'), false);
  assert.equal(main.includes('counting'), false);
  assert.equal(main.includes('odd-one-out'), false);
});

test('shared modules expose the planned first-release interfaces', async () => {
  const audio = await readFile('src/shared/audio-engine.js', 'utf8');
  const touch = await readFile('src/shared/touch-utils.js', 'utf8');
  const icons = await readFile('src/shared/svg-icons.js', 'utf8');

  for (const name of ['init', 'playPop', 'playSuccess', 'playGentle', 'playAnimal', 'playNote', 'setVolume']) {
    assert.match(audio, new RegExp(`\\b${name}\\b`));
  }
  assert.equal(audio.includes('playInstrument'), false);

  for (const name of ['onTap', 'onDrag', 'preventScroll', 'requestFullscreen']) {
    assert.match(touch, new RegExp(`export function ${name}\\b`));
  }

  assert.match(icons, /animals/);
  assert.match(icons, /shapes/);
  assert.match(icons, /ui/);
  assert.equal(icons.includes('xylophone'), false);
});

test('shape dragging clears entry animation before applying drag transforms', async () => {
  const shapesMain = await readFile('src/games/shapes/main.js', 'utf8');

  assert.match(
    shapesMain,
    /piece\.classList\.remove\('anim-pop-in'\)/,
    'drag start should remove pop-in animation so CSS animation fill does not override inline transform'
  );
});

test('onDrag emits movement deltas after the dead zone', () => {
  const listeners = new Map();
  const element = {
    addEventListener(type, handler) {
      listeners.set(type, handler);
    },
    setPointerCapture(pointerId) {
      assert.equal(pointerId, 42);
    }
  };
  const moves = [];
  let started = false;
  let ended = false;

  onDrag(element, {
    onStart() {
      started = true;
    },
    onMove(event, delta) {
      event.preventDefault();
      moves.push(delta);
    },
    onEnd(event, state) {
      ended = state.dragging;
    }
  });

  listeners.get('pointerdown')({ pointerId: 42, clientX: 100, clientY: 100 });
  listeners.get('pointermove')({ pointerId: 42, clientX: 104, clientY: 104, preventDefault() {} });
  listeners.get('pointermove')({ pointerId: 42, clientX: 150, clientY: 70, preventDefault() {} });
  listeners.get('pointerup')({ pointerId: 42 });

  assert.equal(started, true);
  assert.deepEqual(moves, [{ dx: 50, dy: -30 }]);
  assert.equal(ended, true);
});
