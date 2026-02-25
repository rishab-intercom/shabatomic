import { useEffect, useRef } from 'react';

/**
 * Animated SVG wave background with neon glow effects.
 * Uses canvas for smooth, performant wave rendering.
 */
export default function WaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const waves = [
      { amplitude: 50, frequency: 0.008, speed: 0.02, color: 'rgba(0, 245, 255, 0.15)', yOffset: 0.65 },
      { amplitude: 40, frequency: 0.012, speed: 0.025, color: 'rgba(255, 0, 228, 0.12)', yOffset: 0.7 },
      { amplitude: 60, frequency: 0.006, speed: 0.015, color: 'rgba(180, 0, 255, 0.1)', yOffset: 0.75 },
      { amplitude: 30, frequency: 0.015, speed: 0.03, color: 'rgba(77, 77, 255, 0.12)', yOffset: 0.6 },
      { amplitude: 35, frequency: 0.01, speed: 0.022, color: 'rgba(57, 255, 20, 0.08)', yOffset: 0.8 },
    ];

    const drawWave = (
      wave: typeof waves[0],
      t: number,
    ) => {
      const { amplitude, frequency, speed, color, yOffset } = wave;
      const baseY = canvas.height * yOffset;

      ctx.beginPath();
      ctx.moveTo(0, canvas.height);

      for (let x = 0; x <= canvas.width; x += 2) {
        const y =
          baseY +
          Math.sin(x * frequency + t * speed) * amplitude +
          Math.sin(x * frequency * 2.5 + t * speed * 1.5) * (amplitude * 0.3);
        ctx.lineTo(x, y);
      }

      ctx.lineTo(canvas.width, canvas.height);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };

    // Draw neon glow lines on top of waves
    const drawNeonLine = (
      wave: typeof waves[0],
      t: number,
      glowColor: string,
    ) => {
      const { amplitude, frequency, speed, yOffset } = wave;
      const baseY = canvas.height * yOffset;

      ctx.beginPath();
      for (let x = 0; x <= canvas.width; x += 2) {
        const y =
          baseY +
          Math.sin(x * frequency + t * speed) * amplitude +
          Math.sin(x * frequency * 2.5 + t * speed * 1.5) * (amplitude * 0.3);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = glowColor;
      ctx.lineWidth = 2;
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 20;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const neonColors = [
      'rgba(0, 245, 255, 0.6)',
      'rgba(255, 0, 228, 0.5)',
      'rgba(180, 0, 255, 0.5)',
      'rgba(77, 77, 255, 0.5)',
      'rgba(57, 255, 20, 0.4)',
    ];

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw filled wave areas
      waves.forEach((wave, _i) => {
        drawWave(wave, time);
      });

      // Draw neon glow lines on top
      waves.forEach((wave, i) => {
        drawNeonLine(wave, time, neonColors[i]);
      });

      time += 1;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
