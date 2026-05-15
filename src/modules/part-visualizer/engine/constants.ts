import type { Alignment, Origin } from "./types";

export const DEFAULT_GRID_SIZE = 25;
export const DEFAULT_LINE_WIDTH = 1;
export const MINIMUM_GRID_SCALE = 10;
export const GRID_MAJOR_INTERVAL = 10;

export const DEFAULT_MINOR_GRID_COLOR = "#edeef2";
export const DEFAULT_MAJOR_GRID_COLOR = "#e1e2e6";
export const DEFAULT_BACKGROUND_COLOR = "#f7f8fb";
export const DEFAULT_PART_LINES_COLOR = "#000000";
export const DEFAULT_PART_COLOR = "#78d3784d";
export const DEFAULT_PART_OUTLINE_COLOR = "#78d378";


export const ALIGNMENTS: Record<Origin, Alignment> = {
    "(0,0)": { x: 0, y: 0 },
    "(1,0)": { x: 1, y: 0 },
    "(0,1)": { x: 0, y: 1 },
    "(1,1)": { x: 1, y: 1 },
};