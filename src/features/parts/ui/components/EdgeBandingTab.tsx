import { TbArrowAutofitRight } from "react-icons/tb"
import SideSelect from "./SideSelect";
import type { BaseComponent } from "../../model/baseParameters.types";

type EdgeBandingBase = BaseComponent<"edge_banding">;

interface EdgeBandingTabProps<T extends EdgeBandingBase> {
  component: T;
  callback: (newComponent: T) => void;
}

function EdgeBandingTab<T extends EdgeBandingBase>({ component, callback }: EdgeBandingTabProps<T>) {
    function updateValue(field:string, value: number | string) {
        callback({
            ...component,
            parameters: {
                    ...component.parameters,
                    [field]: value,
                },
        });
    }
  return (
    <div className="bg-white h-fit rounded-lg shadow-md">
        <div className="flex items-center px-4 py-2 border-b border-gray-100">
            <TbArrowAutofitRight className="text-xl text-primary-darker mr-1" />
            <h3 className="font-bold">Furo Lateral</h3>
        </div>
        <div className="flex flex-col p-4 gap-1">
            <SideSelect value={component.parameters.orientation} onChange={(newValue) => {updateValue("orientation", newValue)}} />
        </div>
    </div>
  )
}

export default EdgeBandingTab