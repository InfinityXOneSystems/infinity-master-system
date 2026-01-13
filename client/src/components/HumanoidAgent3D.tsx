import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface HumanoidAgent3DProps {
  agentName: string;
  agentColor: string;
  className?: string;
}

const HumanoidAgent3D: React.FC<HumanoidAgent3DProps> = ({ agentName, agentColor, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 400;
    canvas.height = 600;

    let animationFrame: number;
    let time = 0;

    // Electric vein paths
    const veins = [
      // Arms
      { start: { x: 150, y: 250 }, end: { x: 100, y: 350 }, active: true },
      { start: { x: 250, y: 250 }, end: { x: 300, y: 350 }, active: true },
      // Face
      { start: { x: 180, y: 100 }, end: { x: 170, y: 130 }, active: true },
      { start: { x: 220, y: 100 }, end: { x: 230, y: 130 }, active: true },
      // Hands
      { start: { x: 100, y: 350 }, end: { x: 80, y: 400 }, active: true },
      { start: { x: 300, y: 350 }, end: { x: 320, y: 400 }, active: true },
      // Torso
      { start: { x: 200, y: 200 }, end: { x: 190, y: 280 }, active: true },
      { start: { x: 200, y: 200 }, end: { x: 210, y: 280 }, active: true },
    ];

    const drawHumanoid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      time += 0.02;

      // Glow effect
      const glowIntensity = 0.5 + Math.sin(time) * 0.3;
      
      // Head
      ctx.save();
      ctx.shadowBlur = 30 * glowIntensity;
      ctx.shadowColor = agentColor;
      ctx.fillStyle = `${agentColor}40`;
      ctx.beginPath();
      ctx.arc(200, 100, 40, 0, Math.PI * 2);
      ctx.fill();
      
      // Inner head glow
      const headGradient = ctx.createRadialGradient(200, 100, 10, 200, 100, 40);
      headGradient.addColorStop(0, `${agentColor}FF`);
      headGradient.addColorStop(0.5, `${agentColor}80`);
      headGradient.addColorStop(1, `${agentColor}20`);
      ctx.fillStyle = headGradient;
      ctx.beginPath();
      ctx.arc(200, 100, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Eyes (glowing)
      ctx.save();
      ctx.shadowBlur = 20;
      ctx.shadowColor = agentColor;
      ctx.fillStyle = agentColor;
      ctx.beginPath();
      ctx.arc(185, 95, 5, 0, Math.PI * 2);
      ctx.arc(215, 95, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Torso
      ctx.save();
      ctx.shadowBlur = 25 * glowIntensity;
      ctx.shadowColor = agentColor;
      const torsoGradient = ctx.createLinearGradient(200, 150, 200, 300);
      torsoGradient.addColorStop(0, `${agentColor}60`);
      torsoGradient.addColorStop(0.5, `${agentColor}40`);
      torsoGradient.addColorStop(1, `${agentColor}30`);
      ctx.fillStyle = torsoGradient;
      ctx.fillRect(160, 150, 80, 150);
      ctx.restore();

      // Arms
      ctx.save();
      ctx.shadowBlur = 20 * glowIntensity;
      ctx.shadowColor = agentColor;
      ctx.strokeStyle = `${agentColor}50`;
      ctx.lineWidth = 25;
      ctx.lineCap = 'round';
      
      // Left arm
      ctx.beginPath();
      ctx.moveTo(160, 180);
      ctx.lineTo(100, 350);
      ctx.stroke();
      
      // Right arm
      ctx.beginPath();
      ctx.moveTo(240, 180);
      ctx.lineTo(300, 350);
      ctx.stroke();
      ctx.restore();

      // Hands
      ctx.save();
      ctx.shadowBlur = 25 * glowIntensity;
      ctx.shadowColor = agentColor;
      ctx.fillStyle = `${agentColor}60`;
      ctx.beginPath();
      ctx.arc(100, 370, 20, 0, Math.PI * 2);
      ctx.arc(300, 370, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Legs
      ctx.save();
      ctx.shadowBlur = 20 * glowIntensity;
      ctx.shadowColor = agentColor;
      ctx.strokeStyle = `${agentColor}50`;
      ctx.lineWidth = 30;
      ctx.lineCap = 'round';
      
      // Left leg
      ctx.beginPath();
      ctx.moveTo(180, 300);
      ctx.lineTo(160, 500);
      ctx.stroke();
      
      // Right leg
      ctx.beginPath();
      ctx.moveTo(220, 300);
      ctx.lineTo(240, 500);
      ctx.stroke();
      ctx.restore();

      // Electric veins
      veins.forEach((vein, index) => {
        const pulseOffset = Math.sin(time * 2 + index * 0.5) * 0.5 + 0.5;
        
        ctx.save();
        ctx.shadowBlur = 15;
        ctx.shadowColor = agentColor;
        ctx.strokeStyle = agentColor;
        ctx.lineWidth = 2 + pulseOffset * 2;
        ctx.globalAlpha = 0.6 + pulseOffset * 0.4;
        
        ctx.beginPath();
        ctx.moveTo(vein.start.x, vein.start.y);
        
        // Create lightning effect
        const segments = 5;
        const dx = (vein.end.x - vein.start.x) / segments;
        const dy = (vein.end.y - vein.start.y) / segments;
        
        for (let i = 1; i <= segments; i++) {
          const x = vein.start.x + dx * i + (Math.random() - 0.5) * 10;
          const y = vein.start.y + dy * i + (Math.random() - 0.5) * 10;
          ctx.lineTo(x, y);
        }
        
        ctx.stroke();
        ctx.restore();

        // Electric particles along veins
        if (Math.random() > 0.7) {
          const t = Math.random();
          const px = vein.start.x + (vein.end.x - vein.start.x) * t;
          const py = vein.start.y + (vein.end.y - vein.start.y) * t;
          
          ctx.save();
          ctx.shadowBlur = 10;
          ctx.shadowColor = agentColor;
          ctx.fillStyle = agentColor;
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      // Core energy center (chest)
      ctx.save();
      ctx.shadowBlur = 40 * glowIntensity;
      ctx.shadowColor = agentColor;
      const coreGradient = ctx.createRadialGradient(200, 220, 0, 200, 220, 30);
      coreGradient.addColorStop(0, `${agentColor}FF`);
      coreGradient.addColorStop(0.5, `${agentColor}80`);
      coreGradient.addColorStop(1, `${agentColor}00`);
      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.arc(200, 220, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      animationFrame = requestAnimationFrame(drawHumanoid);
    };

    drawHumanoid();

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [agentColor]);

  return (
    <div className={`relative ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ filter: 'drop-shadow(0 0 30px rgba(0,0,0,0.5))' }}
        />
        
        {/* Agent name label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 px-6 py-3 rounded-xl backdrop-blur-xl"
          style={{
            background: `linear-gradient(135deg, ${agentColor}20, ${agentColor}10)`,
            border: `2px solid ${agentColor}`,
            boxShadow: `0 0 20px ${agentColor}40`
          }}
        >
          <p className="text-white font-bold text-lg tracking-wider" style={{ textShadow: `0 0 10px ${agentColor}` }}>
            {agentName}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HumanoidAgent3D;
