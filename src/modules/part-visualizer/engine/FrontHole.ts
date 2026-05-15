import { ALIGNMENTS, DEFAULT_LINE_WIDTH, GRID_MAJOR_INTERVAL } from "./constants";
import type { Alignment, Origin, Point } from "./types";

export class FrontHole {
    private readonly origin: Origin;
    private readonly distanceX: number;
    private readonly distanceY: number;
    private readonly diameter: number;

    constructor(origin: Origin, distanceX: number, distanceY: number, diameter: number) {
        this.origin = origin;
        this.distanceX = distanceX;
        this.distanceY = distanceY;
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

        const points = this.calculatePoints(basePoint, align, scaledSize, uiDistance);

        this.drawDimensionLines(ctx, points, color);
        this.drawGuidelines(ctx, points, scaledSize);
        this.drawLabels(ctx, points, align, scaledSize, uiDistance);
        this.drawHole(ctx, points, scaledSize, color);

        ctx.restore();
    }

    private calculatePoints(
        point1: Point,
        align: Alignment,
        scaledSize: number,
        uiDistance: number
    ): Record<string, Point> {

        const lineSize = scaledSize * uiDistance * 10;
        const lineSizeMid = scaledSize * (uiDistance - 0.5) * 10;

        const point2 = {
            x: point1.x + (align.x === 1 ? lineSize : -lineSize),
            y: point1.y
        };

        const point3 = {
            x: point1.x,
            y: point1.y + (align.y === 1 ? lineSize : -lineSize)
        };

        const point4 = {
            x: point1.x + (align.x === 1
                ? -this.distanceX * scaledSize
                : this.distanceX * scaledSize),
            y: point1.y
        };

        const point5 = {
            x: point4.x,
            y: point1.y + (align.y === 1 ? lineSize : -lineSize)
        };

        const point6 = {
            x: point1.x,
            y: point1.y + (align.y === 1 ? lineSizeMid : -lineSizeMid)
        };

        const point7 = {
            x: point4.x,
            y: point1.y + (align.y === 1 ? lineSizeMid : -lineSizeMid)
        };

        const point8 = {
            x: point1.x,
            y: point1.y + (align.y === 1
                ? -this.distanceY * scaledSize
                : this.distanceY * scaledSize)
        };

        const point9 = {
            x: point1.x + (align.x === 1 ? lineSize : -lineSize),
            y: point8.y
        };

        const point10 = {
            x: point1.x + (align.x === 1 ? lineSizeMid : -lineSizeMid),
            y: point1.y
        };

        const point11 = {
            x: point10.x,
            y: point8.y
        };

        const point12 = {
            x: point4.x,
            y: point8.y
        };

        return {
            point1,
            point2,
            point3,
            point4,
            point5,
            point6,
            point7,
            point8,
            point9,
            point10,
            point11,
            point12
        };
    }

    private drawDimensionLines(ctx: CanvasRenderingContext2D, points: Record<string, Point>, color: string): void {
        ctx.lineWidth = DEFAULT_LINE_WIDTH;
        ctx.strokeStyle = color;
        ctx.beginPath();

        ctx.moveTo(points.point1.x, points.point1.y);
        ctx.lineTo(points.point2.x, points.point2.y);
        ctx.moveTo(points.point1.x, points.point1.y);
        ctx.lineTo(points.point3.x, points.point3.y);
        ctx.moveTo(points.point4.x, points.point4.y);
        ctx.lineTo(points.point5.x, points.point5.y);
        ctx.moveTo(points.point6.x, points.point6.y);
        ctx.lineTo(points.point7.x, points.point7.y);
        ctx.moveTo(points.point8.x, points.point8.y);
        ctx.lineTo(points.point9.x, points.point9.y);
        ctx.moveTo(points.point10.x, points.point10.y);
        ctx.lineTo(points.point11.x, points.point11.y);

        ctx.stroke();
    }

    private drawGuidelines(ctx: CanvasRenderingContext2D, points: Record<string, Point>, scaledSize: number): void {
        ctx.strokeStyle = "#666666";
        ctx.setLineDash([scaledSize * 2.5, scaledSize * 2.5]);
        ctx.beginPath();

        ctx.moveTo(points.point4.x, points.point4.y);
        ctx.lineTo(points.point12.x, points.point12.y);
        ctx.moveTo(points.point8.x, points.point8.y);
        ctx.lineTo(points.point12.x, points.point12.y);

        ctx.stroke();
        ctx.setLineDash([]);
    }

    private drawLabels(
        ctx: CanvasRenderingContext2D,
        points: Record<string, Point>,
        align: Alignment,
        scaledSize: number,
        uiDistance: number
    ): void {
        const lineSizeMid = scaledSize * (uiDistance - 0.5) * GRID_MAJOR_INTERVAL;
        const lineSize = scaledSize * uiDistance * GRID_MAJOR_INTERVAL;
        const fontSize = 12 * scaledSize;

        ctx.fillStyle = "black";
        ctx.font = `${fontSize}px serif`;
        ctx.textAlign = "center";

        // X distance label
        const metricsY = ctx.measureText(String(this.distanceY));
        const textHeightY = metricsY.actualBoundingBoxAscent + metricsY.actualBoundingBoxDescent + (0.5 * GRID_MAJOR_INTERVAL * scaledSize);
        
        ctx.save();
        ctx.translate(
            points.point1.x + (align.x === 1 ? -(this.distanceX * scaledSize) / 2 : (this.distanceX * scaledSize) / 2),
            points.point1.y + (align.y === 1 ? lineSizeMid + textHeightY : -lineSize)
        );
        ctx.fillText(String(this.distanceX), 0, 0);
        ctx.restore();

        // Y distance label
        const metricsX = ctx.measureText(String(this.distanceX));
        const textHeightX = metricsX.actualBoundingBoxAscent + metricsX.actualBoundingBoxDescent + (0.5 * GRID_MAJOR_INTERVAL * scaledSize);

        ctx.save();
        ctx.translate(
            points.point1.x + (align.x === 1 ? lineSizeMid + textHeightX : -lineSize),
            points.point1.y + (align.y === 1 ? -(this.distanceY * scaledSize) / 2 : (this.distanceY * scaledSize) / 2)
        );
        ctx.rotate(-Math.PI / 2);
        ctx.fillText(String(this.distanceY), 0, 0);
        ctx.restore();
    }

    private drawHole(ctx: CanvasRenderingContext2D, points: Record<string, Point>, scaledSize: number, color: string): void {
        ctx.fillStyle = color;
        const circle = new Path2D();
        circle.arc(points.point12.x, points.point12.y, (this.diameter / 2) * scaledSize, 0, 2 * Math.PI);
        ctx.fill(circle);
    }
}