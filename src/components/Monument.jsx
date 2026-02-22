

export default function Monument({ name }) {
  return (
    <div className="flex items-center justify-center w-full px-4">
      <div className="relative  inline-block max-w-full text-center">
        {/* Name */}
        <div
          className="
            font-monument font-bold min-w-fit
            text-[clamp(2.75rem,7vw,4.5rem)]
            lg:[-webkit-text-stroke-width:6px]
            md:[-webkit-text-stroke-width:4px]
            xl:[-webkit-text-stroke-width:7px]
            [-webkit-text-stroke-width:3px]
            leading-[0.95]
            wrap-break-word
            bg-linear-to-r from-[#8c52ff] from-5% to-[#5ce1e6] to-100%
            text-transparent bg-clip-text
          "
          style={{
              WebkitTextStrokeColor: "#2b0080",
              paintOrder: "stroke fill",
            }}
        >
          {name}
        </div>

        <div
          className="
            font-monument font-bold
            leading-4
            
            text-left
            text-[clamp(1.25rem,4.5vw,2.25rem)]
            -mt-[clamp(0.25rem,1vw,0.5rem)]
            tracking-tighter
           
            monument-shadowLowerTxt
            text-white
          "
          style={{
            // textShadow: `
            //   1px 0px 0 #0f172a,
            //   2px 0px 0 #0f172a,
            //   3px 0px 0 #0f172a,
            //   6px 0px 14px rgba(0,0,0,0.45)
            // `,
          }}
        >
          Was Here
        </div>
      </div>
    </div>
  );
}
