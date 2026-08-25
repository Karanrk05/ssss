import React, { useEffect, useState, useMemo } from 'react';

export const BackgroundEffects: React.FC = () => {
  // Mouse position tracking for subtle interactive lighting on desktop
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const handleMouseMove = (e: MouseEvent) => {
      // Throttle via requestAnimationFrame
      window.requestAnimationFrame(() => {
        setMousePos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Pre-generate static glittering stars/embers with randomized positions, durations, and delays
  const glitterParticles = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => {
      const top = (i * 3.6 + (i % 5) * 2) % 100;
      const left = (i * 7.1 + (i % 7) * 4.3) % 98 + 1;
      const size = i % 3 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5;
      const duration = 4 + (i % 5) * 1.5;
      const delay = (i % 7) * 0.8;
      const opacity = 0.35 + (i % 4) * 0.15;
      const isGold = i % 3 !== 0;

      return {
        id: i,
        top: `${top}%`,
        left: `${left}%`,
        size,
        duration: `${duration}s`,
        delay: `${delay}s`,
        opacity,
        color: isGold ? '#d4af37' : '#fceda2',
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* 1. Base Rich Espresso & Dark Roasted Canvas */}
      <div className="absolute inset-0 bg-[#0c0906]" />

      {/* 2. Cozy Warm Cafe Pendant Spotlight Glows (Simulates overhead Edison warm lights) */}
      <div 
        className="absolute -top-32 left-1/4 -translate-x-1/2 w-[650px] h-[650px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.14)_0%,rgba(197,125,52,0.06)_45%,transparent_70%)] blur-2xl animate-pulse-subtle"
      />
      <div 
        className="absolute -top-40 right-1/4 translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(229,193,88,0.12)_0%,rgba(138,90,32,0.05)_50%,transparent_75%)] blur-2xl animate-pulse-subtle"
        style={{ animationDelay: '2s' }}
      />

      {/* 3. Mid-Page Atmospheric Bokeh Orbs (Follows scroll depths) */}
      <div 
        className="absolute top-[28%] -left-32 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.09)_0%,rgba(168,103,34,0.04)_50%,transparent_70%)] blur-3xl animate-float-slow"
      />
      <div 
        className="absolute top-[52%] -right-36 w-[650px] h-[650px] rounded-full bg-[radial-gradient(circle,rgba(202,138,4,0.08)_0%,rgba(138,70,20,0.05)_50%,transparent_70%)] blur-3xl animate-float-slow"
        style={{ animationDelay: '3s' }}
      />
      <div 
        className="absolute top-[78%] left-1/3 -translate-x-1/2 w-[750px] h-[750px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.08)_0%,rgba(100,50,15,0.04)_50%,transparent_70%)] blur-3xl"
      />

      {/* 4. Luxury Micro-Grid & Golden Constellation Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#d4af3708_1px,transparent_1px),linear-gradient(to_bottom,#d4af3708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(#d4af3715_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_50%,transparent_100%)] opacity-60" />

      {/* 5. Floating "Glitters" Sparkles & Golden Embers */}
      <div className="absolute inset-0 overflow-hidden">
        {glitterParticles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full pointer-events-none animate-twinkle"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}, 0 0 ${p.size * 6}px rgba(212, 175, 55, 0.4)`,
              animationDuration: p.duration,
              animationDelay: p.delay,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* 6. Desktop Interactive Warm Torch Glow (Follows cursor smoothly) */}
      {isClient && mousePos.x > 0 && (
        <div
          className="hidden md:block absolute rounded-full pointer-events-none transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `translate(${mousePos.x - 300}px, ${mousePos.y - 300}px)`,
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.07) 0%, rgba(212, 175, 55, 0.02) 40%, transparent 70%)',
            filter: 'blur(20px)',
          }}
        />
      )}

      {/* 7. Subtle Cinematic Edge Vignette */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(6,4,3,0.45)_80%,rgba(6,4,3,0.85)_100%)]" 
      />
    </div>
  );
};
