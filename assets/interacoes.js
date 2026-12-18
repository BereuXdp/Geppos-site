// Efeitos interativos com a Motion (motion.dev/examples), usados pela home e pelo cardápio.
import { animate, scroll, inView, stagger } from 'https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const ease = [.25, .46, .45, .94];

if (!reduced) {
  // barra de progresso de leitura no topo
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.append(bar);
  scroll(animate(bar, { scaleX: [0, 1] }, { ease: 'linear' }));

  // títulos sobem palavra por palavra quando entram na tela
  document.querySelectorAll('[data-split]').forEach((title) => {
    const wrap = (node) => [...node.childNodes].forEach((child) => {
      if (child.nodeType !== Node.TEXT_NODE) return wrap(child);
      const frag = document.createDocumentFragment();
      child.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) return frag.append(part);
        const outer = document.createElement('span');
        const inner = document.createElement('span');
        outer.className = 'word';
        inner.className = 'word__in';
        inner.textContent = part;
        outer.append(inner);
        frag.append(outer);
      });
      child.replaceWith(frag);
    });
    wrap(title);
    const words = title.querySelectorAll('.word__in');
    words.forEach((w) => { w.style.transform = 'translateY(105%)'; });
    inView(title, () => {
      animate(words, { y: ['105%', '0%'] }, { duration: .9, delay: stagger(.06), ease });
    }, { margin: '0px 0px -10% 0px' });
  });

  if (finePointer) {
    // botões com efeito ímã: seguem de leve o ponteiro e voltam com uma mola
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
        animate(btn, { x, y }, { type: 'spring', stiffness: 260, damping: 18 });
      });
      btn.addEventListener('pointerleave', () => {
        animate(btn, { x: 0, y: 0 }, { type: 'spring', stiffness: 220, damping: 14 });
      });
    });

    // fotos que inclinam em 3D acompanhando o ponteiro
    document.querySelectorAll('[data-tilt]').forEach((box) => {
      const img = box.querySelector('img');
      if (!img) return;
      img.style.transition = 'none';
      box.style.perspective = '900px';
      box.addEventListener('pointermove', (e) => {
        const r = box.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        animate(img, { rotateY: px * 8, rotateX: -py * 8, scale: 1.06 }, { type: 'spring', stiffness: 180, damping: 20 });
      });
      box.addEventListener('pointerleave', () => {
        animate(img, { rotateY: 0, rotateX: 0, scale: 1 }, { type: 'spring', stiffness: 140, damping: 18 });
      });
    });
  }
}
