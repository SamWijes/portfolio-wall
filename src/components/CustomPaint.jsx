import React from 'react';

export default function CustomPaint() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="relative inline-block text-center">
        {/* CUSTOM text - stencil italic */}
        <div 
          className="text-[clamp(2.5rem,8vw,5rem)] font-black leading-none tracking-wider relative z-10 mb-[-0.5rem]"
          style={{ 
            fontFamily: "'Bebas Neue', 'Impact', sans-serif",
            color: '#1F2937',
            fontStyle: 'italic',
            letterSpacing: '0.15em',
            textShadow: `
              2px 2px 0px rgba(0, 0, 0, 0.1)
            `
          }}
        >
          CUSTOM
        </div>
        
        {/* PAINT text - aggressive brush stroke */}
        <div 
          className="text-[clamp(4rem,14vw,8rem)] font-black leading-[0.8] tracking-tight relative z-10 -rotate-[2deg]"
          style={{ 
            fontFamily: "'Permanent Marker', cursive",
            color: '#F97316',
            textShadow: `
              3px 3px 0px rgba(249, 115, 22, 0.4),
              6px 6px 0px rgba(249, 115, 22, 0.2),
              2px 2px 8px rgba(249, 115, 22, 0.3)
            `,
            filter: 'drop-shadow(3px 4px 0px rgba(249, 115, 22, 0.3))',
            textTransform: 'uppercase'
          }}
        >
          PAINT
        </div>
        
        {/* Decorative dot grid background */}
        <div 
          className="absolute inset-0 -z-10 w-[150%] h-[150%] -left-[25%] -top-[25%] opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, #D1D5DB 1.5px, transparent 1.5px)',
            backgroundSize: '30px 30px'
          }}
        />
      </div>
      
      {/* Font loading */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Permanent+Marker&display=swap" rel="stylesheet" />
    </div>
  );
}