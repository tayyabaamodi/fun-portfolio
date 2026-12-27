import { useEffect, useRef } from 'react';

type ParticleKind = 'sparkle' | 'star' | 'heart' | 'dot';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  alpha: number;
  decay: number;
  color: string;
  kind: ParticleKind;
}

const TRAIL_COLORS = ['#f0c5d4', '#faf0a6', '#b0e2f5', '#f6d8d6', '#fffdef'];
const PARTICLE_KINDS: ParticleKind[] = ['sparkle', 'star', 'heart', 'dot'];

function drawSparkle(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.28, -r * 0.28);
  ctx.lineTo(r, 0);
  ctx.lineTo(r * 0.28, r * 0.28);
  ctx.lineTo(0, r);
  ctx.lineTo(-r * 0.28, r * 0.28);
  ctx.lineTo(-r, 0);
  ctx.lineTo(-r * 0.28, -r * 0.28);
  ctx.closePath();
}

function drawStar(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawHeart(ctx: CanvasRenderingContext2D, r: number) {
  const s = r * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, s * 1.1);
  ctx.bezierCurveTo(-s * 1.4, s * 0.2, -s * 1.4, -s * 1.1, 0, -s * 0.4);
  ctx.bezierCurveTo(s * 1.4, -s * 1.1, s * 1.4, s * 0.2, 0, s * 1.1);
  ctx.closePath();
}

export function MagicalCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    if (reducedMotion.matches || coarsePointer.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: TrailParticle[] = [];
    let rafId = 0;
    let lastX = -999;
    let lastY = -999;
    let lastSpawn = 0;

    const spawnParticle = (x: number, y: number, burst = false) => {
      if (particles.length >= 30) particles.shift();
      const angle = burst ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
      const speed = burst ? 0.9 + Math.random() * 1.4 : 0.25 + Math.random() * 0.55;
      particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed + (burst ? -0.3 : 0.35),
        size: burst ? 5 + Math.random() * 4 : 4.2 + Math.random() * 4,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.08,
        alpha: 0.92,
        decay: burst ? 0.026 : 0.022,
        color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
        kind: PARTICLE_KINDS[Math.floor(Math.random() * PARTICLE_KINDS.length)],
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = 'rgba(96, 71, 52, 0.55)';
        ctx.lineWidth = 1.1;

        if (p.kind === 'dot') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          if (p.kind === 'sparkle') drawSparkle(ctx, p.size);
          else if (p.kind === 'star') drawStar(ctx, p.size);
          else drawHeart(ctx, p.size);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (dx * dx + dy * dy < 256 && now - lastSpawn < 36) return;
      lastX = e.clientX;
      lastY = e.clientY;
      lastSpawn = now;
      spawnParticle(e.clientX, e.clientY, false);
      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      for (let i = 0; i < 4; i++) {
        spawnParticle(e.clientX, e.clientY, true);
      }
      ensureLoop();
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[60]"
    />
  );
}
