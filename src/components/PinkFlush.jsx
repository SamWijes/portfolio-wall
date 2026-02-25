import React from 'react';

export default function PinkFlush({name}) {
 return (
    <div className="flex items-center justify-center ">
      <div className="relative inline-block">
        {/* Sammich text */}
        <div 
          className="font-MeilaArabic text-[clamp(3rem,12vw,8rem)] font-black leading-[0.85] tracking-tight text-white relative z-10"
          style={{ 
            
            textShadow: `
              0 0 40px rgba(236, 72, 153, 0.8),
              0 0 80px rgba(236, 72, 153, 0.6),
              0 0 120px rgba(236, 72, 153, 0.4),
              4px 4px 0px rgba(244, 114, 182, 0.9),
              8px 8px 0px rgba(244, 114, 182, 0.7),
              12px 12px 0px rgba(249, 168, 212, 0.5),
              16px 16px 0px rgba(252, 231, 243, 0.3),
              4px 4px 20px rgba(236, 72, 153, 0.5)
            `,
            WebkitTextStroke: '3px rgba(244, 114, 182, 0.9)',
            filter: 'drop-shadow(0 10px 25px rgba(236, 72, 153, 0.4))'
          }}
        >
          {name}
        </div>
        
        {/* I Was Here text */}
        <div 
          className="font-MeilaArabic text-[clamp(2rem,8vw,5.5rem)] font-black leading-[0.85] tracking-tight
           text-white relative -mt-[clamp(0.5rem,2vw,1rem)] "
          style={{ 
            
            textShadow: `
              0 0 40px rgba(236, 72, 153, 0.8),
              0 0 80px rgba(236, 72, 153, 0.6),
              0 0 120px rgba(236, 72, 153, 0.4),
              4px 4px 0px rgba(244, 114, 182, 0.9),
              8px 8px 0px rgba(244, 114, 182, 0.7),
              12px 12px 0px rgba(249, 168, 212, 0.5),
              16px 16px 0px rgba(252, 231, 243, 0.3),
              4px 4px 20px rgba(236, 72, 153, 0.5)
            `,
            WebkitTextStroke: '3px rgba(244, 114, 182, 0.6)',
            filter: 'drop-shadow(0 10px 25px rgba(236, 72, 153, 0.4))'
          }}
        >
          Was Here
        </div>
        
        {/* Background glow effect */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] rounded-full -z-10"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, rgba(236, 72, 153, 0.15) 40%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
      </div>
      
    </div>
  );
}