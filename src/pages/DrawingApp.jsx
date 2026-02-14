import React, { useEffect, useMemo, useRef, useState } from "react";

export default function DrawingApp() {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);

  const drawingRef = useRef(false);
  const lastPtRef = useRef({ x: 0, y: 0 });

  // For undo: store ImageData snapshots
  const historyRef = useRef([]);
  const historyLimit = 30;

  const [brushSize, setBrushSize] = useState(6);
  const [color, setColor] = useState("#111111");

  // Setup canvas + high-DPI scaling
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const parent = canvas.parentElement;
      const cssW = parent ? parent.clientWidth : 800;
      const cssH = 500;

      const dpr = window.devicePixelRatio || 1;
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      canvas.width = Math.floor(cssW * dpr);
      canvas.height = Math.floor(cssH * dpr);

      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctxRef.current = ctx;

      // Optional: white background
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.restore();

      // reset history on resize (simple + safe)
      historyRef.current = [];
      pushHistory();
    };

    const pushHistory = () => {
      const ctx = ctxRef.current;
      if (!ctx) return;
      const { width, height } = canvas;
      // ImageData uses device pixels; getImageData uses the backing store
      const snap = ctx.getImageData(0, 0, width, height);
      historyRef.current.push(snap);
      if (historyRef.current.length > historyLimit) historyRef.current.shift();
    };

    // expose for inner functions
    canvas.__pushHistory = pushHistory;

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const pushHistory = () => {
    const canvas = canvasRef.current;
    if (!canvas?.__pushHistory) return;
    canvas.__pushHistory();
  };

  const onPointerDown = (e) => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return;

    canvas.setPointerCapture?.(e.pointerId);

    drawingRef.current = true;
    const p = getPos(e);
    lastPtRef.current = p;

    // start a new stroke; save for undo BEFORE drawing
    pushHistory();

    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };

  const onPointerMove = (e) => {
    if (!drawingRef.current) return;
    const ctx = ctxRef.current;
    if (!ctx) return;

    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastPtRef.current = p;
  };

  const endStroke = (e) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const ctx = ctxRef.current;
    if (!ctx) return;
    ctx.closePath();
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return;

    // Save for undo before clearing
    pushHistory();

    // Clear in CSS pixels; canvas is already scaled by ctx.scale(dpr,dpr)
    const rect = canvas.getBoundingClientRect();
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0); // reset transform to clear backing store
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    // Re-fill white background in CSS pixel coords
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.restore();
  };

  const undo = () => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return;

    const history = historyRef.current;
    if (history.length <= 1) return;

    // current state is last; pop it, restore previous
    history.pop();
    const prev = history[history.length - 1];
    if (!prev) return;

    ctx.putImageData(prev, 0, 0);
  };

  const downloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.download = "drawing.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  return (
    <div style={{ maxWidth: 900, margin: "24px auto", padding: 16 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 12 }}>
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          Color
          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
        </label>

        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          Brush
          <input
            type="range"
            min="1"
            max="40"
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
          />
          <span>{brushSize}px</span>
        </label>

        <button onClick={undo} style={{ padding: "8px 12px" }}>Undo</button>
        <button onClick={clear} style={{ padding: "8px 12px" }}>Clear</button>
        <button onClick={downloadPNG} style={{ padding: "8px 12px" }}>Download PNG</button>
      </div>

      <div style={{ border: "1px solid #ddd", borderRadius: 12, overflow: "hidden" }}>
        <canvas
          ref={canvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
          onPointerLeave={endStroke}
          style={{
            display: "block",
            width: "100%",
            height: 500,
            touchAction: "none", // important for touch drawing
            background: "#fff",
            cursor: "crosshair",
          }}
        />
      </div>

      <p style={{ marginTop: 10, color: "#555" }}>
        Tip: On mobile, use your finger/stylus. Pointer events + <code>touchAction: "none"</code> makes drawing smooth.
      </p>
    </div>
  );
}
