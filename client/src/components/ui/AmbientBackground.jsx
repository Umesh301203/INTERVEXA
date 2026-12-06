import { useEffect, useRef } from 'react';
import './AmbientBackground.css';

const HERO_PARTICLES = [
  { top: '14%', left: '10%', delay: '0s', duration: '7.5s', size: 4 },
  { top: '24%', left: '84%', delay: '1.4s', duration: '8.5s', size: 5 },
  { top: '62%', left: '16%', delay: '2.6s', duration: '7s', size: 3 },
  { top: '74%', left: '78%', delay: '0.9s', duration: '9s', size: 4 },
  { top: '42%', left: '48%', delay: '2.1s', duration: '8s', size: 3 },
  { top: '16%', left: '62%', delay: '3.2s', duration: '7.8s', size: 4 },
  { top: '34%', left: '26%', delay: '1.8s', duration: '9.2s', size: 3 },
  { top: '54%', left: '90%', delay: '0.5s', duration: '8.4s', size: 4 },
  { top: '82%', left: '38%', delay: '2.9s', duration: '7.6s', size: 5 },
  { top: '20%', left: '40%', delay: '4.1s', duration: '8.8s', size: 3 },
];

export function AmbientBackground({
  showParticles = false,
  showGrid = true,
  interactive = false,
  animatedGradient = false,
}) {
  const layerRef = useRef(null);

  useEffect(() => {
    if (!interactive) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const handleMove = (event) => {
      const el = layerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
      el.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
      el.style.setProperty('--spot-opacity', '1');
    };

    const handleLeave = () => {
      const el = layerRef.current;
      if (!el) return;
      el.style.setProperty('--spot-opacity', '0.55');
    };

    const parent = layerRef.current?.parentElement;
    if (!parent) return;

    parent.addEventListener('pointermove', handleMove, { passive: true });
    parent.addEventListener('pointerleave', handleLeave, { passive: true });
    return () => {
      parent.removeEventListener('pointermove', handleMove);
      parent.removeEventListener('pointerleave', handleLeave);
    };
  }, [interactive]);

  return (
    <div className="ambient-layer" ref={layerRef} aria-hidden="true">
      {animatedGradient && <div className="ambient-gradient-wash" />}
      {showGrid && <div className="ambient-grid" />}
      <div className="ambient-orb ambient-orb-primary" />
      <div className="ambient-orb ambient-orb-secondary" />
      {animatedGradient && <div className="ambient-orb ambient-orb-tertiary" />}
      {interactive && <div className="ambient-spotlight" />}
      {showParticles &&
        HERO_PARTICLES.map((particle, idx) => (
          <span
            key={idx}
            className="ambient-particle"
            style={{
              top: particle.top,
              left: particle.left,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
    </div>
  );
}
