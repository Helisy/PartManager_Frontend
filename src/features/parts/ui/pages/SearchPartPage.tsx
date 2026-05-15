import { RiPuzzle2Line } from "react-icons/ri";
import { TbBorderSides } from "react-icons/tb";
import { LuPanelBottomDashed } from "react-icons/lu";
import { TbArrowAutofitRight } from "react-icons/tb";
import { LuSquareDot } from "react-icons/lu";
import InputWithUnityV2 from "../components/InputWithUnityV2";
import { useCallback, useEffect, useState } from "react";
import InputNumericV2 from "../components/InputNumericV2";
import ComponentTypeCheck from "../components/ComponentTypeCheck";
import type { ParameterType } from "../../../../entities/part.types";
import { AxiosError } from "axios";
import { fetchParts } from "../../api/fetchPart.api";
import { fetchPartId } from "../../api/fetchPart.api";
import { useNotification } from "../../../../shared/hooks/useNotification";
import type { FilterType, ListPartsDTO, PartDTO } from "../../model/fetchParts.types";
import PartVisualizer from "../../../../modules/part-visualizer/ui/PartVisualizer";
import { useNavigate } from 'react-router-dom';

export function SearchPartPage() {
    const navigate = useNavigate();

    const [partID, setPartId] = useState<string>("");
    const [height, setHeight] = useState<number | null>(null);
    const [width, setWidth] = useState<number | null>(null);
    const [thickness, setThickness] = useState<number | null>(null);
    const [componentFilter, setComponentFilter] = useState<ParameterType[]>([]);
    const [parts, setParts] = useState<ListPartsDTO>([]);

    const [isInRequest, setIsInRequest] = useState(false);

    const [part, setPart] = useState<PartDTO>();

    const [isVizualiserOpen, setIsVizualiserOpen] = useState(false);
    const [partSelected, setPartSelected] = useState<number | null>(null);

    const { pushNotify } = useNotification();
    
    const requestParts = useCallback(async (filter: FilterType) => {
        try {

            setIsInRequest(true);
            const response = await fetchParts(filter); 
            setIsInRequest(false);

            return response;
        } catch (error) {
            if (!error) return;

            if (error instanceof AxiosError) {
                pushNotify(error.response?.data?.message || "Erro na requisição", "error");
            } else {
                console.error("Unexpected error", error);
            }
        }
    }, [pushNotify]);

    useEffect(() => {
        const fetchData = async () => {
            const result = await requestParts({
                id: partID,
                width,
                height,
                thickness,
                component_types: componentFilter.join(","),
            });

            if(!result) return;

            setIsVizualiserOpen(false);
            setParts(result);
        };

        fetchData();
    }, [partID, height, width, thickness, componentFilter, requestParts]);

    function clearFilter() {
        setPartId("");
        setHeight(null);
        setWidth(null);
        setThickness(null);
        setComponentFilter([]);
        setIsVizualiserOpen(false);
    }

    async function requestPartId(part_id:number){
        try {
            const partDto = await fetchPartId(part_id); 
            if(!partDto) return;

            setPart(partDto)
        } catch (error) {
            if (!error) return;

            if (error instanceof AxiosError) {
                pushNotify(error.response?.data?.message || "Erro na requisição", "error");
            } else {
                console.error("Unexpected error", error);
            }
        }
    }

    function handleVizualiser(part_id:number) {
        if(isVizualiserOpen && part_id == partSelected){
            setIsVizualiserOpen(false);
            setPartSelected(null);
        }else if(isVizualiserOpen && part_id != partSelected){
            setPartSelected(part_id);
            requestPartId(part_id);
        }else{
            setIsVizualiserOpen(true);
            setPartSelected(part_id);
            requestPartId(part_id);
        }

    }

    function goToEditPage(){
        if(partSelected == null) return
        navigate(`/parts/${partSelected}`)
    }

    function showVizualiseDetails() {
        if(partSelected == null) return

        const selectedPart = parts.find(part => part.partId == partSelected);

        if(!selectedPart) return;

        return (
            <>
                <div className="border border-gray-200 p-4 rounded-2xl flex flex-col justify-between">
                    <span className="text-md font-bold text-gray-400">Furo Lateral</span>
                    <div className="flex gap-2 text-5xl justify-between text-primary-darker">
                        <TbArrowAutofitRight />
                        <span className=" font-bold text-right">{selectedPart.components.side_hole > 0 ? selectedPart.components.side_hole : "-"}</span>
                    </div>
                </div>
                <div className="border border-gray-200 p-4 rounded-2xl flex flex-col justify-between">
                    <span className="text-md font-bold text-gray-400">Furo Frontal</span>
                    <div className="flex gap-2 text-5xl justify-between text-primary-darker">
                        <LuSquareDot />
                        <span className=" font-bold text-right">{selectedPart.components.front_hole > 0 ? selectedPart.components.front_hole : "-"}</span>
                    </div>
                </div>                    
                <div className="border border-gray-200 p-4 rounded-2xl flex flex-col justify-between">
                    <span className="text-md font-bold text-gray-400">Vinco</span>
                    <div className="flex gap-2 text-5xl justify-between text-primary-darker">
                        <LuPanelBottomDashed />
                        <span className=" font-bold text-right">{selectedPart.components.crease > 0 ? selectedPart.components.crease : "-"}</span>
                    </div>
                </div>                    
                <div className="border border-gray-200 p-4 rounded-2xl flex flex-col justify-between">
                    <span className="text-md font-bold text-gray-400">Fita de Borda</span>
                    <div className="flex gap-2 text-5xl justify-between text-primary-darker">
                        <TbBorderSides />
                        <span className=" font-bold text-right">{selectedPart.components.edge_banding > 0 ? selectedPart.components.edge_banding : "-"}</span>
                    </div>
                </div>
            </>
        )
    }
    return (
        <div className="flex h-screen justify-center">
            <div className="h-full w-full 3xl:w-4/6 flex p-4 gap-4">
                <div className="flex-1 h-full flex flex-col gap-4 ">
                    <div className="p-4 bg-white rounded-lg flex justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <RiPuzzle2Line className="text-primary-darker text-3xl"/>
                            <span className="font-bold text-lg">Buscar Peças</span>
                        </div>
                        <button className="bg-primary text-white px-6 py-2 float-right rounded-full font-bold cursor-pointer hover:bg-primary-darker active:hover:bg-primary-darker/80" onClick={clearFilter}>Limpar</button>
                    </div>
                    <div className="p-4 bg-white rounded-lg flex gap-4">
                        <InputNumericV2 label="ID" placeholder="Digite um ID" value={partID} callBack={(newValue) => setPartId(newValue)} />
                        <InputWithUnityV2 label="Largura" value={width} callBack={(newValue) => setWidth(newValue)} />
                        <InputWithUnityV2 label="Altura" value={height} callBack={(newValue) => setHeight(newValue)} />
                        <InputWithUnityV2 label="Expessura" value={thickness} callBack={(newValue) => setThickness(newValue)} />
                    </div>
                    <ComponentTypeCheck values={componentFilter} callback={(value) => {
                        if(componentFilter.includes(value)){
                            setComponentFilter(prev => prev.filter(filter => filter != value));
                        }else{
                            setComponentFilter(prev => [...prev, value]);
                        }
                    }} />
                    <div className={`grid ${isVizualiserOpen ? "grid-cols-3" : "grid-cols-4"} auto-rows-min gap-4 overflow-y-auto h-full`}>
                        {!isInRequest ? parts.map(part => (
                            <div key={part.partId} className={`bg-white rounded-xl p-4 hover:shadow-md transition-all duration-200 cursor-pointer ${isVizualiserOpen && part.partId == partSelected ? "border-2 border-primary shadow-md" : ""}`} onClick={() => {handleVizualiser(part.partId)}}>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-bold text-gray-800">
                                        {part.width} × {part.height} × {part.thickness} mm
                                    </h3>
                                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md font-semibold">#{part.partId}</span>
                                </div>
                                <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                                    {part.components.side_hole > 0 && <span className="text-xs bg-primary/10 text-primary py-1 px-1 rounded-md font-semibold border border-primary/20"><TbArrowAutofitRight className=" text-xl" /></span>}
                                    {part.components.front_hole > 0 && <span className="text-xs bg-primary/10 text-primary py-1 px-1 rounded-md font-semibold border border-primary/20"><LuSquareDot className="text-xl" /></span>}
                                    {part.components.crease > 0 && <span className="text-xs bg-primary/10 text-primary py-1 px-1 rounded-md font-semibold border border-primary/20"><LuPanelBottomDashed className="text-xl" /></span>}
                                    {part.components.edge_banding > 0 && <span className="text-xs bg-primary/10 text-primary py-1 px-1 rounded-md font-semibold border border-primary/20"><TbBorderSides className="text-xl" /></span>}
                                </div>
                            </div>
                        ))
                        :
                       [...Array(8)].map((_, index) => (
                            <div
                                key={index}
                                className="rounded-xl animate-pulse h-20 bg-gray-200"
                            />
                        ))}
                    </div>
                </div>
                {isVizualiserOpen && (
                    <div className="w-2/6 bg-white rounded-lg p-4 flex flex-col gap-4">
                        <div className="w-full h-3/6 rounded-lg overflow-hidden border-2 border-primary/60">
                            {part !== undefined ? <PartVisualizer partData={part} zoom={1} selectedIndex={null}/> : <div className="w-full h-full animate-pulse bg-gray-200"></div>}
                        </div>
                        <div className="grid grid-cols-2 grid-rows-2 gap-4 flex-1">
                            {showVizualiseDetails()}                           
                        </div>
                        <div>
                            <button className="bg-primary text-white px-6 py-2 float-right rounded-full font-bold cursor-pointer hover:bg-primary-darker active:bg-primary-light" onClick={goToEditPage}>Editar</button>
                        </div>
                    </div>
                )}
                
            </div>
        </div>
    )
}