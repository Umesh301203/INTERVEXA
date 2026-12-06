import { useEffect, useRef } from 'react';
import { initWebGLFluid } from '../../utils/webglFluid';

/**
 * Reusable GPU-accelerated WebGL Navier-Stokes fluid backdrop.
 * Renders a pointer-events: none canvas behind content and respects prefers-reduced-motion.
 */
export function FluidBackground({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let destroyFluid = null;

    const startIfAllowed = () => {
      if (motionQuery.matches) return;
      destroyFluid = initWebGLFluid(canvas);
    };

    startIfAllowed();

    const handleMotionChange = (event) => {
      if (event.matches) {
        if (destroyFluid) {
          destroyFluid();
          destroyFluid = null;
        }
      } else if (!destroyFluid) {
        startIfAllowed();
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      if (destroyFluid) {
        destroyFluid();
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}
