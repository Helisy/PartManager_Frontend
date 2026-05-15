import { ALIGNMENTS, DEFAULT_LINE_WIDTH, GRID_MAJOR_INTERVAL } from "./constants";
import type { Alignment, Orientation, Origin, Point } from "./types";

export class SideHole {
    private readonly orientation: Orientation;
    private readonly origin: Origin;
    private readonly distance: number;
    private readonly depth: number;
    private readonly diameter: number;

    constructor(
        orientation: Orientation,
        origin: Origin,
        distance: number,
        depth: number,
        diameter: number
    ) {
        this.orientation = orientation;
        this.origin = origin;
        this.distance = distance;
        this.depth = depth;
        this.diameter = diameter;
    }

    public draw(
        ctx: CanvasRenderingContext2D,
        gridSize: number,
        zoom: number,
        uiDistance: number,
        partXPos: number,
        partYPos: number,
        partWidth: number,
        partHeight: number,
        color:string
    ): void {
        ctx.save();

        const scaledSize = gridSize * zoom;
        const align = ALIGNMENTS[this.origin];
        const basePoint = this.calculateBasePoint(partXPos, partYPos, partWidth, partHeight, scaledSize, align);
        
        const points = this.calculatePoints(basePoint, align, scaledSize, uiDistance);
        
        this.drawDimensionLines(ctx, points, color);
        this.drawHoleRepresentation(ctx, points, scaledSize, color);
        this.drawLabel(ctx, points, scaledSize, uiDistance);

        ctx.restore();
    }

    private calculateBasePoint(
        partXPos: number,
        partYPos: number,
        partWidth: number,
        partHeight: number,
        scaledSize: number,
        align: Alignment
    ): Point {
        return {
            x: partXPos + align.x * partWidth * scaledSize,
            y: partYPos + align.y * partHeight * scaledSize,
        };
    }

    private calculatePoints(
        point1: Point,
        align: Alignment,
        scaledSize: number,
        uiDistance: number
    ) {
        const distance = this.distance * scaledSize;
        const lineSize = scaledSize * uiDistance * 10;
        const lineSizeMid = scaledSize * (uiDistance - 0.5) * 10;

        const isVertical = this.orientation === "vertical";

        const point2 = isVertical
            ? {
                x: point1.x,
                y: point1.y + (align.y === 1 ? lineSize : -lineSize),
            }
            : {
                x: point1.x + (align.x === 1 ? lineSize : -lineSize),
                y: point1.y,
            };

        const point3 = isVertical
            ? {
                x: point1.x + (align.x === 1 ? -distance : distance),
                y: point1.y,
            }
            : {
                x: point1.x,
                y: point1.y + (align.y === 1 ? -distance : distance),
            };

        const point4 = isVertical
            ? {
                x: point1.x + (align.x === 1 ? -distance : distance),
                y: point1.y + (align.y === 1 ? lineSize : -lineSize),
            }
            : {
                x: point1.x + (align.x === 1 ? lineSize : -lineSize),
                y: point1.y + (align.y === 1 ? -distance : distance),
            };

        const point5 = isVertical
            ? {
                x: point1.x,
                y: point1.y + (align.y === 1 ? lineSizeMid : -lineSizeMid),
            }
            : {
                x: point1.x + (align.x === 1 ? lineSizeMid : -lineSizeMid),
                y: point1.y,
            };

        const point6 = isVertical
            ? {
                x: point1.x + (align.x === 1 ? -distance : distance),
                y: point1.y + (align.y === 1 ? lineSizeMid : -lineSizeMid),
            }
            : {
                x: point1.x + (align.x === 1 ? lineSizeMid : -lineSizeMid),
                y: point1.y + (align.y === 1 ? -distance : distance),
            };

        const point7 = isVertical
            ? {
                x: point1.x + (align.x === 1 ? -distance : distance),
                y:
                    point1.y +
                    (align.y === 1
                        ? -(this.depth * scaledSize)
                        : this.depth * scaledSize),
            }
            : {
                x:
                    point1.x +
                    (align.x === 1
                        ? -(this.depth * scaledSize)
                        : this.depth * scaledSize),
                y:
                    point1.y +
                    (align.y === 1 ? -distance : distance),
            };

        return {
            point1,
            point2,
            point3,
            point4,
            point5,
            point6,
            point7,
        };
    }

    private drawDimensionLines(ctx: CanvasRenderingContext2D, points: Record<string, Point>, color:string): void {
        ctx.lineWidth = DEFAULT_LINE_WIDTH;
        ctx.strokeStyle = color;
        ctx.beginPath();

        ctx.moveTo(points.point1.x, points.point1.y);
        ctx.lineTo(points.point2.x, points.point2.y);
        ctx.moveTo(points.point3.x, points.point3.y);
        ctx.lineTo(points.point4.x, points.point4.y);
        ctx.moveTo(points.point5.x, points.point5.y);
        ctx.lineTo(points.point6.x, points.point6.y);

        ctx.stroke();
    }

    private drawHoleRepresentation(
        ctx: CanvasRenderingContext2D,
        points: Record<string, Point>,
        scaledSize: number,
        color:string
    ): void {
        ctx.lineWidth = this.diameter * scaledSize;
        ctx.strokeStyle = color;
        ctx.beginPath();

        ctx.moveTo(points.point3.x, points.point3.y);
        ctx.lineTo(points.point7.x, points.point7.y);

        ctx.stroke();
    }

    private drawLabel(
        ctx: CanvasRenderingContext2D,
        points: Record<string, Point>,
        scaledSize: number,
        uiDistance: number,
    ): void {
        const metrics = ctx.measureText(String(this.distance));
        const textHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent + (0.5 * GRID_MAJOR_INTERVAL * scaledSize);
        
        const align = ALIGNMENTS[this.origin];
        const distance = this.distance * scaledSize;
        const lineSize = scaledSize * uiDistance * 10;

        const isVertical = this.orientation === "vertical";
        const labelPoint: Point = {
            x: isVertical
                ? points.point1.x + (align.x === 1 ? -(distance / 2) : distance / 2)
                : points.point1.x + (align.x === 1 ? lineSize + textHeight : -lineSize),
            y: isVertical
                ? points.point1.y + (align.y === 1 ? lineSize + textHeight : -lineSize)
                : points.point1.y + (align.y === 1 ? -(distance / 2) : distance / 2),
        };

        ctx.fillStyle = "black";
        ctx.font = `${12 * scaledSize}px serif`;
        ctx.textAlign = "center";
        ctx.translate(labelPoint.x, labelPoint.y);

        if (!isVertical) {
            ctx.rotate(-Math.PI / 2);
        }

        ctx.fillText(String(this.distance), 0, 0);
    }
}