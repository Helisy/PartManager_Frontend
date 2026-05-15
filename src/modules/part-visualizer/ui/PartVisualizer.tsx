import { useEffect, useRef } from "react";
import { PartBuilder } from "../engine/PartBuilder";
import type { PartData } from "../engine/types";

type PartVisualizerProps = {
    partData: PartData;
    zoom: number;
    selectedIndex: number | null;
}

export function PartVisualizer({ partData, zoom, selectedIndex }:PartVisualizerProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const partBuilderRef = useRef<PartBuilder | null>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        partBuilderRef.current = new PartBuilder(canvasRef.current);
        const partBuilder = partBuilderRef.current;
        partBuilder.init();

    }, []);

    useEffect(() => {
        if (!partBuilderRef.current) return;

        const partBuilder = partBuilderRef.current;
        partBuilder.draw(partData, zoom, selectedIndex);

        function handleResize() {
            partBuilder.init();
            partBuilder.draw(partData, zoom, selectedIndex);
        }

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };

    }, [partData, selectedIndex, zoom]);

  return (
    <canvas ref={canvasRef} className="w-full h-full"></canvas>
  )
}

export default PartVisualizer