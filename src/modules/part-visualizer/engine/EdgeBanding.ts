import type { EdgeSide, Point } from "./types";

export class EdgeBanding {
    private readonly side: EdgeSide;

    constructor(side: EdgeSide) {
        this.side = side;
    }

    public draw(
        ctx: CanvasRenderingContext2D,
        gridSize: number,
        zoom: number,
        partXPos: number,
        partYPos: number,
        partWidth: number,
        partHeight: number,
        color: string
    ): void {
        ctx.save();

        const scaledSize = gridSize * zoom;
        const { point1, point2 } = this.calculateEdgePoints(
            partXPos,
            partYPos,
            partWidth,
            partHeight,
            scaledSize
        );

        // ctx.setLineDash([scaledSize * 5, scaledSize * 5]);
        ctx.strokeStyle = color;
        ctx.lineWidth = scaledSize * 2;
        ctx.beginPath();

        ctx.moveTo(point1.x, point1.y);
        ctx.lineTo(point2.x, point2.y);

        ctx.stroke();
        ctx.restore();
    }

    private calculateEdgePoints(
        partXPos: number,
        partYPos: number,
        partWidth: number,
        partHeight: number,
        scaledSize: number
    ): { point1: Point; point2: Point } {
        const width = partWidth * scaledSize;
        const height = partHeight * scaledSize;

        switch (this.side) {
            case "top":
                return {
                    point1: { x: partXPos, y: partYPos },
                    point2: { x: partXPos + width, y: partYPos },
                };
            case "bottom":
                return {
                    point1: { x: partXPos, y: partYPos + height },
                    point2: { x: partXPos + width, y: partYPos + height },
                };
            case "left":
                return {
                    point1: { x: partXPos, y: partYPos },
                    point2: { x: partXPos, y: partYPos + height },
                };
            case "right":
                return {
                    point1: { x: partXPos + width, y: partYPos },
                    point2: { x: partXPos + width, y: partYPos + height },
                };
        }
    }
}