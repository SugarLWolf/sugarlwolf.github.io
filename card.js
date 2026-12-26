// FUTI © 2024 LF112 (@futiwolf) · AGPL-3.0-or-later
// Reimplemented the text reveal and parallax in plain JS, 2026-12-26.
'use strict';

const copy = document.querySelector('#copy');
const label = copy.querySelector('span');
const url = document.querySelector('link[rel=canonical]').href;
let resetLabel;
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(url);
    label.textContent = '已复制';
    clearTimeout(resetLabel);
    resetLabel = setTimeout(() => { label.textContent = '复制链接'; }, 2100);
  } catch {
    // Older browsers and pages without clipboard permission.
    window.prompt('请复制名片链接', url);
  }
});

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = matchMedia('(hover: hover) and (pointer: fine)');
const scene = document.querySelector('.scene');

function reveal(element, delay) {
  const original = element.textContent;
  const letters = Array.from(original);
  const alphabet = '01ACDEFGHJKLMNRSTUWXYZ';
  const start = performance.now() + delay;
  // Reserve the final width and keep the animated glyphs out of screen readers.
  const effect = document.createElement('span');
  effect.className = 'glyphs';
  effect.ariaHidden = 'true';
  element.classList.add('decoding');
  element.append(effect);
  function tick(now) {
    const frame = Math.floor((now - start) / 40);
    if (reduced.matches || frame >= letters.length + 3) {
      effect.remove();
      element.classList.remove('decoding');
      return;
    }
    effect.textContent = letters.map((letter, i) => {
      if (frame < i) return '';
      if (frame >= i + 3 || /[，！]/.test(letter)) return letter;
      return alphabet[Math.floor(Math.random() * alphabet.length)];
    }).join('');
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

if (!reduced.matches) {
  document.querySelectorAll('[data-decode]').forEach((el, i) => reveal(el, 330 * i));
}

function moveScene(event) {
  if (event.pointerType === 'touch' || !pointer.matches || reduced.matches) return;
  const dx = event.clientX / innerWidth - 0.5;
  const dy = event.clientY / innerHeight - 0.5;
  scene.style.setProperty('--x', (-26 * dx).toFixed(1) + 'px');
  scene.style.setProperty('--y', (-18 * dy).toFixed(1) + 'px');
}

function centerScene() {
  scene.style.removeProperty('--x');
  scene.style.removeProperty('--y');
}

window.addEventListener('pointermove', moveScene, { passive: true });
document.documentElement.addEventListener('pointerleave', centerScene);
reduced.addEventListener('change', centerScene);
