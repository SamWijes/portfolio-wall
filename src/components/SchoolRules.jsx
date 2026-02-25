import React from 'react';

export default function SchoolRules() {
  return (
    <div className="flex items-center justify-center ">
      <div className="relative inline-block text-center">
        {/* SCHOOL text - yellow bubbly 3D */}
        <div 
          className="text-[clamp(4rem,14vw,8rem)] font-black leading-[0.9] tracking-tight relative z-10 mb-[-0.5rem] -rotate-[3deg]"
          style={{ 
            fontFamily: "'Fredoka One', cursive",
            color: '#FDE047',
            textShadow: `
              3px 0 0 #FACC15,
              6px 0 0 #EAB308,
              0 3px 0 #FACC15,
              3px 3px 0 #FACC15,
              6px 3px 0 #EAB308,
              0 6px 0 #EAB308,
              3px 6px 0 #EAB308,
              6px 6px 0 #CA8A04,
              2px 2px 12px rgba(234, 179, 8, 0.3)
            `,
            WebkitTextStroke: '2px #CA8A04',
            filter: 'drop-shadow(4px 4px 0px #CA8A04)'
          }}
        >
          SCHOOL
        </div>
        
        {/* RULES! text - green bubbly 3D */}
        <div 
          className="text-[clamp(4rem,14vw,8rem)] font-black leading-[0.9] tracking-tight relative z-10 rotate-[2deg]"
          style={{ 
            fontFamily: "'Fredoka One', cursive",
            color: '#86EFAC',
            textShadow: `
              3px 0 0 #4ADE80,
              6px 0 0 #22C55E,
              0 3px 0 #4ADE80,
              3px 3px 0 #4ADE80,
              6px 3px 0 #22C55E,
              0 6px 0 #22C55E,
              3px 6px 0 #22C55E,
              6px 6px 0 #16A34A,
              2px 2px 12px rgba(34, 197, 94, 0.3)
            `,
            WebkitTextStroke: '2px #16A34A',
            filter: 'drop-shadow(4px 4px 0px #16A34A)'
          }}
        >
          RULES!
        </div>
        
        {/* Decorative confetti dots background */}
        <div 
          className="absolute inset-0 -z-10 w-[140%] h-[140%] -left-[20%] -top-[20%] opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 30%, #FDE047 3px, transparent 3px),
              radial-gradient(circle at 60% 70%, #86EFAC 2px, transparent 2px),
              radial-gradient(circle at 80% 20%, #FDE047 2px, transparent 2px),
              radial-gradient(circle at 30% 80%, #86EFAC 3px, transparent 3px),
              radial-gradient(circle at 70% 40%, #FDE047 2px, transparent 2px)
            `,
            backgroundSize: '150px 150px',
            backgroundPosition: '0 0, 20px 20px, 40px 10px, 10px 40px, 30px 30px'
          }}
        />
      </div>
      
      {/* Font loading */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Fredoka+One&display=swap" rel="stylesheet" />
    </div>
  );
}