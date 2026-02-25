import React from 'react';

export default function PixelDreams() {
  return (
    <div className="flex items-center justify-center  bg-gray-50">
      <div className="relative inline-block text-center">
        {/* PIXEL text */}
        <div 
          className="text-[clamp(4rem,15vw,10rem)] font-black leading-[0.9] tracking-[0.1em] relative"
          style={{ 
            fontFamily: "'Press Start 2P', monospace",
            color: '#A855F7',
            textShadow: `
              3px 0 0 #E879F9,
              6px 0 0 #F0ABFC,
              0 3px 0 #E879F9,
              3px 3px 0 #E879F9,
              6px 3px 0 #F0ABFC,
              0 6px 0 #F0ABFC,
              3px 6px 0 #F0ABFC,
              6px 6px 0 #FDF4FF
            `,
            imageRendering: 'pixelated',
            WebkitFontSmoothing: 'none',
            filter: 'drop-shadow(2px 2px 0px #E879F9)'
          }}
        >
          PIXEL
        </div>
        
        {/* DREAMS text */}
        <div 
          className="text-[clamp(3rem,12vw,8rem)] font-black leading-[0.9] tracking-[0.15em] relative -mt-[clamp(0.5rem,2vw,1rem)]"
          style={{ 
            fontFamily: "'Press Start 2P', monospace",
            color: '#22D3EE',
            textShadow: `
              3px 0 0 #67E8F9,
              6px 0 0 #A5F3FC,
              0 3px 0 #67E8F9,
              3px 3px 0 #67E8F9,
              6px 3px 0 #A5F3FC,
              0 6px 0 #A5F3FC,
              3px 6px 0 #A5F3FC,
              6px 6px 0 #ECFEFF
            `,
            imageRendering: 'pixelated',
            WebkitFontSmoothing: 'none',
            filter: 'drop-shadow(2px 2px 0px #67E8F9)'
          }}
        >
          DREAMS
        </div>
        
        {/* Pixel dot grid background */}
        <div 
          className="absolute inset-0 -z-10 w-[120%] h-[120%] -left-[10%] -top-[10%] opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle, #D1D5DB 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            imageRendering: 'pixelated'
          }}
        />
      </div>
      
      {/* Font loading */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet" />
    </div>
  );
}