

export default function PartyFont({name}) {

    return (
        <div className="mt-10 ">
            <div className="text-center">
                <div className=" relative z-1 ">
                    <svg height="70"  className=" inline text-l overflow-visible ">
                        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="party-style-underlay" style={{fontSize:"60px"}}>
                            {name}
                        </text>
                        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="party-style-overlay"  style={{fontSize:"60px"}}>
                            {name}
                        </text>
                    </svg>
                </div>

                <div className=" ">
                    <svg height="70" className="inline-block  w-fit overflow-visible">
                        <text x="50%" y="10%" textAnchor="middle" dominantBaseline="middle" className="party-style-underlay " style={{stroke:'#e20202'}}  >
                            WAS HERE !!
                        </text>
                        <text x="50%" y="10%" textAnchor="middle" dominantBaseline="middle" className="party-style-overlay "  style={{fill:'#ff6b01'}}>
                            WAS HERE !!
                        </text>
                    </svg>
                </div>
            </div>

        </div>
    )
}