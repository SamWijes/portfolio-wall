import React from 'react';

export default function EnergyFont({name}) {
  return (
    <div className="flex items-center justify-center  bg-white">
      <div className="relative inline-block">
        {/* Great text */}
        <div 
          className="font-Lost text-[90px] md:text-[90px] sm:text-[65px] leading-[0.9] tracking-[4px]  text-black"
          style={{ 
           
            textShadow: '1px 1px 1px rgba(0, 0, 0, 0.1), 0px 0px 1px rgba(0, 0, 0, 0.05)'
          }}
        >
          {name}
        </div>
        
        {/* ENERGY text */}
        <div 
          className="font-Lost text-[120px] md:text-[120px] sm:text-[85px] font-bold leading-[1.1]
          uppercase  relative -mt-5 -ml-1.25 text-black"
          
          style={{ 
           
            textShadow: '2px 2px 0px rgba(0, 0, 0, 0.15), 1px 2px 2px rgba(0, 0, 0, 0.1)'
          }}
        >
          Was Here
        </div>
    
      </div>
    
    </div>
  );
}