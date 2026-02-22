function Font01() {
  return (
    <div className="inline-flex flex-col items-center select-none">
      <span
        className="
          text-6xl sm:text-7xl md:text-8xl
          text-emerald-400
          tracking-tight
          font-extrabold
          relative
          [text-shadow:
            -6px_0_0_#A7F3D0,
             6px_0_0_#A7F3D0,
             0_-6px_0_#A7F3D0,
             0_6px_0_#A7F3D0,
            -4px_-4px_0_#A7F3D0,
             4px_-4px_0_#A7F3D0,
            -4px_4px_0_#A7F3D0,
             4px_4px_0_#A7F3D0
          ]
        "
        style={{ fontFamily: "'Fjalla One', sans-serif" }}
      >
        Vibe
      </span>

      <span
        className="
          -mt-2
          text-3xl sm:text-4xl md:text-5xl
          text-slate-800
          tracking-tight
        "
        style={{ fontFamily: "'Shrikhand', cursive" }}
      >
        check
      </span>
    </div>
  );
}

export default Font01;
