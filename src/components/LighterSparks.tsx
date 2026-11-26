import React, { useEffect, useRef } from 'react';

interface LighterSparksProps {
  active: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  isCode: boolean;
  codeText?: string;
  alpha: number;
}

const CODE_FRAGMENTS = [
  '++', '{ }', '0x1F', 'std::', 'fn()', '1e9+7',
  '*ptr', '=>', 'dp[]', '&&', '0101', 'O(1)',
  'int', 'while', 'bit', '->', 'ai', '!=',
];

const SPARK_COLORS = ['#FFFFFF', '#A3FF12', '#E2FF38', '#00D9A6', '#88FF00'];

export const LighterSparks: React.FC<LighterSparksProps> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const mousePosRef = useRef<{ x: number; y: number; isInside: boolean }>({
    x: 0,
    y: 0,
    isInside: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mousePosRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        isInside: true,
      };

      // Strike sparks on mouse movement across name
      if (active) {
        createFlintStrikeBurst(mousePosRef.current.x, mousePosRef.current.y, 6);
      }
    };

    const handleMouseLeave = () => {
      mousePosRef.current.isInside = false;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handleMouseMove);
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    const createFlintStrikeBurst = (originX: number, originY: number, count = 12) => {
      for (let i = 0; i < count; i++) {
        // Flint spark physics: upward and outward explosion with chaotic angles
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * (Math.PI * 1.4);
        const speed = Math.random() * 8 + 3;
        const isCode = Math.random() < 0.35;
        const codeText = CODE_FRAGMENTS[Math.floor(Math.random() * CODE_FRAGMENTS.length)];

        sparksRef.current.push({
          x: originX + (Math.random() - 0.5) * 20,
          y: originY + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 2,
          vy: Math.sin(angle) * speed - Math.random() * 2,
          length: Math.random() * 14 + 6,
          life: 0,
          maxLife: Math.random() * 25 + 20,
          size: Math.random() * 2.5 + 1.2,
          color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
          isCode,
          codeText,
          alpha: 1,
        });
      }
    };

    // Continuous lighter spark shower when hovering
    let autoSpurtInterval: number | null = null;
    if (active) {
      // Immediate initial flint strike explosion
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      createFlintStrikeBurst(cx, cy, 35);

      autoSpurtInterval = window.setInterval(() => {
        const spawnX = mousePosRef.current.isInside
          ? mousePosRef.current.x + (Math.random() - 0.5) * 40
          : canvas.width / 2 + (Math.random() - 0.5) * (canvas.width * 0.6);
        const spawnY = mousePosRef.current.isInside
          ? mousePosRef.current.y + (Math.random() - 0.5) * 20
          : canvas.height / 2 + (Math.random() - 0.5) * 30;

        createFlintStrikeBurst(spawnX, spawnY, Math.floor(Math.random() * 6 + 4));
      }, 70);
    }

    // Animation loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render & update sparks
      for (let i = sparksRef.current.length - 1; i >= 0; i--) {
        const spark = sparksRef.current[i];
        spark.life++;

        // Decay velocity with air resistance & apply gentle gravity
        spark.vx *= 0.94;
        spark.vy = spark.vy * 0.94 + 0.18; // gravity pulling sparks downward

        spark.x += spark.vx;
        spark.y += spark.vy;

        spark.alpha = Math.max(0, 1 - spark.life / spark.maxLife);

        if (spark.life >= spark.maxLife) {
          sparksRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = spark.alpha;

        if (spark.isCode && spark.codeText) {
          // Floating glowing code snippet spark
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.fillStyle = spark.color;
          ctx.shadowColor = spark.color;
          ctx.shadowBlur = 8;
          ctx.fillText(spark.codeText, spark.x, spark.y);
        } else {
          // Incandescent lighter flint spark with velocity tail
          ctx.strokeStyle = spark.color;
          ctx.lineWidth = spark.size;
          ctx.lineCap = 'round';
          ctx.shadowColor = spark.color;
          ctx.shadowBlur = 10;

          ctx.beginPath();
          ctx.moveTo(spark.x, spark.y);
          // Draw streak pointing back along velocity vector
          const tailX = spark.x - spark.vx * 1.8;
          const tailY = spark.y - spark.vy * 1.8;
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          // Hot ignition head
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(spark.x, spark.y, spark.size * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (parent) {
        parent.removeEventListener('mousemove', handleMouseMove);
        parent.removeEventListener('mouseleave', handleMouseLeave);
      }
      if (autoSpurtInterval) clearInterval(autoSpurtInterval);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-30"
      style={{ overflow: 'visible' }}
    />
  );
};
