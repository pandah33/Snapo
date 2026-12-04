import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  velocity: number;
  size: number;
  color: string;
  delay: number;
}

interface ParticleBurstProps {
  trigger: boolean;
  color: string;
  particleCount?: number;
}

const ParticleBurst = ({ trigger, color, particleCount = 12 }: ParticleBurstProps) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (trigger && !isAnimating) {
      setIsAnimating(true);
      
      // Generate particles
      const newParticles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: 50,
        y: 50,
        angle: (360 / particleCount) * i + Math.random() * 20 - 10,
        velocity: 40 + Math.random() * 30,
        size: 3 + Math.random() * 4,
        color: color,
        delay: Math.random() * 100,
      }));
      
      setParticles(newParticles);
      
      // Clean up after animation
      setTimeout(() => {
        setParticles([]);
        setIsAnimating(false);
      }, 1200);
    }
  }, [trigger, color, particleCount, isAnimating]);

  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible z-20">
      {particles.map((particle) => {
        const radians = (particle.angle * Math.PI) / 180;
        const endX = Math.cos(radians) * particle.velocity;
        const endY = Math.sin(radians) * particle.velocity;
        
        return (
          <div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: '50%',
              top: '50%',
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
              animation: `particle-burst 0.8s ease-out forwards`,
              animationDelay: `${particle.delay}ms`,
              '--end-x': `${endX}px`,
              '--end-y': `${endY}px`,
            } as React.CSSProperties}
          />
        );
      })}
      
      {/* Sparkle ring */}
      <div 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
        style={{
          borderColor: color,
          animation: 'sparkle-ring 0.6s ease-out forwards',
          boxShadow: `0 0 20px ${color}`,
        }}
      />
      
      <style>{`
        @keyframes particle-burst {
          0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(
              calc(-50% + var(--end-x)), 
              calc(-50% + var(--end-y))
            ) scale(0);
            opacity: 0;
          }
        }
        
        @keyframes sparkle-ring {
          0% {
            width: 0;
            height: 0;
            opacity: 1;
          }
          100% {
            width: 80px;
            height: 80px;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default ParticleBurst;
