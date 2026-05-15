import { TbBorderSides, TbArrowAutofitRight } from "react-icons/tb";
import { LuPanelBottomDashed, LuSquareDot } from "react-icons/lu";
import type { ParameterType } from "../../../../entities/part.types";
import type { IconType } from "react-icons";

type ComponentTypeCheckProps = {
  values: ParameterType[];
  callback: (newValue: ParameterType) => void;
};


const BUTTONS: { type: ParameterType; label: string; Icon: IconType }[] = [
  { type: "side_hole", label: "Furo Lateral", Icon: TbArrowAutofitRight },
  { type: "front_hole", label: "Furo Frontal", Icon: LuSquareDot },
  { type: "crease", label: "Vinco", Icon: LuPanelBottomDashed },
  { type: "edge_banding", label: "Fita De Borda", Icon: TbBorderSides },
];

function ComponentTypeCheck({ values, callback }: ComponentTypeCheckProps) {
  return (
    <div className="flex gap-4 flex-wrap">
      {BUTTONS.map(({ type, label, Icon }) => {
        const isActive = values.includes(type);
        return (
          <button
            key={type}
            className={`border border-primary px-6 py-2 rounded-full cursor-pointer flex items-center gap-2 ${
              isActive ? "bg-primary text-white" : "hover:bg-primary-light bg-white"
            }`}
            onClick={() => callback(type)}
          >
            <Icon className={`${isActive ? "text-white" : "text-primary-darker"} text-xl`} />
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default ComponentTypeCheck;
