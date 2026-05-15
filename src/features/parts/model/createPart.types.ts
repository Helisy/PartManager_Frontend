import type { Crease, EdgeBanding, FrontHole, SideHole } from "../../../entities/part.types";
import type { BaseComponent, ComponentParameterMap } from "./baseParameters.types";

export type CreateComponent = {
  [K in keyof ComponentParameterMap]: BaseComponent<K> & {
    tempId: number;
  };
}[keyof ComponentParameterMap];

export interface CreatePart {
    width: number;
    height: number;
    thickness: number;
    components: CreateComponent[]
}

export type CreateComponentDTO =
  | {
        type: "side_hole";
        parameters: SideHole;
    }
  | {
        type: "front_hole";
        parameters: FrontHole;
    }
  | {
        type: "crease";
        parameters: Crease;
    }
  | {
        type: "edge_banding";
        parameters: EdgeBanding;
    };

export interface CreatePartDTO {
    width: number;
    height: number;
    thickness: number;
    components: CreateComponentDTO[]
}