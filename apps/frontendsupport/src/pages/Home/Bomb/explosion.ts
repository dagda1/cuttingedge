import { scrapColors, scraps } from './commits';
import { bit } from './Explosion.css';
import { random } from './random';

const scrapCount = 54;

interface ExplosionElements {
  stage: HTMLElement;
  wrap: HTMLElement;
  ring: HTMLElement;
  flash: HTMLElement;
  bits: HTMLElement;
}

function throwScrap(container: HTMLElement, index: number, reach: number): void {
  const scrap = document.createElement('span');
  scrap.className = bit;
  scrap.textContent = scraps[index % scraps.length];
  scrap.style.color = scrapColors[index % scrapColors.length];
  container.appendChild(scrap);

  const angle = random() * Math.PI * 2;
  const distance = reach * (0.22 + random() * 0.42);
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance * 0.8;
  const rotation = (random() - 0.5) * 540;

  scrap.animate(
    [
      { transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 },
      {
        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rotation}deg) scale(1)`,
        opacity: 1,
        offset: 0.55,
      },
      {
        transform: `translate(calc(-50% + ${x * 1.12}px), calc(-50% + ${y * 1.12 + 60}px)) rotate(${rotation * 1.2}deg) scale(1)`,
        opacity: 0,
      },
    ],
    {
      duration: 1900 + random() * 1500,
      delay: 200 + random() * 120,
      easing: 'cubic-bezier(.1,.8,.2,1)',
      fill: 'both',
    },
  );
}

export function explode({ stage, wrap, ring, flash, bits }: ExplosionElements): void {
  const bounds = stage.getBoundingClientRect();
  const reach = Math.hypot(bounds.width, bounds.height);
  const size = wrap.getBoundingClientRect().width;

  flash.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 650, easing: 'ease-out' });
  ring.animate(
    [
      { transform: 'scale(1)', opacity: 1 },
      { transform: `scale(${reach / 8})`, opacity: 0 },
    ],
    { duration: 900, easing: 'cubic-bezier(.1,.7,.2,1)' },
  );
  wrap.animate([{ transform: wrap.style.transform }, { transform: `scale(${(reach / size) * 2.6})` }], {
    duration: 320,
    easing: 'cubic-bezier(.6,0,.9,.3)',
  });

  for (let index = 0; index < scrapCount; index++) {
    throwScrap(bits, index, reach);
  }
}
