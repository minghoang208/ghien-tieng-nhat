import React, { useEffect, useRef } from "react";
import { renderMascotThumbnail } from "../utils/mascotRenderer";

interface MascotThumbnailProps {
  mascot: string;
  className?: string;
}

export const MascotThumbnail: React.FC<MascotThumbnailProps> = React.memo(
  ({ mascot, className = "w-14 h-14" }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (canvas) {
        renderMascotThumbnail(canvas, mascot);
      }
    }, [mascot]);

    return (
      <canvas
        ref={canvasRef}
        width={128}
        height={128}
        aria-hidden="true"
        className={`${className} object-contain pointer-events-none drop-shadow-sm`}
      />
    );
  }
);
