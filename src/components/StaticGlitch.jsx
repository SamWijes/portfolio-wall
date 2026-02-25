import React from 'react';

export default function StaticGlitch() {
  return (
    <div className="flex items-center justify-center ">
      <div className="relative inline-block">
        {/* Black rounded background container */}
        <div className="bg-black rounded-[3rem] px-[clamp(3rem,10vw,6rem)] py-[clamp(2rem,8vw,4rem)] relative overflow-hidden">
          {/* Main static text */}
          <div 
            className="text-[clamp(5rem,18vw,12rem)] font-black leading-none tracking-tight relative z-10"
            style={{ 
              fontFamily: "'Archivo Black', 'Arial Black', sans-serif",
              color: '#D4FF00',
              textTransform: 'lowercase',
              letterSpacing: '-0.02em'
            }}
          >
            static
          </div>
          
          {/* Glitch layer 1 - Red/Cyan offset */}
          <div 
            className="absolute top-0 left-0 w-full h-full flex items-center justify-center opacity-70"
            style={{
              mixBlendMode: 'screen'
            }}
          >
            <div 
              className="text-[clamp(5rem,18vw,12rem)] font-black leading-none tracking-tight"
              style={{ 
                fontFamily: "'Archivo Black', 'Arial Black', sans-serif",
                color: '#FF0080',
                textTransform: 'lowercase',
                letterSpacing: '-0.02em',
                transform: 'translateX(-4px)',
                clipPath: 'polygon(0 0, 100% 0, 100% 25%, 0 25%, 0 30%, 100% 30%, 100% 45%, 0 45%, 0 60%, 100% 60%, 100% 75%, 0 75%, 0 85%, 100% 85%, 100% 100%, 0 100%)'
              }}
            >
              static
            </div>
          </div>
          
          {/* Glitch layer 2 - Cyan offset */}
          <div 
            className="absolute top-0 left-0 w-full h-full flex items-center justify-center opacity-70"
            style={{
              mixBlendMode: 'screen'
            }}
          >
            <div 
              className="text-[clamp(5rem,18vw,12rem)] font-black leading-none tracking-tight"
              style={{ 
                fontFamily: "'Archivo Black', 'Arial Black', sans-serif",
                color: '#00FFFF',
                textTransform: 'lowercase',
                letterSpacing: '-0.02em',
                transform: 'translateX(4px)',
                clipPath: 'polygon(0 10%, 100% 10%, 100% 20%, 0 20%, 0 35%, 100% 35%, 100% 50%, 0 50%, 0 65%, 100% 65%, 100% 80%, 0 80%, 0 90%, 100% 90%, 100% 95%, 0 95%)'
              }}
            >
              static
            </div>
          </div>
          
          {/* Scan lines overlay */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.1) 2px, rgba(255, 255, 255, 0.1) 4px)',
            }}
          />
        </div>
        
        {/* Background dots */}
        <div 
          className="absolute inset-0 -z-10 w-[120%] h-[120%] -left-[10%] -top-[10%] opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, #CBD5E1 2px, transparent 2px)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>
      
      {/* Font loading */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap" rel="stylesheet" />
    </div>
  );
}