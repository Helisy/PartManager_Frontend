import type { Crease, EdgeBanding, FrontHole, SideHole } from "../../../entities/part.types";

import type { BaseComponent, ComponentParameterMap } from "./baseParameters.types";

export type EditComponent = {
  [K in keyof ComponentParameterMap]: BaseComponent<K> & {
    id?: number;
    tempId?: number;
  };
}[keyof ComponentParameterMap];

export interface EditPart {
    id: number
    width: number;
    height: number;
    thickness: number;
    components: EditComponent[]
}

export type EditComponentDTO =
  | {
        id?:number;
        type: "side_hole";
        parameters: SideHole;
    }
  | {
        id?:number;
        type: "front_hole";
        parameters: FrontHole;
    }
  | {
        id?:number;
        type: "crease";
        parameters: Crease;
    }
  | {   id?:number;
        type: "edge_banding";
        parameters: EdgeBanding;
    };

export interface EditPartDTO {
    id: number;
    width: number;
    height: number;
    thickness: number;
    components: EditComponentDTO[]
}