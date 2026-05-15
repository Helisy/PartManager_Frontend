import { DEFAULT_LINE_WIDTH, DEFAULT_PART_COLOR, DEFAULT_PART_LINES_COLOR, DEFAULT_PART_OUTLINE_COLOR, GRID_MAJOR_INTERVAL } from "./constants";

export class Part {
    private readonly width: number;
    private readonly height: number;
    private posX: number = 0;
    private posY: number = 0;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    public get pos_x(): number {
        return this.posX;
    }

    public get pos_y(): number {
        return this.posY;
    }

    public draw(
        ctx: CanvasRenderingContext2D,
        uiDistance: number,
        canvasWidth: number,
        canvasHeight: number,
        gridSize: number,
        zoom: number
    ): void {
        ctx.save();

        const scaledSize = gridSize * zoom;
        const gridUnit = scaledSize * GRID_MAJOR_INTERVAL;

        this.calculatePosition(canvasWidth, canvasHeight, scaledSize, gridUnit);
        this.drawPartRectangle(ctx, scaledSize);
        this.drawDimensionLines(ctx, uiDistance, scaledSize, gridUnit);
        this.drawDimensionLabels(ctx, uiDistance, scaledSize, gridUnit);

        ctx.restore();
    }

    private calculatePosition(
        canvasWidth: number,
        canvasHeight: number,
        scaledSize: number,
        gridUnit: number
    ): void {
        this.posX = Math.round((canvasWidth / 2 - (this.width * scaledSize) / 2) / gridUnit) * gridUnit;
        this.posY = Math.round((canvasHeight / 2 - (this.height * scaledSize) / 2) / gridUnit) * gridUnit;
    }

    private drawPartRectangle(ctx: CanvasRenderingContext2D, scaledSize: number): void {
        ctx.fillStyle = DEFAULT_PART_COLOR;
        ctx.fillRect(this.posX, this.posY, this.width * scaledSize, this.height * scaledSize);
        ctx.lineWidth = DEFAULT_LINE_WIDTH;
        ctx.strokeStyle = DEFAULT_PART_OUTLINE_COLOR;
        ctx.strokeRect(this.posX, this.posY, this.width * scaledSize, this.height * scaledSize);
    }

    private drawDimensionLines(
        ctx: CanvasRenderingContext2D,
        uiDistance: number,
        scaledSize: number,
        gridUnit: number
    ): void {
        const lineSize = gridUnit * uiDistance;
        const lineSizeMid = gridUnit * (uiDistance - 0.5);

        ctx.strokeStyle = DEFAULT_PART_LINES_COLOR;
        ctx.lineWidth = DEFAULT_LINE_WIDTH;
        ctx.beginPath();

        // Horizontal dimension lines
        ctx.moveTo(this.posX, this.posY);
        ctx.lineTo(this.posX, this.posY - lineSize);
        ctx.moveTo(this.posX + this.width * scaledSize, this.posY);
        ctx.lineTo(this.posX + this.width * scaledSize, this.posY - lineSize);
        ctx.moveTo(this.posX, this.posY - lineSizeMid);
        ctx.lineTo(this.posX + this.width * scaledSize, this.posY - lineSizeMid);

        // Vertical dimension lines
        ctx.moveTo(this.posX, this.posY);
        ctx.lineTo(this.posX - lineSize, this.posY);
        ctx.moveTo(this.posX, this.posY + this.height * scaledSize);
        ctx.lineTo(this.posX - lineSize, this.posY + this.height * scaledSize);
        ctx.moveTo(this.posX - lineSizeMid, this.posY);
        ctx.lineTo(this.posX - lineSizeMid, this.posY + this.height * scaledSize);

        ctx.stroke();
    }

    private drawDimensionLabels(
        ctx: CanvasRenderingContext2D,
        uiDistance: number,
        scaledSize: number,
        gridUnit: number
    ): void {
        const lineSize = gridUnit * uiDistance;
        const fontSize = 12 * scaledSize;

        ctx.fillStyle = DEFAULT_PART_LINES_COLOR;
        ctx.font = `${fontSize}px serif`;
        ctx.textAlign = "center";

        // Width label
        ctx.fillText(
            String(this.width),
            this.posX + (this.width * scaledSize) / 2,
            this.posY - lineSize
        );

        // Height label
        ctx.save();
        ctx.translate(this.posX - lineSize, this.posY + (this.height * scaledSize) / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText(String(this.height), 0, 0);
        ctx.restore();
    }
}
