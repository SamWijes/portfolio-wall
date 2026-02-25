import React from 'react';

export default function StreamingNow() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative inline-block text-center">
        {/* Streaming text - elegant script */}
        <div 
          className="text-[clamp(3rem,10vw,6rem)] font-normal leading-none tracking-wide relative z-10 mb-[-1rem]"
          style={{ 
            fontFamily: "'Pacifico', cursive",
            color: '#047857',
            textShadow: `
              1px 1px 0px rgba(4, 120, 87, 0.2),
              0px 0px 1px rgba(4, 120, 87, 0.1)
            `
          }}
        >
          Streaming
        </div>
        
        {/* NOW text - bold bubbly with outline */}
        <div 
          className="text-[clamp(4rem,15vw,9rem)] font-black leading-[0.85] tracking-tight relative z-10"
          style={{ 
            fontFamily: "'Fredoka One', cursive",
            color: '#E9D5FF',
            WebkitTextStroke: '8px #047857',
            paintOrder: 'stroke fill',
            textShadow: `
              0 0 0 #047857,
              4px 4px 0px rgba(4, 120, 87, 0.3),
              2px 2px 10px rgba(4, 120, 87, 0.2)
            `,
            filter: 'drop-shadow(3px 3px 0px #047857)'
          }}
        >
          NOW
        </div>
        
        {/* Decorative star/sparkle dots background */}
        <div 
          className="absolute inset-0 -z-10 w-[140%] h-[140%] -left-[20%] -top-[20%] opacity-40"
          style={{
            backgroundImage: `
              radial-gradient(circle, #E9D5FF 2px, transparent 2px),
              radial-gradient(circle, #E9D5FF 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px, 40px 40px',
            backgroundPosition: '0 0, 20px 20px'
          }}
        />
      </div>
      
      {/* Font loading */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Pacifico&family=Fredoka+One&display=swap" rel="stylesheet" />
    </div>
  );
}