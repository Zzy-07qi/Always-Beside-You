import { useState } from "react";
import '../../styles/Lvl.css'


function Lvl({ lvl, experience }) {

    return (
        <div className="lvl-all">
            <div className="lvl">{`等级${lvl}`}</div>
            <div className="experence">{`当前经验值:${experience}`}</div>
        </div>
    )
}
export default Lvl