import { useEffect, useRef } from 'react';
import './effects.css';

export default function Effects() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = canvas.current!;
    const ctx = el.getContext('2d')!;
    const pointer = { x: -999, y: -999 };
    let frame = 0;
    let tilted: HTMLElement | null = null;

    const resize = () => { el.width = window.innerWidth; el.height = window.innerHeight; };
    resize();
    const dots = Array.from({ length: Math.min(70, Math.floor(window.innerWidth / 22)) }, () => ({
      x: Math.random() * el.width,
      y: Math.random() * el.height,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35,
    }));

    // Drifting dots that link to each other and to the pointer
    const draw = () => {
      ctx.clearRect(0, 0, el.width, el.height);
      dots.forEach((d, i) => {
        d.x = (d.x + d.dx + el.width) % el.width;
        d.y = (d.y + d.dy + el.height) % el.height;
        ctx.fillStyle = '#6d8cff';
        ctx.fillRect(d.x - 1, d.y - 1, 2, 2);
        [...dots.slice(i + 1), pointer].forEach((o) => {
          const gap = Math.hypot(d.x - o.x, d.y - o.y);
          const reach = o === pointer ? 180 : 110;
          if (gap > reach) return;
          ctx.strokeStyle = o === pointer ? '#34d399' : '#6d8cff';
          ctx.globalAlpha = 1 - gap / reach;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(o.x, o.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        });
      });
      frame = requestAnimationFrame(draw);
    };
    draw();

    const move = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      const target = e.target as HTMLElement;

      // Light that follows the pointer across cards
      const card = target.closest<HTMLElement>('.card, .lp-panel');
      if (card) {
        const box = card.getBoundingClientRect();
        card.style.setProperty('--x', `${e.clientX - box.left}px`);
        card.style.setProperty('--y', `${e.clientY - box.top}px`);
      }

      // Gentle 3D tilt on the intro page demo
      const panel = target.closest<HTMLElement>('.lp-hero .lp-panel');
      if (tilted && tilted !== panel) tilted.style.transform = '';
      if (panel) {
        const box = panel.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.5;
        const y = (e.clientY - box.top) / box.height - 0.5;
        panel.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg)`;
      }
      tilted = panel;
    };

    const ripple = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest('button')) return;
      const wave = document.createElement('span');
      wave.className = 'ripple';
      wave.style.left = `${e.clientX}px`;
      wave.style.top = `${e.clientY}px`;
      document.body.appendChild(wave);
      setTimeout(() => wave.remove(), 600);
    };

    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current!.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', ripple);
    window.addEventListener('scroll', scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', ripple);
      window.removeEventListener('scroll', scroll);
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="fx-canvas" aria-hidden="true" />
      <div ref={bar} className="fx-progress" aria-hidden="true" />
    </>
  );
}
