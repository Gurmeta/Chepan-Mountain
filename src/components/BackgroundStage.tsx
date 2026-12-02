import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";

interface BackgroundStageProps {
  videoSrc: string;
  scrimOpacity: number;
  meshIntensity: number;
}

interface MeshNode {
  bx: number;
  by: number;
  vx: number;
  vy: number;
  phase: number;
  anchor?: string;
}

function createNodes(anchorLabels: string[]): MeshNode[] {
  const nodes: MeshNode[] = [];
  const cols = 8;
  const rows = 5;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const jx = Math.sin(idx * 12.9898) * 0.045;
      const jy = Math.cos(idx * 78.233) * 0.055;
      const anchor =
        idx === 12
          ? anchorLabels[0]
          : idx === 25
            ? anchorLabels[1]
            : idx === 14
              ? anchorLabels[2]
              : idx === 29
                ? anchorLabels[3]
                : undefined;
      nodes.push({
        bx: (c + 0.5) / cols + jx,
        by: (r + 0.5) / rows + jy,
        vx: Math.sin(idx * 3.1) * 0.008,
        vy: Math.cos(idx * 2.7) * 0.008,
        phase: idx * 0.65,
        anchor,
      });
    }
  }
  return nodes;
}

export default function BackgroundStage({
  videoSrc,
  scrimOpacity,
  meshIntensity,
}: BackgroundStageProps) {
  const { content } = useI18n();
  const anchorLabels = content.ui.stageAnchors;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoReady(false);
    setVideoFailed(false);
  }, [videoSrc]);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      pointerRef.current = {
        x: event.clientX / w,
        y: event.clientY / h,
        active: true,
      };
    };
    const onLeave = () => {
      pointerRef.current.active = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const nodes = createNodes(anchorLabels);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let lastFrame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      if (!width || !height) return;
      // The motion is slow, so 30 frames per second look the same and cost half.
      if (!reducedMotion && time - lastFrame < 32) {
        frameId = requestAnimationFrame(draw);
        return;
      }
      lastFrame = time;
      ctx.clearRect(0, 0, width, height);

      if (meshIntensity <= 0.01) {
        return;
      }

      const t = reducedMotion ? 0 : time * 0.00045;
      const intensity = meshIntensity;

      const gridStep = 96;
      ctx.strokeStyle = `rgba(195, 174, 128, ${0.07 * intensity})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = (width % gridStep) * 0.5; gx < width; gx += gridStep) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = (height % gridStep) * 0.5; gy < height; gy += gridStep) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      const pts = nodes.map((n) => ({
        x: (n.bx + Math.sin(t + n.phase) * n.vx) * width,
        y: (n.by + Math.cos(t * 0.9 + n.phase) * n.vy) * height,
        anchor: n.anchor,
      }));

      const maxDist = Math.min(width, height) * 0.34;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.3 * intensity;
            ctx.strokeStyle = `rgba(240, 195, 109, ${alpha.toFixed(3)})`;
            ctx.lineWidth = dist < maxDist * 0.55 ? 1.1 : 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (pointerRef.current.active) {
        const px = pointerRef.current.x * width;
        const py = pointerRef.current.y * height;
        const linkDist = maxDist * 1.15;
        for (const p of pts) {
          const dist = Math.hypot(p.x - px, p.y - py);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.5 * intensity;
            ctx.strokeStyle = `rgba(240, 195, 109, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      ctx.font = '500 10px "JetBrains Mono Variable", ui-monospace, monospace';
      // Keep labels to the right of their point in right-to-left languages too.
      ctx.textAlign = "left";
      for (const p of pts) {
        if (p.anchor) {
          ctx.strokeStyle = `rgba(240, 195, 109, ${0.6 * intensity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(168, 71, 43, ${0.9 * intensity})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(241, 234, 217, ${0.7 * intensity})`;
          ctx.fillText(p.anchor, p.x + 16, p.y + 3);
        } else {
          ctx.fillStyle = `rgba(195, 174, 128, ${0.5 * intensity})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion && !document.hidden) {
        frameId = requestAnimationFrame(draw);
      } else {
        frameId = 0;
      }
    };

    const handleVisibility = () => {
      if (reducedMotion) return;
      if (document.hidden && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      } else if (!document.hidden && !frameId) {
        frameId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    resize();

    if (reducedMotion) {
      draw(0);
    } else if (!document.hidden) {
      frameId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [meshIntensity, anchorLabels]);

  return (
    <div className="bg-stage" aria-hidden="true">
      <div className="hero-backdrop" />

      {videoSrc && !videoFailed && (
        <video
          key={videoSrc}
          className={`bg-stage-video ${videoReady ? "is-ready" : ""}`}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          onCanPlay={() => setVideoReady(true)}
          onError={() => {
            setVideoReady(false);
            setVideoFailed(true);
          }}
        />
      )}

      <div
        className="bg-stage-scrim"
        style={{
          background: `radial-gradient(circle at 68% 34%, rgba(15, 22, 29, ${Math.max(0.28, scrimOpacity - 0.14)}), rgba(11, 16, 22, ${Math.min(0.92, scrimOpacity + 0.14)}))`,
        }}
      />

      <canvas ref={canvasRef} className="bg-stage-mesh" />
    </div>
  );
}
