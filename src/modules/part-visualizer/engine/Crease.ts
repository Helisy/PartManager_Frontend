import { ALIGNMENTS, DEFAULT_LINE_WIDTH, GRID_MAJOR_INTERVAL } from "./constants";
import type { Alignment, Orientation, Origin, Point } from "./types";


export class Crease {
    private readonly orientation: Orientation;
    private readonly origin: Origin;
    private readonly distance: number;
    private readonly diameter: number;

    constructor(orientation: Orientation, origin: Origin, distance: number, diameter: number) {
        this.orientation = orientation;
        this.origin = origin;
        this.distance = distance;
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
        color: string
    ): void {
        ctx.save();

        const scaledSize = gridSize * zoom;
        const align = ALIGNMENTS[this.origin];
        const basePoint: Point = {
            x: partXPos + align.x * partWidth * scaledSize,
            y: partYPos + align.y * partHeight * scaledSize,
        };

        this.drawCreaseRectangle(ctx, basePoint, align, scaledSize, partWidth, partHeight, color);
        const points = this.calculatePoints(basePoint, align, scaledSize, uiDistance);
        this.drawDimensionLines(ctx, points, color);
        this.drawLabel(ctx, basePoint, align, scaledSize, uiDistance);

        ctx.restore();
    }

    private drawCreaseRectangle(
        ctx: CanvasRenderingContext2D,
        basePoint: Point,
        align: Alignment,
        scaledSize: number,
        partWidth: number,
        partHeight: number,
        color: string
    ): void {

        const distance = this.distance * scaledSize;
        const isVertical = this.orientation === "vertical";

        const position: Point = isVertical
            ? {
                x: basePoint.x + (align.x === 1
                    ? -distance - this.diameter * scaledSize
                    : distance),
                y: basePoint.y
            }
            : {
                x: basePoint.x,
                y: basePoint.y + (align.y === 1
                    ? -distance - this.diameter * scaledSize
                    : distance)
            };

        const dimension = isVertical
            ? {
                width: this.diameter * scaledSize,
                height: align.y === 1
                    ? -partHeight * scaledSize
                    : partHeight * scaledSize
            }
            : {
                width: align.x === 1
                    ? -partWidth * scaledSize
                    : partWidth * scaledSize,
                height: this.diameter * scaledSize
            };

        ctx.fillStyle = color;
        ctx.fillRect(position.x, position.y, dimension.width, dimension.height);
    }

    private calculatePoints(
        point1: Point,
        align: Alignment,
        scaledSize: number,
        uiDistance: number
    ): Record<string, Point> {

        const distance = this.distance * scaledSize;
        const lineSize = scaledSize * uiDistance * 10;
        const lineSizeMid = scaledSize * (uiDistance - 0.5) * 10;

        const isVertical = this.orientation === "vertical";

        const point2 = isVertical
            ? {
                x: point1.x,
                y: point1.y + (align.y === 1 ? lineSize : -lineSize)
            }
            : {
                x: point1.x + (align.x === 1 ? lineSize : -lineSize),
                y: point1.y
            };

        const point3 = isVertical
            ? {
                x: point1.x + (align.x === 1 ? -distance : distance),
                y: point1.y
            }
            : {
                x: point1.x,
                y: point1.y + (align.y === 1 ? -distance : distance)
            };

        const point4 = isVertical
            ? {
                x: point1.x + (align.x === 1 ? -distance : distance),
                y: point1.y + (align.y === 1 ? lineSize : -lineSize)
            }
            : {
                x: point1.x + (align.x === 1 ? lineSize : -lineSize),
                y: point1.y + (align.y === 1 ? -distance : distance)
            };

        const point5 = isVertical
            ? {
                x: point1.x,
                y: point1.y + (align.y === 1 ? lineSizeMid : -lineSizeMid)
            }
            : {
                x: point1.x + (align.x === 1 ? lineSizeMid : -lineSizeMid),
                y: point1.y
            };

        const point6 = isVertical
            ? {
                x: point1.x + (align.x === 1 ? -distance : distance),
                y: point1.y + (align.y === 1 ? lineSizeMid : -lineSizeMid)
            }
            : {
                x: point1.x + (align.x === 1 ? lineSizeMid : -lineSizeMid),
                y: point1.y + (align.y === 1 ? -distance : distance)
            };

        return {
            point1,
            point2,
            point3,
            point4,
            point5,
            point6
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

    private drawLabel(
        ctx: CanvasRenderingContext2D,
        basePoint: Point,
        align: Alignment,
        scaledSize: number,
        uiDistance: number
    ): void {
        const distance = this.distance * scaledSize;
        const lineSize = scaledSize * uiDistance * GRID_MAJOR_INTERVAL;
        const lineSizeMid = scaledSize * (uiDistance - 0.5) * GRID_MAJOR_INTERVAL;
        const metrics = ctx.measureText(String(this.distance));
        const textHeight = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent + (0.5 * GRID_MAJOR_INTERVAL * scaledSize);

        const isVertical = this.orientation === "vertical";
        const labelPoint: Point = {
            x: isVertical
                ? basePoint.x + (align.x === 1 ? -(distance / 2) : distance / 2)
                : basePoint.x + (align.x === 1 ? lineSize + textHeight : -lineSize),
            y: isVertical
                ? basePoint.y + (align.y === 1 ? lineSizeMid + textHeight : -lineSize)
                : basePoint.y + (align.y === 1 ? -(distance / 2) : distance / 2),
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