import React, { useEffect, useRef } from "react";
import "./SoftAurora.css";

const SoftAurora = ({ colorStops = ["#3b0764", "#4c1d95", "#8b5cf6"], speed = 1, noiseIntensity = 0.5 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resize);
    resize();

    // A simplified Aurora effect using moving radial gradients
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const cx1 = canvas.width * 0.5 + Math.sin(time * 0.001 * speed) * canvas.width * 0.2;
      const cy1 = canvas.height * 0.5 + Math.cos(time * 0.0015 * speed) * canvas.height * 0.2;
      
      const cx2 = canvas.width * 0.3 + Math.sin(time * 0.0012 * speed + 2) * canvas.width * 0.3;
      const cy2 = canvas.height * 0.6 + Math.cos(time * 0.001 * speed + 1) * canvas.height * 0.3;

      const cx3 = canvas.width * 0.7 + Math.sin(time * 0.0014 * speed + 4) * canvas.width * 0.25;
      const cy3 = canvas.height * 0.4 + Math.cos(time * 0.0011 * speed + 3) * canvas.height * 0.25;

      const radius = Math.max(canvas.width, canvas.height) * 0.8;

      ctx.globalCompositeOperation = "screen";

      const createGradient = (x, y, color) => {
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, "transparent");
        return gradient;
      };

      ctx.fillStyle = createGradient(cx1, cy1, colorStops[0]);
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = createGradient(cx2, cy2, colorStops[1]);
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = createGradient(cx3, cy3, colorStops[2]);
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Noise overly
      if (noiseIntensity > 0) {
        ctx.globalCompositeOperation = "overlay";
        ctx.fillStyle = `rgba(255,255,255,${noiseIntensity * 0.05})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      time += 16; // rough estimate of requestAnimationFrame timing
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [colorStops, speed, noiseIntensity]);

  return <canvas ref={canvasRef} className="soft-aurora-canvas" />;
};

export default SoftAurora;
