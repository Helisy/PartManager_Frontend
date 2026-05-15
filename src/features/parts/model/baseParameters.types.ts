import type { Crease, EdgeBanding, FrontHole, SideHole } from "../../../entities/part.types";

export  type ComponentParameterMap = {
  side_hole: SideHole;
  front_hole: FrontHole;
  crease: Crease;
  edge_banding: EdgeBanding;
};

export type BaseComponent<K extends keyof ComponentParameterMap> = {
  id?: number;
  tempId?: number;
  type: K;
  parameters: ComponentParameterMap[K];
};