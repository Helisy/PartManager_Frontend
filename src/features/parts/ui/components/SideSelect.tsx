import Top from "../../../../shared/icons/top.svg?react";
import Bottom from "../../../../shared/icons/bottom.svg?react";
import Left from "../../../../shared/icons/left.svg?react";
import Right from "../../../../shared/icons/right.svg?react";

type SideSelectProps = {
    value: string;
    onChange: (newValue:string) => void;
}

function SideSelect({ value, onChange }:SideSelectProps) {
  return (
        <div className="flex items-center justify-between">
            <span className="text-primary-darker text-xs">Lado</span>
            <div className="flex items-center gap-1">
                <button className={`border rounded-sm p-1 ${value == "top" ? "bg-primary text-white border-primary" : "border-primary text-primary cursor-pointer"}`} onClick={() => { onChange("top") }}>
                    <Top className="w-4 h-4" />
                </button>
                <button className={`border rounded-sm p-1 ${value == "bottom" ? "bg-primary text-white border-primary" : "border-primary text-primary cursor-pointer"}`} onClick={() => { onChange("bottom") }}>
                    <Bottom className="w-4 h-4" />
                </button>
                <button className={`border rounded-sm p-1 ${value == "left" ? "bg-primary text-white border-primary" : "border-primary text-primary cursor-pointer"}`} onClick={() => { onChange("left") }}>
                    <Left className="w-4 h-4" />
                </button >
                <button className={`border rounded-sm p-1 ${value == "right" ? "bg-primary text-white border-primary" : "border-primary text-primary cursor-pointer"}`} onClick={() => { onChange("right") }}>
                    <Right className="w-4 h-4" />
                </button>
            </div>
        </div>
  )
}

export default SideSelect