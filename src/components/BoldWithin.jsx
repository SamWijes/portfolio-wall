import React from 'react';

export default function BoldWithin() {
  return (
    <div className="flex items-center justify-center  bg-gray-50">
      <div className="relative inline-block">
        {/* SAM text */}
        <div 
          className="text-[clamp(6rem,20vw,14rem)] font-black leading-[0.8] tracking-[-0.02em] text-[#0077BE] relative"
          style={{ 
            fontFamily: "'Impact', 'Arial Black', sans-serif",
            WebkitTextStroke: '12px #C8FF00',
            paintOrder: 'stroke fill',
            textShadow: `
              0 0 0 #C8FF00,
              6px 6px 0px rgba(0, 0, 0, 0.1)
            `,
            filter: 'drop-shadow(4px 4px 0px #C8FF00)'
          }}
        >
          SAM
        </div>
        
        {/* WAS HERE banner - overlaid on SAM */}
        <div 
          className="absolute top-[40%] left-[5%] right-[-5%] bg-[#C8FF00] px-4 py-2 rotate-[-8deg] z-20"
          style={{
            boxShadow: '4px 4px 0px rgba(0, 0, 0, 0.15)'
          }}
        >
          <div 
            className="text-[clamp(1.5rem,5vw,3rem)] font-black leading-none tracking-tight text-[#0077BE] text-center"
            style={{ 
              fontFamily: "'Impact', 'Arial Black', sans-serif",
              WebkitTextStroke: '2px #0077BE',
            }}
          >
            WAS HERE
          </div>
        </div>
      </div>
      
      {/* Font loading fallback - Impact is usually system available */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Passion+One:wght@900&display=swap" rel="stylesheet" />
    </div>
  );
}