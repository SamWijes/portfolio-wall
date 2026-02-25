import React from 'react';

export default function FireAway() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative inline-block text-center">
        {/* FIRE text - aggressive orange brush stroke */}
        <div 
          className="text-[clamp(5rem,18vw,11rem)] font-black leading-[0.75] tracking-tight relative z-10 -rotate-[8deg] mb-[-1.5rem]"
          style={{ 
            fontFamily: "'Brush Script MT', 'Permanent Marker', cursive",
            color: '#F97316',
            fontStyle: 'italic',
            textShadow: `
              4px 4px 0px rgba(249, 115, 22, 0.3),
              8px 8px 0px rgba(249, 115, 22, 0.15),
              3px 3px 12px rgba(249, 115, 22, 0.4)
            `,
            filter: 'drop-shadow(4px 5px 0px rgba(249, 115, 22, 0.25))',
            textTransform: 'uppercase',
            letterSpacing: '-0.05em'
          }}
        >
          FIRE
        </div>
        
        {/* away text - elegant flowing script */}
        <div 
          className="text-[clamp(3.5rem,12vw,7rem)] font-bold leading-none tracking-normal relative z-10 ml-[clamp(2rem,8vw,5rem)] -rotate-[5deg]"
          style={{ 
            fontFamily: "'Brush Script MT', 'Satisfy', cursive",
            color: '#1F2937',
            fontStyle: 'italic',
            textShadow: `
              2px 2px 0px rgba(31, 41, 55, 0.15),
              1px 1px 4px rgba(31, 41, 55, 0.2)
            `,
            filter: 'drop-shadow(2px 2px 0px rgba(31, 41, 55, 0.1))'
          }}
        >
          away
        </div>
        
        {/* Decorative dot grid background */}
        <div 
          className="absolute inset-0 -z-10 w-[150%] h-[150%] -left-[25%] -top-[25%] opacity-15"
          style={{
            backgroundImage: 'radial-gradient(circle, #D1D5DB 2px, transparent 2px)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>
      
      {/* Font loading */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Permanent+Marker&family=Satisfy&display=swap" rel="stylesheet" />
    </div>
  );
}