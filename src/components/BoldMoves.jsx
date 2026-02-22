import React from 'react';
import "./BoldMoves.css"

export default function BoldMoves({name}) {
  return (
    <div className="flex items-center justify-center min-w-fit">
      <div className="relative inline-block">
        {/* BOLD text */}
        <div className="bold-text">
          {name}
        </div>
        
        {/* moves text */}
        <div className="moves-text">
          Was Here
        </div>
      </div>
    </div>
  );
}