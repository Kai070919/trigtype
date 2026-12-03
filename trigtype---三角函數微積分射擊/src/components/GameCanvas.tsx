import React, { useEffect, useRef } from 'react';
import { Enemy, LaserBeam, Particle, Shockwave, FloatingText } from '../types/game';

interface GameCanvasProps {
  enemies: Enemy[];
  lasers: LaserBeam[];
  particles: Particle[];
  shockwaves: Shockwave[];
  floatingTexts: FloatingText[];
  lockedEnemyId: string | null;
  playerHp: number;
  maxPlayerHp: number;
  onSelectEnemy: (id: string) => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  enemies,
  lasers,
  particles,
  shockwaves,
  floatingTexts,
  lockedEnemyId,
  playerHp,
  maxPlayerHp,
  onSelectEnemy,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<{ x: number; y: number; speed: number; size: number; alpha: number }[]>([]);
  const playerAngleRef = useRef<number>(-Math.PI / 2);
  const nebulaImgRef = useRef<HTMLImageElement | null>(null);

  // Initialize nebula image and stars
  useEffect(() => {
    const img = new Image();
    img.src = '/src/assets/images/space_calculus_nebula_1793001445472.jpg';
    img.onload = () => {
      nebulaImgRef.current = img;
    };

    // Pre-seed 120 stars for parallax
    const stars = [];
    for (let i = 0; i < 120; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        speed: 0.2 + Math.random() * 0.8,
        size: 0.8 + Math.random() * 1.8,
        alpha: 0.3 + Math.random() * 0.7,
      });
    }
    starsRef.current = stars;
  }, []);

  // Main canvas render frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Draw Space Background
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, width, height);

      // Subtle background nebula if loaded
      if (nebulaImgRef.current) {
        ctx.save();
        ctx.globalAlpha = 0.22;
        ctx.drawImage(nebulaImgRef.current, 0, 0, width, height);
        ctx.restore();
      }

      // Parallax Stars
      ctx.save();
      for (const star of starsRef.current) {
        star.y += star.speed * 0.0012;
        if (star.y > 1) {
          star.y = 0;
          star.x = Math.random();
        }
        const sx = star.x * width;
        const sy = star.y * height;
        ctx.fillStyle = `rgba(186, 230, 253, ${star.alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Subtle trigonometric sine wave grid in background
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.04)';
      ctx.lineWidth = 1;
      const time = Date.now() * 0.001;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 10) {
        const y = height * 0.45 + Math.sin(x * 0.015 + time) * 35;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.beginPath();
      for (let x = 0; x <= width; x += 10) {
        const y = height * 0.55 + Math.cos(x * 0.012 - time) * 45;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // 2. Player Coordinates
      const playerX = width / 2;
      const playerY = height - 85;

      // Calculate target angle
      const lockedEnemy = enemies.find(e => e.id === lockedEnemyId);
      if (lockedEnemy) {
        const targetAngle = Math.atan2(lockedEnemy.y - playerY, lockedEnemy.x - playerX);
        // Smoothly interpolate angle
        playerAngleRef.current += (targetAngle - playerAngleRef.current) * 0.2;
      } else {
        // Point straight up
        const targetAngle = -Math.PI / 2;
        playerAngleRef.current += (targetAngle - playerAngleRef.current) * 0.1;
      }

      // 3. Draw Laser Targeting Guide Line if locked
      if (lockedEnemy) {
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.setLineDash([4, 6]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(playerX, playerY);
        ctx.lineTo(lockedEnemy.x, lockedEnemy.y);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Draw Lasers
      for (const laser of lasers) {
        ctx.save();
        ctx.shadowColor = laser.color;
        ctx.shadowBlur = 12;
        ctx.strokeStyle = laser.color;
        ctx.lineWidth = laser.width;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.moveTo(laser.startX, laser.startY);
        ctx.lineTo(laser.targetX, laser.targetY);
        ctx.stroke();

        // White core intense beam
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(1, laser.width * 0.4);
        ctx.beginPath();
        ctx.moveTo(laser.startX, laser.startY);
        ctx.lineTo(laser.targetX, laser.targetY);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Draw Shockwaves
      for (const wave of shockwaves) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        ctx.strokeStyle = wave.color;
        ctx.globalAlpha = Math.max(0, wave.alpha);
        ctx.lineWidth = wave.width;
        ctx.shadowColor = wave.color;
        ctx.shadowBlur = 14;
        ctx.stroke();
        ctx.restore();
      }

      // 6. Draw Particles
      for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;

        if (p.shape === 'square') {
          ctx.translate(p.x, p.y);
          if (p.rotation !== undefined) ctx.rotate(p.rotation);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 7. Draw Enemies
      for (const enemy of enemies) {
        const isLocked = enemy.id === lockedEnemyId;

        ctx.save();
        ctx.translate(enemy.x, enemy.y);

        // Shake effect on hit
        if (enemy.shakeTime && enemy.shakeTime > 0) {
          const shakeX = (Math.random() - 0.5) * 6;
          const shakeY = (Math.random() - 0.5) * 6;
          ctx.translate(shakeX, shakeY);
        }

        // Draw Ship Body based on type
        ctx.shadowColor = enemy.glowColor;
        ctx.shadowBlur = isLocked ? 20 : 10;

        if (enemy.type === 'boss') {
          // Boss Flagship
          ctx.fillStyle = enemy.hitFlash ? '#ffffff' : '#7f1d1d';
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2.5;

          // Main heavy hull
          ctx.beginPath();
          ctx.moveTo(0, 32);
          ctx.lineTo(-38, 12);
          ctx.lineTo(-46, -18);
          ctx.lineTo(-24, -32);
          ctx.lineTo(0, -22);
          ctx.lineTo(24, -32);
          ctx.lineTo(46, -18);
          ctx.lineTo(38, 12);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Glowing reactor core
          ctx.fillStyle = '#f97316';
          ctx.beginPath();
          ctx.arc(0, 0, 10 + Math.sin(Date.now() * 0.008) * 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (enemy.type === 'fighter') {
          // Fighter / Corvette
          ctx.fillStyle = enemy.hitFlash ? '#ffffff' : '#1e1b4b';
          ctx.strokeStyle = '#818cf8';
          ctx.lineWidth = 2;

          ctx.beginPath();
          ctx.moveTo(0, 22);
          ctx.lineTo(-26, 4);
          ctx.lineTo(-18, -18);
          ctx.lineTo(0, -8);
          ctx.lineTo(18, -18);
          ctx.lineTo(26, 4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Energy wings
          ctx.fillStyle = '#6366f1';
          ctx.beginPath();
          ctx.arc(0, 2, 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Scout Interceptor
          ctx.fillStyle = enemy.hitFlash ? '#ffffff' : '#042f2e';
          ctx.strokeStyle = '#2dd4bf';
          ctx.lineWidth = 2;

          ctx.beginPath();
          ctx.moveTo(0, 16);
          ctx.lineTo(-18, -8);
          ctx.lineTo(-8, -14);
          ctx.lineTo(0, -6);
          ctx.lineTo(8, -14);
          ctx.lineTo(18, -8);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        // Target Lock Reticle
        if (isLocked) {
          ctx.save();
          const reticleTime = Date.now() * 0.004;
          ctx.rotate(reticleTime);
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 6]);

          const radius = enemy.type === 'boss' ? 52 : 36;
          ctx.beginPath();
          ctx.arc(0, 0, radius, 0, Math.PI * 2);
          ctx.stroke();

          // Crosshair ticks
          ctx.setLineDash([]);
          ctx.strokeStyle = '#0284c7';
          ctx.beginPath();
          ctx.moveTo(0, -radius - 6);
          ctx.lineTo(0, -radius + 4);
          ctx.moveTo(0, radius + 6);
          ctx.lineTo(0, radius - 4);
          ctx.moveTo(-radius - 6, 0);
          ctx.lineTo(-radius + 4, 0);
          ctx.moveTo(radius + 6, 0);
          ctx.lineTo(radius - 4, 0);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();

        // Draw Math Problem Tag above ship
        ctx.save();
        const tagY = enemy.y - (enemy.type === 'boss' ? 44 : 32);

        // Problem Box container
        ctx.font = '600 13px "JetBrains Mono", monospace';
        const textMetrics = ctx.measureText(enemy.problem.prompt);
        const tagW = Math.max(90, textMetrics.width + 24);
        const tagH = 24;

        ctx.fillStyle = isLocked ? 'rgba(15, 23, 42, 0.92)' : 'rgba(15, 23, 42, 0.8)';
        ctx.strokeStyle = isLocked ? '#38bdf8' : (enemy.type === 'boss' ? '#ef4444' : '#64748b');
        ctx.lineWidth = isLocked ? 2 : 1;

        ctx.beginPath();
        ctx.roundRect(enemy.x - tagW / 2, tagY - tagH / 2, tagW, tagH, 6);
        ctx.fill();
        ctx.stroke();

        // Text
        ctx.fillStyle = isLocked ? '#38bdf8' : '#f8fafc';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(enemy.problem.prompt, enemy.x, tagY);

        // Mini HP Bar below ship
        const hpBarW = tagW;
        const hpBarH = 4;
        const hpBarY = enemy.y + (enemy.type === 'boss' ? 38 : 22);
        const hpPercent = Math.max(0, enemy.hp / enemy.maxHp);

        ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
        ctx.fillRect(enemy.x - hpBarW / 2, hpBarY, hpBarW, hpBarH);

        ctx.fillStyle = enemy.type === 'boss' ? '#ef4444' : (hpPercent > 0.5 ? '#10b981' : '#f59e0b');
        ctx.fillRect(enemy.x - hpBarW / 2, hpBarY, hpBarW * hpPercent, hpBarH);

        ctx.restore();
      }

      // 8. Draw Player Ship
      ctx.save();
      ctx.translate(playerX, playerY);
      ctx.rotate(playerAngleRef.current + Math.PI / 2); // Ship faces target

      // Engine Thruster Flame
      const flameLength = 16 + Math.random() * 12;
      ctx.fillStyle = '#38bdf8';
      ctx.shadowColor = '#0284c7';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.moveTo(-7, 24);
      ctx.lineTo(0, 24 + flameLength);
      ctx.lineTo(7, 24);
      ctx.closePath();
      ctx.fill();

      // Core thruster core
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-3, 24);
      ctx.lineTo(0, 24 + flameLength * 0.6);
      ctx.lineTo(3, 24);
      ctx.closePath();
      ctx.fill();

      // Interceptor Hull
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;

      ctx.beginPath();
      ctx.moveTo(0, -28); // Tip
      ctx.lineTo(14, -6);
      ctx.lineTo(26, 16); // Right wing tip
      ctx.lineTo(12, 22);
      ctx.lineTo(7, 18);
      ctx.lineTo(0, 22);
      ctx.lineTo(-7, 18);
      ctx.lineTo(-12, 22);
      ctx.lineTo(-26, 16); // Left wing tip
      ctx.lineTo(-14, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cockpit Glow
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.ellipse(0, -4, 4, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Dual wing cannon nodes
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-22, 0, 3, 10);
      ctx.fillRect(19, 0, 3, 10);

      // Player Shield Ring if damaged
      const hpRatio = playerHp / maxPlayerHp;
      if (hpRatio < 0.6) {
        ctx.strokeStyle = hpRatio < 0.3 ? 'rgba(239, 68, 68, 0.5)' : 'rgba(245, 158, 11, 0.4)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, 34, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();

      // 9. Draw Floating Combat Text
      for (const text of floatingTexts) {
        ctx.save();
        ctx.font = `700 ${Math.round(14 * text.scale)}px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = text.color;
        ctx.globalAlpha = Math.max(0, text.alpha);
        ctx.shadowColor = text.color;
        ctx.shadowBlur = 10;
        ctx.fillText(text.text, text.x, text.y);
        ctx.restore();
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [enemies, lasers, particles, shockwaves, floatingTexts, lockedEnemyId, playerHp, maxPlayerHp]);

  // Click on canvas to lock onto closest or clicked enemy
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    let closestEnemy: Enemy | null = null;
    let minDistance = 80; // Click radius

    for (const enemy of enemies) {
      const dist = Math.hypot(enemy.x - clickX, enemy.y - clickY);
      if (dist < minDistance) {
        minDistance = dist;
        closestEnemy = enemy;
      }
    }

    if (closestEnemy) {
      onSelectEnemy(closestEnemy.id);
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleCanvasClick}
      className="w-full h-full block cursor-crosshair"
    />
  );
};
