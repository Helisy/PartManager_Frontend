import { DEFAULT_MINOR_GRID_COLOR, DEFAULT_GRID_SIZE, DEFAULT_LINE_WIDTH, GRID_MAJOR_INTERVAL, MINIMUM_GRID_SCALE, DEFAULT_MAJOR_GRID_COLOR } from "./constants";


export class Grid {
    private readonly size: number;
    private readonly lineWidth: number;

    constructor(
        size: number = DEFAULT_GRID_SIZE,
        lineWidth: number = DEFAULT_LINE_WIDTH
    ) {
        this.size = size;
        this.lineWidth = lineWidth;
    }

    public draw(
        ctx: CanvasRenderingContext2D,
        zoom: number,
        width: number,
        height: number,
        offsetX: number = 0,
        offsetY: number = 0
    ): void {
        ctx.save();
        ctx.translate(offsetX, offsetY);

        const scaledSize = this.size * zoom;

        if (scaledSize >= MINIMUM_GRID_SCALE) {
            this.drawMinorGrid(ctx, scaledSize, width, height);
            console.log("pog")
        }
this.drawMinorGrid(ctx, scaledSize, width, height);
        this.drawMajorGrid(ctx, scaledSize, width, height);

        ctx.restore();
    }

    private drawMinorGrid(
        ctx: CanvasRenderingContext2D,
        scaledSize: number,
        width: number,
        height: number
    ): void {
        const majorInterval = scaledSize * GRID_MAJOR_INTERVAL;

        ctx.strokeStyle = DEFAULT_MINOR_GRID_COLOR;
        ctx.lineWidth = this.lineWidth;
        ctx.beginPath();

        for (let x = 0; x <= width; x += majorInterval) {
            const px = Math.round(x) + 0.5;
            ctx.moveTo(px, 0);
            ctx.lineTo(px, height);
        }

        for (let y = 0; y <= height; y += majorInterval) {
            const py = Math.round(y) + 0.5;
            ctx.moveTo(0, py);
            ctx.lineTo(width, py);
        }

        ctx.stroke();
    }

    private drawMajorGrid(
        ctx: CanvasRenderingContext2D,
        scaledSize: number,
        width: number,
        height: number
    ): void {
        const majorInterval = scaledSize * GRID_MAJOR_INTERVAL * 5;

        ctx.strokeStyle = DEFAULT_MAJOR_GRID_COLOR;
        ctx.lineWidth = DEFAULT_LINE_WIDTH;
        ctx.beginPath();

        for (let x = 0; x <= width; x += majorInterval) {
            const px = Math.round(x) + 0.5;
            ctx.moveTo(px, 0);
            ctx.lineTo(px, height);
        }

        for (let y = 0; y <= height; y += majorInterval) {
            const py = Math.round(y) + 0.5;
            ctx.moveTo(0, py);
            ctx.lineTo(width, py);
        }

        ctx.stroke();
    }
}
