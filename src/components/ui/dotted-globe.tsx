import { useEffect, useRef } from "react";

interface HubNode {
  label: string;
  lat: number;
  lon: number;
  active?: boolean;
}

const HUBS: HubNode[] = [
  { label: "APPS", lat: 37, lon: -95, active: true },
  { label: "WEB", lat: 51, lon: 0, active: true },
  { label: "ERP", lat: 13, lon: 77, active: true },
  { label: "MEDIA", lat: 25, lon: 55, active: true },
  { label: "SILICON R&D", lat: 35, lon: 139, active: false },
  { label: "BOARDS R&D", lat: -23, lon: -46, active: false },
];

// Lightweight procedural land mask using coarse continental ellipses so the dotted globe
// unmistakably reads like Earth's continents without external geojson fetches.
function isLand(latDeg: number, lonDeg: number): boolean {
  const regions: [number, number, number, number][] = [
    // [centerLat, centerLon, radiusLat, radiusLon]
    [45, -100, 22, 30],   // North America
    [18, -92, 10, 12],    // Central America
    [-15, -60, 24, 18],   // South America
    [52, 15, 14, 22],     // Europe
    [10, 20, 24, 20],     // Africa
    [-20, 25, 14, 12],    // Southern Africa
    [45, 75, 22, 42],     // Eurasia / Asia
    [20, 78, 13, 12],     // India
    [15, 105, 12, 12],    // SE Asia
    [-25, 134, 13, 18],   // Australia
    [72, -40, 8, 18],     // Greenland
  ];

  for (const [cLat, cLon, rLat, rLon] of regions) {
    const dLat = (latDeg - cLat) / rLat;
    const dLon = (lonDeg - cLon) / rLon;
    const ripple =
      0.16 * Math.sin(latDeg * 0.27 + lonDeg * 0.19) +
      0.12 * Math.cos(lonDeg * 0.23 - latDeg * 0.15);
    if (dLat * dLat + dLon * dLon + ripple < 1.0) {
      return true;
    }
  }
  return false;
}

export function DottedGlobe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Precompute dotted grid points on sphere surface
    const dots: { lat: number; lon: number }[] = [];
    for (let lat = -76; lat <= 78; lat += 4.2) {
      const cosLat = Math.cos((lat * Math.PI) / 180);
      const stepLon = Math.max(4.5, 4.5 / Math.max(cosLat, 0.25));
      for (let lon = -180; lon < 180; lon += stepLon) {
        if (isLand(lat, lon)) {
          dots.push({ lat: (lat * Math.PI) / 180, lon: (lon * Math.PI) / 180 });
        }
      }
    }

    let animId = 0;
    let rotation = -1.1; // start angled over Americas / Atlantic / Europe
    let dragging = false;
    let lastX = 0;
    let velocity = 0.0022;

    const handlePointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      rotation += dx * 0.006;
      velocity = dx * 0.0012;
    };
    const handlePointerUp = () => {
      dragging = false;
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerUp);

    const project = (lat: number, lon: number, rot: number, radius: number, cx: number, cy: number, tilt: number) => {
      const l = lon + rot;
      const x0 = Math.cos(lat) * Math.sin(l);
      const y0 = Math.sin(lat);
      const z0 = Math.cos(lat) * Math.cos(l);

      // Apply slight axial tilt
      const y1 = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
      const z1 = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);

      return {
        x: cx + x0 * radius,
        y: cy - y1 * radius,
        z: z1,
      };
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = rect.width;
      const height = rect.height;

      if (width > 0 && height > 0) {
        if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
          canvas.width = Math.round(width * dpr);
          canvas.height = Math.round(height * dpr);
        }

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);

        const radius = Math.min(width, height) * 0.43;
        const cx = width * 0.52;
        const cy = height * 0.5;
        const tilt = 0.24;

        // Soft outer atmospheric emerald/teal aura (KV Freight style)
        const aura = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius * 1.18);
        aura.addColorStop(0, "rgba(255, 255, 255, 0)");
        aura.addColorStop(0.76, "rgba(22, 163, 74, 0.14)");
        aura.addColorStop(0.92, "rgba(13, 148, 136, 0.22)");
        aura.addColorStop(1, "rgba(22, 163, 74, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
        ctx.fill();

        // Translucent sphere body with crisp rim gradient
        const sphereGrad = ctx.createRadialGradient(
          cx - radius * 0.25,
          cy - radius * 0.25,
          radius * 0.1,
          cx,
          cy,
          radius
        );
        sphereGrad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
        sphereGrad.addColorStop(0.74, "rgba(240, 253, 244, 0.86)");
        sphereGrad.addColorStop(0.94, "rgba(187, 247, 208, 0.65)");
        sphereGrad.addColorStop(1, "rgba(22, 163, 74, 0.42)");

        ctx.fillStyle = sphereGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp subtle rim ring
        ctx.strokeStyle = "rgba(22, 163, 74, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Render dotted continents
        for (const dot of dots) {
          const p = project(dot.lat, dot.lon, rotation, radius, cx, cy, tilt);
          if (p.z > -0.05) {
            const alpha = Math.max(0.12, Math.min(0.88, p.z * 0.85 + 0.15));
            const size = 1.35 + Math.max(0, p.z) * 0.7;
            ctx.fillStyle = `rgba(17, 24, 39, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Render great-circle connection arcs between hubs
        const projectedHubs = HUBS.map((h) => ({
          ...h,
          p: project((h.lat * Math.PI) / 180, (h.lon * Math.PI) / 180, rotation, radius, cx, cy, tilt),
        }));

        for (let i = 0; i < projectedHubs.length - 1; i++) {
          const a = projectedHubs[i];
          const b = projectedHubs[(i + 1) % projectedHubs.length];
          if (a.p.z > 0.05 && b.p.z > 0.05) {
            const mx = (a.p.x + b.p.x) / 2;
            const my = (a.p.y + b.p.y) / 2 - radius * 0.14;
            ctx.strokeStyle = "rgba(22, 163, 74, 0.55)";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(a.p.x, a.p.y);
            ctx.quadraticCurveTo(mx, my, b.p.x, b.p.y);
            ctx.stroke();
          }
        }

        // Render hub pins & clean labels
        for (const h of projectedHubs) {
          if (h.p.z > 0.15) {
            ctx.fillStyle = h.active ? "#16a34a" : "#0f766e";
            ctx.beginPath();
            ctx.arc(h.p.x, h.p.y, 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.font = "600 10px 'Plus Jakarta Sans', sans-serif";
            ctx.fillStyle = "#111317";
            ctx.fillText(h.label, h.p.x + 8, h.p.y + 3);
          }
        }

        ctx.restore();
      }

      if (!dragging) {
        rotation += velocity;
        // Gently ease velocity back to steady spin
        velocity = velocity * 0.96 + 0.0022 * 0.04;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerup", handlePointerUp);
      canvas.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D EvoGrow global capability globe"
      className={`w-full h-full cursor-grab active:cursor-grabbing touch-none ${className}`}
    />
  );
}
