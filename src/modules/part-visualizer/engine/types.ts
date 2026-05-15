export type Origin = "(0,0)" | "(1,0)" | "(0,1)" | "(1,1)";
export type Orientation = "vertical" | "horizontal";
export type EdgeSide = "top" | "bottom" | "left" | "right";

export interface Point {
    x: number;
    y: number;
}

export interface Alignment {
    x: number;
    y: number;
}

export interface OffsetMap {
    [key: string]: {
        [key: number]: number;
    };
}

export interface SideHole {
    orientation: "horizontal" | "vertical";
    origin: "(0,0)" | "(1,0)" | "(0,1)" | "(1,1)";
    distance: number;
    depth: number;
    diameter: number;
}

export interface FrontHole {
    origin: "(0,0)" | "(1,0)" | "(0,1)" | "(1,1)";
    distanceX: number;
    distanceY: number;
    diameter: number;
    depth: number;
}

export interface Crease {
    orientation: "horizontal" | "vertical";
    origin: "(0,0)" | "(1,0)" | "(0,1)" | "(1,1)";
    distance: number;
    diameter: number;
    depth: number;
}

export interface EdgeBanding {
    orientation: "top" | "bottom" | "left" | "right";
}

export type ComponentData =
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

export interface PartData {
    width: number;
    height: number;
    thickness: number;
    components: ComponentData[]
}