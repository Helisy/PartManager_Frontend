import { TbArrowAutofitRight } from "react-icons/tb"
import InputWithUnity from "./InputWithUnityV1"
import OriginSelectByOrientation from "./OriginSelectByOrientation";
import type { BaseComponent } from "../../model/baseParameters.types";

type CreaseBase = BaseComponent<"crease">;

interface CreaseTabProps<T extends CreaseBase> {
  component: T;
  callback: (newComponent: T) => void;
}

function CreaseTab<T extends CreaseBase>({ component, callback }: CreaseTabProps<T>) {
    function updateValue(field:string, value: number | string) {
        if(field === "orientation" && (value == "horizontal") || value == "vertical"){
            callback({
                ...component,
                parameters: {
                        ...component.parameters,
                        ["orientation"]: value,
                        ["origin"]: "(1,1)",
                    },
            });
            return;
        }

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
            <OriginSelectByOrientation value={component.parameters.origin} orientation={component.parameters.orientation} onChange={(newValue) => {updateValue("origin", newValue)}} />
            <div className="flex items-center justify-between">
                <span className="text-primary-darker text-xs">Orientação</span>
                <select className="bg-gray-100 w-26 text-xs p-1 pl-2 rounded-sm" value={component.parameters.orientation} onChange={e => {
                  console.log(e.target.value)
                  updateValue("orientation", e.target.value);
                  // updateValue("origin", "(1,1)")
                }}>
                    <option value="vertical">Vertical</option>
                    <option value="horizontal">Horizontal</option>
                </select>
            </div>
            <InputWithUnity label="Distancia" value={component.parameters.distance} callBack={(newValue) => { updateValue("distance", newValue) } }/>
            <InputWithUnity label="Diametro" value={component.parameters.diameter} callBack={(newValue) => { updateValue("diameter", newValue) } }/>
            <InputWithUnity label="Profundidade" value={component.parameters.depth} callBack={(newValue) => { updateValue("depth", newValue) } }/>
        </div>
    </div>
  )
}

export default CreaseTab