import React, { useRef, useState, useEffect } from 'react';

export default function LeatherSignatureBoard() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [signatures, setSignatures] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [selectedFont, setSelectedFont] = useState('Brush Script MT');
  const [clickPosition, setClickPosition] = useState(null);
  const [canvasSize, setCanvasSize] = useState({ width: 3000, height: 2500 });

  const fonts = [
    { name: 'Brush Script MT', display: 'Brush Script' },
    { name: 'Lucida Handwriting', display: 'Lucida Hand' },
    { name: 'Segoe Script', display: 'Segoe Script' },
    { name: 'Monotype Corsiva', display: 'Corsiva' },
    { name: 'Edwardian Script ITC', display: 'Edwardian' }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw pin dots pattern
    drawPinDots(ctx);
    
    // Draw all signatures with embossed effect
    signatures.forEach(sig => {
      drawEmbossedSignature(ctx, sig);
    });
  }, [signatures, canvasSize]);

  const drawPinDots = (ctx) => {
    const spacing = 80;
    const pinRadius = 2.5;
    
    for (let x = spacing; x < canvasSize.width; x += spacing) {
      for (let y = spacing; y < canvasSize.height; y += spacing) {
        // Pin head (metallic look)
        ctx.beginPath();
        ctx.arc(x, y, pinRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#8B7355';
        ctx.fill();
        
        // Pin highlight
        ctx.beginPath();
        ctx.arc(x - 0.8, y - 0.8, pinRadius * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(200, 180, 150, 0.6)';
        ctx.fill();
        
        // Pin shadow
        ctx.beginPath();
        ctx.arc(x + 1, y + 1, pinRadius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.fill();
      }
    }
  };

  const drawEmbossedSignature = (ctx, sig) => {
    const text = `${sig.name} was here`;
    
    ctx.font = `${sig.fontSize}px ${sig.font}, cursive`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Shadow (bottom right - gives depth)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.fillText(text, sig.x + 2.5, sig.y + 2.5);
    
    // Highlight (top left - gives raised effect)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fillText(text, sig.x - 1.5, sig.y - 1.5);
    
    // Main text (embossed look)
    ctx.fillStyle = '#8B7355';
    ctx.fillText(text, sig.x, sig.y);
    
    // Inner shadow for more depth
    ctx.fillStyle = 'rgba(100, 80, 60, 0.7)';
    ctx.fillText(text, sig.x + 0.5, sig.y + 0.5);
  };

  const expandCanvasIfNeeded = (x, y) => {
    const margin = 500; // Expand when within 500px of edge
    let needsExpansion = false;
    let newWidth = canvasSize.width;
    let newHeight = canvasSize.height;

    if (x > canvasSize.width - margin) {
      newWidth = canvasSize.width + 1500;
      needsExpansion = true;
    }
    if (y > canvasSize.height - margin) {
      newHeight = canvasSize.height + 1500;
      needsExpansion = true;
    }

    if (needsExpansion) {
      setCanvasSize({ width: newWidth, height: newHeight });
    }
  };

  const handleCanvasClick = (e) => {
    if (!showModal) {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      const rect = canvas.getBoundingClientRect();
      
      // Calculate position including scroll offset
      const x = (e.clientX - rect.left + container.scrollLeft) * (canvas.width / rect.width);
      const y = (e.clientY - rect.top + container.scrollTop) * (canvas.height / rect.height);
      
      // Expand canvas if near edge
      expandCanvasIfNeeded(x, y);
      
      setClickPosition({ x, y });
      setShowModal(true);
    }
  };

  const addSignature = () => {
    if (name.trim() && clickPosition) {
      setSignatures([...signatures, {
        name: name.trim(),
        x: clickPosition.x,
        y: clickPosition.y,
        font: selectedFont,
        fontSize: 36,
        id: Date.now()
      }]);
      setName('');
      setShowModal(false);
      setClickPosition(null);
    }
  };

  const clearBoard = () => {
    setSignatures([]);
    setCanvasSize({ width: 3000, height: 2500 });
  };

  return (
    <div className="fixed inset-0 flex flex-col"
         style={{
           background: 'linear-gradient(135deg, #D4A574 0%, #C9965C 50%, #B8865A 100%)'
         }}>
      
      {/* Fixed Header with Leather Texture */}
      <div className="relative shadow-xl z-10 overflow-hidden"
           style={{
             background: `
               linear-gradient(135deg, 
                 rgba(180, 150, 110, 1) 0%, 
                 rgba(160, 130, 90, 1) 25%,
                 rgba(140, 110, 70, 1) 50%,
                 rgba(160, 130, 90, 1) 75%,
                 rgba(180, 150, 110, 1) 100%
               )
             `,
             boxShadow: 'inset 0 0 30px rgba(0,0,0,0.2), 0 4px 20px rgba(0,0,0,0.3)'
           }}>
        
        {/* Pin dots for header */}
        <div className="absolute inset-0 pointer-events-none"
             style={{
               backgroundImage: `
                 radial-gradient(circle, #8B7355 2.5px, transparent 2.5px),
                 radial-gradient(circle, rgba(200, 180, 150, 0.6) 1.2px, transparent 1.2px),
                 radial-gradient(circle, rgba(0, 0, 0, 0.15) 2.5px, transparent 2.5px)
               `,
               backgroundSize: '80px 80px, 80px 80px, 80px 80px',
               backgroundPosition: '0 0, -0.8px -0.8px, 1px 1px'
             }}>
        </div>

        {/* Leather texture overlay for header */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 20% 30%, rgba(255,255,255,0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 70%, rgba(0,0,0,0.1) 0%, transparent 50%),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 2px,
                rgba(139, 115, 85, 0.05) 2px,
                rgba(139, 115, 85, 0.05) 4px
              )
            `,
            mixBlendMode: 'overlay'
          }}
        />
        
        <div className="relative p-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-amber-100" 
                style={{ 
                  fontFamily: 'Georgia, serif', 
                  textShadow: '3px 3px 6px rgba(0,0,0,0.4), -1px -1px 2px rgba(255,255,255,0.2)'
                }}>
              📜 Leather Signature Board
            </h1>
            <p className="text-amber-200 text-sm md:text-lg mb-2 font-medium"
               style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.3)' }}>
              Scroll and click anywhere to leave your mark • Board expands infinitely
            </p>
          </div>

          <div className="flex gap-4 justify-center items-center flex-wrap">
            <button
              onClick={clearBoard}
              className="px-6 py-2 bg-amber-900 text-amber-100 rounded-lg hover:bg-amber-950 transition-colors font-medium shadow-lg border-2 border-amber-700"
              style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}
            >
              Clear Board
            </button>
            <div className="text-amber-100 font-medium flex items-center gap-2 px-4 py-2 bg-amber-900 bg-opacity-50 rounded-lg shadow-md"
                 style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
              <span className="inline-block w-3 h-3 bg-amber-300 rounded-full shadow-inner"></span>
              {signatures.length} signature{signatures.length !== 1 ? 's' : ''}
            </div>
            <div className="text-amber-200 text-sm font-medium px-3 py-1 bg-amber-900 bg-opacity-40 rounded-lg"
                 style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
              Canvas: {canvasSize.width} × {canvasSize.height}px
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable Leather Board - No Borders */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-auto p-4 md:p-8"
        style={{
          cursor: 'crosshair'
        }}>
        <div className="inline-block">
          <div className="overflow-hidden shadow-2xl inline-block"
               style={{
                 background: `
                   linear-gradient(135deg, 
                     rgba(210, 180, 140, 0.95) 0%, 
                     rgba(180, 150, 110, 0.95) 25%,
                     rgba(160, 130, 90, 0.95) 50%,
                     rgba(180, 150, 110, 0.95) 75%,
                     rgba(210, 180, 140, 0.95) 100%
                   ),
                   repeating-linear-gradient(
                     90deg,
                     transparent,
                     transparent 2px,
                     rgba(139, 115, 85, 0.03) 2px,
                     rgba(139, 115, 85, 0.03) 4px
                   ),
                   repeating-linear-gradient(
                     0deg,
                     transparent,
                     transparent 2px,
                     rgba(139, 115, 85, 0.03) 2px,
                     rgba(139, 115, 85, 0.03) 4px
                   )
                 `,
                 boxShadow: 'inset 0 0 50px rgba(0,0,0,0.2), inset 0 0 100px rgba(139, 115, 85, 0.1), 0 10px 40px rgba(0,0,0,0.3)'
               }}>
            <div className="relative">
              <canvas
                ref={canvasRef}
                width={canvasSize.width}
                height={canvasSize.height}
                onClick={handleCanvasClick}
                className="cursor-crosshair"
                style={{ 
                  filter: 'contrast(1.05)',
                  display: 'block'
                }}
              />
              
              {/* Leather texture overlay */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `
                    radial-gradient(ellipse at 20% 30%, rgba(255,255,255,0.08) 0%, transparent 50%),
                    radial-gradient(ellipse at 80% 70%, rgba(0,0,0,0.08) 0%, transparent 50%),
                    radial-gradient(ellipse at 50% 50%, rgba(139, 115, 85, 0.03) 0%, transparent 70%),
                    repeating-radial-gradient(circle at 50% 50%, transparent 0px, rgba(139, 115, 85, 0.02) 1px, transparent 2px)
                  `,
                  mixBlendMode: 'overlay'
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modal for adding signature */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
             onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl transform scale-95 animate-scale-in"
               onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl md:text-3xl font-bold text-amber-900 mb-4 text-center">
              Sign the Board
            </h2>
            
            <div className="mb-4">
              <label className="block text-amber-800 font-medium mb-2">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-3 border-2 border-amber-300 rounded-lg focus:outline-none focus:border-amber-600 text-lg"
                autoFocus
                onKeyPress={(e) => e.key === 'Enter' && addSignature()}
              />
            </div>

            <div className="mb-6">
              <label className="block text-amber-800 font-medium mb-3">Choose Style</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto">
                {fonts.map(font => (
                  <button
                    key={font.name}
                    onClick={() => setSelectedFont(font.name)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedFont === font.name
                        ? 'border-amber-600 bg-amber-50 shadow-md scale-105'
                        : 'border-amber-300 hover:border-amber-400'
                    }`}
                  >
                    <div 
                      className="text-lg md:text-xl text-amber-900 truncate"
                      style={{ fontFamily: `${font.name}, cursive` }}
                    >
                      {name || 'John'} was here
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowModal(false);
                  setClickPosition(null);
                }}
                className="flex-1 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={addSignature}
                disabled={!name.trim()}
                className="flex-1 px-6 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                Sign Board
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes scale-in {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}