import React, { useRef, useState, useEffect } from 'react';

export default function SignatureBoard() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signatures, setSignatures] = useState([]);
  const [currentColor, setCurrentColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(2);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Redraw all signatures
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    signatures.forEach(sig => {
      ctx.strokeStyle = sig.color;
      ctx.lineWidth = sig.brushSize;
      ctx.beginPath();
      sig.points.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.stroke();
    });
  }, [signatures]);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setIsDrawing(true);
    setSignatures([...signatures, {
      points: [{ x, y }],
      color: currentColor,
      brushSize: brushSize
    }]);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const updatedSignatures = [...signatures];
    const currentSig = updatedSignatures[updatedSignatures.length - 1];
    currentSig.points.push({ x, y });
    setSignatures(updatedSignatures);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearBoard = () => {
    setSignatures([]);
  };

  const colors = ['#000000', '#FF0000', '#0000FF', '#00FF00', '#FF00FF', '#FFA500'];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-8">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-4xl w-full">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          ✍️ Signature Board
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Leave your mark! Draw your signature below
        </p>
        
        <div className="flex gap-4 mb-4 items-center justify-center flex-wrap">
          <div className="flex gap-2 items-center">
            <span className="text-sm font-medium text-gray-700">Color:</span>
            {colors.map(color => (
              <button
                key={color}
                onClick={() => setCurrentColor(color)}
                className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                  currentColor === color ? 'border-gray-800 scale-110' : 'border-gray-300'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          
          <div className="flex gap-2 items-center">
            <span className="text-sm font-medium text-gray-700">Size:</span>
            <input
              type="range"
              min="1"
              max="10"
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="w-24"
            />
            <span className="text-sm text-gray-600">{brushSize}px</span>
          </div>
          
          <button
            onClick={clearBoard}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
          >
            Clear All
          </button>
        </div>
        
        <div className="border-4 border-gray-300 rounded-lg overflow-hidden bg-white shadow-inner">
          <canvas
            ref={canvasRef}
            width={800}
            height={500}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            className="cursor-crosshair w-full"
            style={{ touchAction: 'none' }}
          />
        </div>
        
        <div className="mt-4 text-center text-sm text-gray-500">
          {signatures.length} signature{signatures.length !== 1 ? 's' : ''} on the board
        </div>
      </div>
    </div>
  );
}