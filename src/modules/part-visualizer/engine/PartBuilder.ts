import { DEFAULT_BACKGROUND_COLOR, GRID_MAJOR_INTERVAL } from "./constants";
import { Crease } from "./Crease";
import { EdgeBanding } from "./EdgeBanding";
import { FrontHole } from "./FrontHole";
import { Grid } from "./Grid";
import { Part } from "./Part";
import { SideHole } from "./SideHole";
import type { ComponentData, OffsetMap, PartData } from "./types";

export class PartBuilder {
    private readonly canvas: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D | null = null;
    private width: number = 0;
    private height: number = 0;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
    }

    public init(): void {
        const dpr = window.devicePixelRatio || 1;
        const container = this.canvas.parentElement;

        if (!container) {
            throw new Error("Canvas must have a parent element");
        }

        this.ctx = this.canvas.getContext("2d");

        if (!this.ctx) {
            throw new Error("Failed to get 2D context");
        }

        this.canvas.width = container.clientWidth * dpr;
        this.canvas.height = container.clientHeight * dpr;

        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        this.width = this.canvas.width / dpr;
        this.height = this.canvas.height / dpr;

        this.clearCanvas();
    }

    public draw(partData: PartData, padding: number, selectedIndex: number | null): void {
        if (!this.ctx) {
            throw new Error("Context not initialized. Call init() first.");
        }

        this.clearCanvas();

        const offsetMap = this.calculateOffsetMap(partData.components);
        const partLineOffset = this.calculateMaxOffset(offsetMap);
        const zoom = this.calculateZoom(partData, partLineOffset, padding);

        const grid = new Grid(1);
        grid.draw(this.ctx, zoom, this.width, this.height);

        const part = new Part(partData.width, partData.height);
        part.draw(this.ctx, partLineOffset + 2, this.width, this.height, 1, zoom);

        this.drawComponents(partData.components, offsetMap, part, zoom, selectedIndex);
    }

    private clearCanvas(): void {
        if (!this.ctx) return;
        
        this.ctx.fillStyle = DEFAULT_BACKGROUND_COLOR;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    private calculateOffsetMap(components: ComponentData[]): OffsetMap {
        const offsetMap: OffsetMap = {};

        for (const [index, component] of components.entries()) {
            if (component.type === "edge_banding") continue;

            const { origin } = component.parameters;
            if (!origin) continue;

            if (!offsetMap[origin]) {
                offsetMap[origin] = {};
            }

            const offsets = Object.values(offsetMap[origin]);
            const lastOffset = offsets.length > 0 ? offsets[offsets.length - 1] : 0;

            offsetMap[origin][index] = lastOffset + 2;
        }

        return offsetMap;
    }

    private calculateMaxOffset(offsetMap: OffsetMap): number {
        try {
            const allOffsets = Object.values(offsetMap)
                .flatMap((group) => Object.values(group));

            return allOffsets.length > 0 ? Math.max(...allOffsets) : 2;
        } catch {
            return 2;
        }
    }

    private calculateZoom(partData: PartData, partLineOffset: number, paddingMultiplier: number): number {
        const gridSize = 1;
        const padding = (partLineOffset + 6) * (gridSize * paddingMultiplier) * GRID_MAJOR_INTERVAL;

        const zoomX = this.width / ((partData.width + padding) * GRID_MAJOR_INTERVAL * gridSize);
        const zoomY = this.height / ((partData.height + padding) * GRID_MAJOR_INTERVAL * gridSize);

        return Math.min(zoomX, zoomY) * 8;
    }

    private drawComponents(
        components: ComponentData[],
        offsetMap: OffsetMap,
        part: Part,
        zoom: number,
        selectedIndex: number | null
    ): void {
        if (!this.ctx || components.length === 0) return;

        // const selectedComponent = components.find((_, index) => index === selectedIndex);

        // if(selectedComponent){
        //     components = components.filter((_, index) => index !== selectedIndex);
        //     components.push(selectedComponent);
        //     selectedIndex = components.length -1;
        // }

        for (const [index, component] of components.entries()) {
            
            const color = selectedIndex === null ? this.colorByType(component.type) : selectedIndex === index ? "#ffcc5e" :  "#93af94";

            switch (component.type) {
                case "side_hole":
                case "front_hole":
                case "crease": {
                    
                    const groupKey = component.parameters.origin;
                    const uiDistance = offsetMap[groupKey]?.[index] ?? 2;

                    if (component.type === "side_hole") {
                        this.drawSideHole(component, uiDistance, part, zoom, color);
                    } else if (component.type === "front_hole") {
                        this.drawFrontHole(component, uiDistance, part, zoom, color);
                    } else {
                        this.drawCrease(component, uiDistance, part, zoom, color);
                    }

                    break;
                }

                case "edge_banding":
                    this.drawEdgeBanding(component, part, zoom, color);
                    break;
            }
        }
    }

    private drawSideHole(component: ComponentData, uiDistance: number, part: Part, zoom: number, color: string): void {
        if(component.type !== "side_hole") return;

        const { orientation, origin, distance, depth, diameter } = component.parameters;
        if (!orientation || !origin || distance === undefined || depth === undefined || diameter === undefined) return;

        const sideHole = new SideHole(orientation, origin, distance, depth, diameter);
        sideHole.draw(this.ctx!, 1, zoom, uiDistance, part.pos_x, part.pos_y, part["width"], part["height"], color);
    }

    private drawFrontHole(component: ComponentData, uiDistance: number, part: Part, zoom: number, color: string): void {
        if(component.type !== "front_hole") return;

        const { origin, distanceX, distanceY, diameter } = component.parameters;
        if (!origin || distanceX === undefined || distanceY === undefined || diameter === undefined) return;

        const frontHole = new FrontHole(origin, distanceX, distanceY, diameter);
        frontHole.draw(this.ctx!, 1, zoom, uiDistance, part.pos_x, part.pos_y, part["width"], part["height"], color);
    }

    private drawCrease(component: ComponentData, uiDistance: number, part: Part, zoom: number, color:string): void {
        if(component.type !== "crease") return;

        const { orientation, origin, distance, diameter } = component.parameters;
        if (!orientation || !origin || distance === undefined || diameter === undefined) return;

        const crease = new Crease(orientation, origin, distance, diameter);
        crease.draw(this.ctx!, 1, zoom, uiDistance, part.pos_x, part.pos_y, part["width"], part["height"], color);
    }

    private drawEdgeBanding(component: ComponentData, part: Part, zoom: number, color:string): void {
        if(component.type !== "edge_banding") return;
        
        const { orientation } = component.parameters;
        if (!orientation) return;

        const edge = new EdgeBanding(orientation);
        edge.draw(this.ctx!, 1, zoom, part.pos_x, part.pos_y, part["width"], part["height"], color);
    }

    private colorByType(type: "side_hole" | "front_hole" | "crease" | "edge_banding"): string{
        switch (type) {
            case "side_hole":
                return "#d47979"
            case "front_hole":
                return "#a479d4"
            case "crease":
                return "#7999d4"
            case "edge_banding":
                return "#d7891b"
        }
    }
}