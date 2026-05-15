import type { Crease, EdgeBanding, FrontHole, ParameterType, SideHole } from "../../../entities/part.types";

export type FilterType = {
  id: string;
  width?: number | null;
  height?: number | null;
  thickness?: number | null;
  component_types?: string;
};

export type ComponentCountMap = Record<ParameterType, number>;

export interface PartListItemDTO {
  partId: number;
  width: number;
  height: number;
  thickness: number;
  components: ComponentCountMap;
}

export type ListPartsDTO = PartListItemDTO[];

export type ComponentDTO =
  | {
        id: number;
        type: "side_hole";
        parameters: SideHole;
        createdAt: Date;
        updatedAt: Date | null;
        deletedAt: Date | null;
    }
  | {
        id: number;
        type: "front_hole";
        parameters: FrontHole;
        createdAt: Date;
        updatedAt: Date | null;
        deletedAt: Date | null;
    }
  | {
        id: number;
        type: "crease";
        parameters: Crease;
        createdAt: Date;
        updatedAt: Date | null;
        deletedAt: Date | null;
    }
  | {
        id: number;
        type: "edge_banding";
        parameters: EdgeBanding;
        createdAt: Date;
        updatedAt: Date | null;
        deletedAt: Date | null;
    };

export interface PartDTO {
	id: number;
	width: number;
	height: number;
	thickness: number;
	components: ComponentDTO[]
	createdAt: Date;
	updatedAt: Date | null;
	deletedAt: Date | null;
}
