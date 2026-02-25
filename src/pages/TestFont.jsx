import BoldMoves from "../components/BoldMoves";
import BoldWithin from "../components/BoldWithin";
import EnergyFont from "../components/EnergyFont";
import FireAway from "../components/FireAway";
import Font01 from "../components/font01";
import Monument from "../components/Monument";
import PartyFont from "../components/PartyFont";
import PinkFlush from "../components/PinkFlush";
import PixelDreams from "../components/PixelDreams";
import SchoolRules from "../components/SchoolRules";
import StaticGlitch from "../components/StaticGlitch";
import StreamingNow from "../components/StreamingNow";
import VibeFont from "../components/VibeFont";

export default function TestFont() {

    return (
        <>  
            <Font01 />
            <VibeFont name={"Samith"}/>
            <BoldMoves name={"assa"}/>
            <Monument name={"SAMITH"}/>

            <PartyFont name={"SAMITH"}/>
            <EnergyFont name={"SAMITH"} />
            <PinkFlush name={"SAMITH"} />
            <BoldWithin/>
            <PixelDreams/>
            <FireAway/>
            <SchoolRules/>
            <StreamingNow/>
            <StaticGlitch/>

        </>
    )

}