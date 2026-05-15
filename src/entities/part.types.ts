export type ParameterType = "side_hole" | "front_hole" | "crease" | "edge_banding";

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