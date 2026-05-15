import { TbArrowAutofitRight } from "react-icons/tb"
import InputWithUnity from "./InputWithUnityV1"
import OriginSelect from "./OriginSelect";
import type { BaseComponent } from "../../model/baseParameters.types";

type FrontHoleBase = BaseComponent<"front_hole">;

interface FrontHoleTabProps<T extends FrontHoleBase> {
  component: T;
  callback: (newComponent: T) => void;
}

function FrontHoleTab<T extends FrontHoleBase>({ component, callback }: FrontHoleTabProps<T>) {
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
            <OriginSelect value={component.parameters.origin} onChange={(newValue) => {updateValue("origin", newValue)}} />
            <InputWithUnity label="Distancia Horizontal" value={component.parameters.distanceX} callBack={(newValue) => { updateValue("distanceX", newValue) } }/>
            <InputWithUnity label="Distancia Vertical" value={component.parameters.distanceY} callBack={(newValue) => { updateValue("distanceY", newValue) } }/>
            <InputWithUnity label="Diametro" value={component.parameters.diameter} callBack={(newValue) => { updateValue("diameter", newValue) } }/>
            <InputWithUnity label="Profundidade" value={component.parameters.depth} callBack={(newValue) => { updateValue("depth", newValue) } }/>
        </div>
    </div>
  )
}

export default FrontHoleTab