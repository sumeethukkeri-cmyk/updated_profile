import React, { useEffect, useState, useRef } from 'react';

export const CursorGlow: React.FC = () => {
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const [visible, setVisible] = useState(false);
  const targetPos = useRef({ x: -1000, y: -1000 });
  const animFrameId = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      // Also dynamically update CSS custom properties on hovered card/container for localized spotlight
      const target = (e.target as HTMLElement)?.closest('.card-matrix, .terminal-block, section') as HTMLElement | null;
      if (target) {
        const rect = target.getBoundingClientRect();
        const localX = e.clientX - rect.left;
        const localY = e.clientY - rect.top;
        target.style.setProperty('--mouse-x', `${localX}px`);
        target.style.setProperty('--mouse-y', `${localY}px`);
      }
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Smooth lerp follow for luxurious tactile cursor glow
    let currentX = -1000;
    let currentY = -1000;

    const followLoop = () => {
      currentX += (targetPos.current.x - currentX) * 0.25;
      currentY += (targetPos.current.y - currentY) * 0.25;
      setPos({ x: Math.round(currentX), y: Math.round(currentY) });
      animFrameId.current = requestAnimationFrame(followLoop);
    };

    animFrameId.current = requestAnimationFrame(followLoop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      {/* Primary Global Ambient Spotlight following cursor */}
      <div
        className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-300"
        style={{
          background: `radial-gradient(550px circle at ${pos.x}px ${pos.y}px, rgba(163, 255, 18, 0.08), rgba(0, 217, 166, 0.04), transparent 70%)`,
        }}
      />

      {/* Tighter Core Cursor Luminescence */}
      <div
        className="pointer-events-none fixed z-40 transition-opacity duration-200"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: '180px',
          height: '180px',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(163, 255, 18, 0.14) 0%, rgba(0, 217, 166, 0.06) 45%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(8px)',
        }}
      />
    </>
  );
};
