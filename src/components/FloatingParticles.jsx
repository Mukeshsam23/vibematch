import { useEffect, useRef } from 'react';

export default function FloatingParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const notes = ['♪', '♫', '♩', '♬', '♭', '♮'];
    const particles = Array.from({ length: 22 }, () => createParticle(canvas));

    function createParticle(canvas) {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 12 + 8,
        speedY: -(Math.random() * 0.4 + 0.15),
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
        note: notes[Math.floor(Math.random() * notes.length)],
        phase: Math.random() * Math.PI * 2,
        wobble: Math.random() * 0.8 + 0.3,
        color: Math.random() > 0.6
          ? `rgba(255,79,163,`
          : Math.random() > 0.5
          ? `rgba(196,77,255,`
          : `rgba(255,133,179,`,
      };
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = Date.now() / 1000;

      particles.forEach((p, i) => {
        p.phase += 0.008;
        p.y += p.speedY;
        p.x += Math.sin(p.phase * p.wobble) * 0.4 + p.speedX;
        p.opacity = 0.08 + Math.abs(Math.sin(p.phase * 0.5)) * 0.25;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.font = `${p.size}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText(p.note, p.x, p.y);
        ctx.restore();

        if (p.y < -20) {
          particles[i] = { ...createParticle(canvas), y: canvas.height + 20 };
        }
      });

      // Draw subtle dot grid
      ctx.save();
      for (let x = 0; x < canvas.width; x += 60) {
        for (let y = 0; y < canvas.height; y += 60) {
          const glow = 0.03 + 0.02 * Math.sin(t * 0.5 + x * 0.01 + y * 0.01);
          ctx.globalAlpha = glow;
          ctx.fillStyle = 'rgba(255,79,163,1)';
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      animId = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
