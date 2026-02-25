import React from 'react';

export default function Sticker() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="relative inline-block">
        {/* Sticker text - retro bubble letters */}
        <div 
          className="text-[clamp(5rem,18vw,12rem)] font-black leading-none tracking-tight relative z-10"
          style={{ 
            fontFamily: "'Baloo 2', 'Cooper Black', cursive",
            color: '#FFC2E5',
            textTransform: 'lowercase',
            letterSpacing: '-0.03em',
            WebkitTextStroke: '10px #D97706',
            paintOrder: 'stroke fill',
            textShadow: `
              0 0 0 #D97706,
              12px 12px 0px rgba(217, 119, 6, 0.3),
              6px 6px 20px rgba(217, 119, 6, 0.2)
            `,
            filter: 'drop-shadow(8px 8px 0px #D97706)'
          }}
        >
          Sticker
        </div>
        
        {/* Inner glow/highlight effect */}
        <div 
          className="absolute top-[8%] left-[3%] right-[3%] bottom-[8%] pointer-events-none z-20"
          style={{
            background: 'radial-gradient(ellipse at 30% 30%, rgba(255, 255, 255, 0.4) 0%, transparent 50%)',
            mixBlendMode: 'overlay',
            borderRadius: '50%'
          }}
        />
        
        {/* Decorative dot grid background */}
        <div 
          className="absolute inset-0 -z-10 w-[140%] h-[140%] -left-[20%] -top-[20%] opacity-15"
          style={{
            backgroundImage: 'radial-gradient(circle, #D1D5DB 2px, transparent 2px)',
            backgroundSize: '50px 50px'
          }}
        />
      </div>
      
      {/* Font loading */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&display=swap" rel="stylesheet" />
    </div>
  );
}