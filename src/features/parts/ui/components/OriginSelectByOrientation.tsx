import TopRightIcon from "../../../../shared/icons/(1,0).svg?react";
import BottomLeftIcon from "../../../../shared/icons/(0,1).svg?react";
import BottomRightIcon from "../../../../shared/icons/(1,1).svg?react";


type OriginSelectByOrientationProps = {
    value: string;
    orientation: string;
    onChange: (newValue:string) => void;
}

function OriginSelectByOrientation({ value, orientation, onChange }:OriginSelectByOrientationProps) {
  return (
        <div className="flex items-center justify-between">
            <span className="text-primary-darker text-xs">Origem</span>
                {orientation == "vertical" ?
                <div className="flex items-center gap-1">
                    <button className={`border rounded-sm p-1 ${value == "(0,1)" ? "bg-primary text-white border-primary" : "border-primary text-primary cursor-pointer"}`} onClick={() => { onChange("(0,1)") }}>
                        <BottomLeftIcon className="w-4 h-4" />
                    </button >
                    <button className={`border rounded-sm p-1 ${value == "(1,1)" ? "bg-primary text-white border-primary" : "border-primary text-primary cursor-pointer"}`} onClick={() => { onChange("(1,1)") }}>
                        <BottomRightIcon className="w-4 h-4" />
                    </button>
                </div>
                 : 
                <div className="flex items-center gap-1">

                    <button className={`border rounded-sm p-1 ${value == "(1,0)" ? "bg-primary text-white border-primary" : "border-primary text-primary cursor-pointer"}`} onClick={() => { onChange("(1,0)") }}>
                        <TopRightIcon className="w-4 h-4" />
                    </button>
        
                    <button className={`border rounded-sm p-1 ${value == "(1,1)" ? "bg-primary text-white border-primary" : "border-primary text-primary cursor-pointer"}`} onClick={() => { onChange("(1,1)") }}>
                        <BottomRightIcon className="w-4 h-4" />
                    </button>
                </div>
                }
        </div>
  )
}

export default OriginSelectByOrientation