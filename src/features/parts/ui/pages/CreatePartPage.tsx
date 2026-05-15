import InputWithUnity from "../components/InputWithUnityV1";
import { TbBorderSides } from "react-icons/tb";
import { LuPanelBottomDashed } from "react-icons/lu";
import { TbArrowAutofitRight } from "react-icons/tb";
import { LuSquareDot } from "react-icons/lu";
import { RiPuzzle2Line } from "react-icons/ri";
import AddComponent from "../components/AddComponent";
import { useState } from "react";
import type { CreatePart, CreateComponent } from "../../model/createPart.types";
import type { ParameterType } from "../../../../entities/part.types";
import type { IconType } from "react-icons";
import SideHoleTab from "../components/SideHoleTab";
import FrontHoleTab from "../components/FrontHoleTab";
import CreaseTab from "../components/CreaseTab";
import EdgeBandingTab from "../components/EdgeBandingTab";
import { MdDeleteForever } from "react-icons/md";
import { useNotification } from "../../../../shared/hooks/useNotification";
import { createPart } from "../../api/createPart.api";
import { AxiosError } from "axios";
import { formToDTO } from "../../model/createPart.mapper";
import { useNavigate } from 'react-router-dom';
import PartVisualizer from "../../../../modules/part-visualizer/ui/PartVisualizer";
import { PiMagnifyingGlassMinusBold } from "react-icons/pi";
import { PiMagnifyingGlassPlusBold } from "react-icons/pi";
import { useLoadingCover } from "../../../../shared/hooks/useLoadingCover";

type componentOptionUiInfo = {
    icon: IconType,
    label: string,
}

function findIndexByTempIdOrThrow<
  T extends { tempId: number | null | undefined }
>(tempId: number | null | undefined, array: T[]): number | null {
    if(tempId == null) return null;

    const index = array.findIndex((item) => item.tempId === tempId);

    if (index === -1) {
        return null
    }

    return index;
}

const componentOptions:Record<ParameterType, componentOptionUiInfo> = {
    side_hole: {
        icon: TbArrowAutofitRight,
        label: "Furo Lateral"
    },
    front_hole: {
        icon: LuSquareDot,
        label: "Furo Frontal"
    },
    crease: {
        icon: LuPanelBottomDashed,
        label: "Vinco"
    },
    edge_banding: {
        icon: TbBorderSides,
        label: "Fita de Borda"
    }
}

export function CreatePartPage() {
    const [partData, setPartData] = useState<CreatePart>(
        {
            width: 100,
            height: 100,    
            thickness: 15,
            components: []
        }
    );
    
    const [zoom, setZoom] = useState(3);

    const navigate = useNavigate();

    const { pushNotify } = useNotification();
    const { setLoadingCover } = useLoadingCover()

    const [isSelected, setIsSelected] = useState(false);
    const [componentSelected, setComponentSelected] = useState<number | null>();

    function updateDimesions(field:string, value:number) {

        if(field === "height" && value > partData.width){
            return setPartData(prev => ({...prev,["width"]: value,["height"]: partData.width}))
        }

        if(field === "width" && value < partData.height){
            return setPartData(prev => ({...prev,["width"]: partData.height,["height"]: value}))
        }

        setPartData(prev => ({...prev,[field]: value}));
    }

    function addComponent(type: ParameterType) {
        const newComponent = componentFactory[type]();

        setPartData(prev => ({
            ...prev,
            components: [...prev.components, newComponent],
        }));

        setIsSelected(true);
        setComponentSelected(newComponent.tempId);
    }

    function updateComponent(updatedComponent: CreateComponent) {
        setPartData(prev => ({
            ...prev,
            components: prev.components.map(component =>
            component.tempId === updatedComponent.tempId
                ? updatedComponent
                : component
            ),
        }));
    }

    function removeComponent(tempId:number) {
        setPartData(prev => ({...prev, components: prev.components.filter(component => component.tempId !== tempId)}));
    }

    function showTab() {
        if(!componentSelected) return;

        const component = partData.components.find(c => c.tempId === componentSelected);
        if(!component) return;

        if(component.type === "side_hole") return <SideHoleTab component={component} callback={ updateComponent } />
        if(component.type === "front_hole") return <FrontHoleTab component={component} callback={ updateComponent } />
        if(component.type === "crease") return <CreaseTab component={component} callback={ updateComponent } />
        if(component.type === "edge_banding") return <EdgeBandingTab component={component} callback={ updateComponent } />

        return <div>WIP</div>
    }

    const submit = async () => {
    try {
        setLoadingCover(true, "Salvando, por favor aguarde... ")

        await createPart(formToDTO(partData));

        setLoadingCover(false);
        pushNotify("Peça criada com sucesso", "success");

        navigate("/parts/search")
        } catch (error) {
            if(!error) return;

            if (error instanceof AxiosError) {
                pushNotify(error.response?.data.message, "error");
            } else {
                console.error('Unexpected error', error)
            }
            
            setLoadingCover(false);
        } 
    }

    const componentFactory: Record<ParameterType, () => CreateComponent> = {
    side_hole: () => ({
            tempId: Date.now() + Math.random(),
            type: "side_hole",
            parameters: {
            orientation: "vertical",
            origin: "(0,0)",
            distance: 0,
            depth: 0,
            diameter: 0,
        },
    }),

    front_hole: () => ({
            tempId: Date.now() + Math.random(),
            type: "front_hole",
            parameters: {
            origin: "(0,0)",
            distanceX: 0,
            distanceY: 0,
            diameter: 0,
            depth: partData.thickness,
        },
    }),

    crease: () => ({
            tempId: Date.now() + Math.random(),
            type: "crease",
            parameters: {
            orientation: "horizontal",
            origin: "(1,0)",
            distance: 0,
            diameter: 3,
            depth: 1,
        },
    }),

    edge_banding: () => ({
            tempId: Date.now() + Math.random(),
            type: "edge_banding",
            parameters: {
            orientation: "top",
        },
    }),
    };

    return (
        <div className="h-screen relative">
            <div className="h-full w-full absolute">
                <PartVisualizer partData={partData} zoom={zoom} selectedIndex={findIndexByTempIdOrThrow(componentSelected, partData.components)} />
            </div>
            <div className="flex flex-col h-full p-4 gap-4 w-full">
                <div className="bg-white p-4 rounded-lg flex justify-between items-center z-1 shadow-md">
                    <div className="flex items-center gap-2">
                        <RiPuzzle2Line className="text-primary-darker text-3xl"/>
                        <span className="font-bold text-lg">Criação de Nova Peça</span>
                    </div>
                <button className="bg-primary text-white px-6 py-1 rounded-full font-bold cursor-pointer hover:bg-primary-darker active:bg-primary-light" onClick={() => {submit()}}>Salvar</button>
                </div>
                <div className="flex flex-1 gap-4 min-h-0 justify-between z-1">
                    <div className="flex flex-col h-full w-70 gap-4">
                        <div className="bg-white h-fit rounded-lg shadow-md relative">
                            <h3 className="font-bold pl-4 py-2 border-b border-gray-100">Dimensões</h3>
                            <div className="flex flex-col p-4 gap-1 mb-2">
                                <InputWithUnity label="Largura" value={partData.width} callBack={(newValue) => { updateDimesions("width", newValue)} }/>
                                <InputWithUnity label="Altura" value={partData.height} callBack={(newValue) => { updateDimesions("height", newValue)} }/>
                                <InputWithUnity label="Espessura" value={partData.thickness} callBack={(newValue) => { updateDimesions("thickness", newValue)} }/>
                            </div>
                            <div className="bg-white absolute top-0 -right-2 translate-x-full shadow-md rounded-lg flex items-center overflow-hidden select-none" >
                                <div className="p-2 hover:bg-primary-light cursor-pointer text-primary-darker active:text-white active:bg-primary text-xl" onClick={() => {
                                    setZoom(prev => (prev + .25 > 10 ? 10 : prev + .25))
                                }}>
                                    <PiMagnifyingGlassMinusBold />
                                </div>
                                <div className="p-2 hover:bg-primary-light cursor-pointer text-primary-darker active:text-white active:bg-primary text-xl" onClick={() => {
                                    setZoom(prev => (prev - .25 < 1 ? 1 : prev - .25))
                                }}>
                                    <PiMagnifyingGlassPlusBold />
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col bg-white rounded-lg min-h-0 shadow-md">
                            <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100">
                                <h3 className="font-bold">Componentes ({partData.components.length})</h3>
                                <AddComponent callback={addComponent} />
                            </div>
                            <div className="flex flex-col p-4 gap-1 overflow-y-auto">
                                { partData.components.map(component => {
                                    const Icon = componentOptions[component.type].icon;
                                    const label = componentOptions[component.type].label;

                                    return (
                                    <div 
                                    key={component.tempId}
                                    className={`flex items-center justify-between py-1 px-2 rounded-md cursor-pointer ${component.tempId == componentSelected ? "bg-primary text-white hover:bg-primary font-bold" : "hover:bg-primary-light"}`}
                                    onClick={() => {
                                        if(isSelected && component.tempId == componentSelected){
                                            setIsSelected(false);
                                            setComponentSelected(null);
                                        }else if(isSelected && component.tempId != componentSelected){
                                            setComponentSelected(component.tempId);
                                        }else{
                                            setIsSelected(true);
                                            setComponentSelected(component.tempId);
                                        }
                                    }}>
                                        <div className="flex items-center">
                                            <Icon className={`text-xl ${component.tempId == componentSelected ? "text-white" : "text-primary-darker"}`} />
                                            <span className="text-sm ml-1 select-none">{label}</span>
                                        </div>
                                        <MdDeleteForever className={`scale-130 ${component.tempId == componentSelected ? "" : "hidden"}`} onClick={() => { removeComponent(component.tempId)} } />
                                    </div>
                                    )
                                }) }
                            </div>
                        </div>
                    </div>
                    <div className="w-70 h-full relative">
                        { isSelected && showTab() }
                        <div className="flex items-center w-fit text-primary-darker font-bold text-sm absolute right-0">
                            <div className="flex items-center justify-center w-6">
                                <span className="-rotate-90 whitespace-nowrap">ESQUERDA</span>
                            </div>
                            <div className="flex flex-col justify-center items-center">
                                <span>CIMA</span>
                                <div className="w-20 h-20 bg-primary rounded-md flex justify-center items-center text-white text-xl">PEÇA</div>
                                <span>BAIXO</span>
                            </div>
                            <div className="flex items-center justify-center w-6">
                                <span className="rotate-90 whitespace-nowrap">DIREITA</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
