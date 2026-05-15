import { useState } from "react";
import type { IconType } from "react-icons";
import { useLocation, useNavigate } from 'react-router-dom';

type Option = {
    label: string
    link: string
}

type Menu = {
    title: string
    icon: IconType,
    options: Option[]
}

type HoverMenuPros = {
    menu: Menu
}

function HoverMenu({ menu }:HoverMenuPros) {
    const navigate = useNavigate();

    const location = useLocation();
    const [main, sub] = location.pathname.slice(1).split("/");
    
    const [open, setOpen] = useState(false);

    function handleNavigation(link: string) {
        setOpen(false);
        navigate(link)
    }

    return (
        <div className="relative px-2 mb-2" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
            <div className={`flex p-2 justify-center rounded-lg ${open ? "bg-gray-50" : ""} ${menu.options[0].link.slice(1).split("/")[0] == main ? "text-primary bg-primary-light": "text-primary"}`}>
                <menu.icon className="text-2xl"/>
            </div>
            <div className={`absolute right-0 translate-x-full top-0 ${open ? "" : "hidden"}`}>
                <div className="bg-white shadow-md rounded-lg translate-x-2 w-48 p-2">
                    <h4 className="text-sm font-bold text-gray-500 mb-1">{menu.title}</h4>
                    <ul>
                        {menu.options.map((option, index) => {
                            const [curMain, curSub] = option.link.slice(1).split("/");
                            return (
                                <li key={index} className={`px-2 rounded-lg hover:bg-gray-50 select-none cursor-pointer ${ curMain == main && curSub == sub ? "text-primary font-bold": ""}`} 
                                onClick={() => {handleNavigation(option.link)}}>{option.label}</li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default HoverMenu