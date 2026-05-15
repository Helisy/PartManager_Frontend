import { FaPlus } from "react-icons/fa";

import { TbBorderSides } from "react-icons/tb";
import { LuPanelBottomDashed } from "react-icons/lu";
import { TbArrowAutofitRight } from "react-icons/tb";
import { LuSquareDot } from "react-icons/lu";
import { useState } from "react";
import type { ParameterType } from "../../../../entities/part.types";

type AddComponentProps = {
    callback: (value: ParameterType) => void;
}

function AddComponent({ callback }:AddComponentProps) {
    const [open, setOpen] = useState(false);
    return (
        <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
            <FaPlus className="text-primary cursor-pointer"/>
            <div className={`absolute bg-pink right-0 translate-x-full top-0 ${open ? "" : "hidden"}`}>
                <div className="bg-primary shadow-md rounded-lg translate-x-2 w-48 p-2 flex gap-1 flex-col">
                    <div className="flex items-center py-1 px-2 hover:bg-primary-darker rounded-md cursor-pointer" onClick={() => {callback("side_hole"); setOpen(false)}}>
                        <TbArrowAutofitRight className="text-white text-xl"/>
                        <span className="text-sm ml-1 text-white font-bold">Furo Lateral</span>
                    </div>
                    <div className="flex items-center py-1 px-2 hover:bg-primary-darker rounded-md cursor-pointer" onClick={() => {callback("front_hole"); setOpen(false)}}>
                        <LuSquareDot className="text-white  text-xl"/>
                        <span className="text-sm ml-1 text-white font-bold">Furo Frontal</span>
                    </div>
                    <div className="flex items-center py-1 px-2 hover:bg-primary-darker rounded-md cursor-pointer" onClick={() => {callback("crease"); setOpen(false)}}>
                        <LuPanelBottomDashed className="text-white  text-xl"/>
                        <span className="text-sm ml-1 text-white font-bold">Vinco</span>
                    </div>
                    <div className="flex items-center py-1 px-2 hover:bg-primary-darker rounded-md cursor-pointer" onClick={() => {callback("edge_banding"); setOpen(false)}}>
                        <TbBorderSides className="text-white  text-xl"/>
                        <span className="text-sm ml-1 text-white font-bold">Fita de Borda</span>
                    </div>  
                </div>
            </div>
        </div>
    )
}

export default AddComponent