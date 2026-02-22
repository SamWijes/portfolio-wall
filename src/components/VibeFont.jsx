import React from 'react';
import './VibeFont.css';

export default function VibeFont({name}) {
  return (
    <div className="flex items-center justify-center min-w-fit">
      <div className="relative inline-block">
        {/* Vibe text */}
        <div className="vibe-text">
          {name}
        </div>
        
        {/* Check text */}
        <div className="check-text">
          Was Here
        </div>
      </div>
    </div>
  );
}