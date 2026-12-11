import { useEffect, useRef } from "react";

interface HubNode {
  label: string;
  lat: number;
  lon: number;
  active?: boolean;
}

interface NetworkLink {
  from: number;
  to: number;
  speed: number;
  phase: number;
  altitude: number;
}

const HUBS: HubNode[] = [
  { label: "APPS", lat: 37, lon: -95, active: true },
  { label: "WEB", lat: 51, lon: 0, active: true },
  { label: "ERP", lat: 13, lon: 77, active: true },
  { label: "MEDIA", lat: 25, lon: 55, active: true },
  { label: "SILICON R&D", lat: 35, lon: 139, active: false },
  { label: "BOARDS R&D", lat: -23, lon: -46, active: false },
];

const NETWORK_LINKS: NetworkLink[] = [
  { from: 0, to: 1, speed: 0.34, phase: 0.0, altitude: 0.16 },
  { from: 1, to: 3, speed: 0.4, phase: 0.28, altitude: 0.12 },
  { from: 3, to: 2, speed: 0.44, phase: 0.52, altitude: 0.1 },
  { from: 2, to: 4, speed: 0.32, phase: 0.74, altitude: 0.17 },
  { from: 4, to: 0, speed: 0.28, phase: 0.38, altitude: 0.22 },
  { from: 0, to: 5, speed: 0.36, phase: 0.62, altitude: 0.14 },
  { from: 5, to: 1, speed: 0.3, phase: 0.85, altitude: 0.18 },
  { from: 2, to: 1, speed: 0.33, phase: 0.15, altitude: 0.18 },
];

const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

function latLonToVec3(latDeg: number, lonDeg: number): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return [
    Math.cos(lat) * Math.sin(lon),
    Math.sin(lat),
    Math.cos(lat) * Math.cos(lon),
  ];
}

function projectVec3(
  vx: number,
  vy: number,
  vz: number,
  rot: number,
  radius: number,
  cx: number,
  cy: number,
  tilt: number,
  scale = 1
) {
  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);
  const x0 = vx * cosR + vz * sinR;
  const z0 = -vx * sinR + vz * cosR;
  const y0 = vy;

  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  const y1 = y0 * cosT - z0 * sinT;
  const z1 = y0 * sinT + z0 * cosT;

  return {
    x: cx + x0 * radius * scale,
    y: cy - y1 * radius * scale,
    z: z1,
  };
}

function slerpArcPoint(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
  altitude: number
): { vec: [number, number, number]; scale: number } {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);

  let vx: number;
  let vy: number;
  let vz: number;

  if (omega < 0.001) {
    vx = a[0] + (b[0] - a[0]) * t;
    vy = a[1] + (b[1] - a[1]) * t;
    vz = a[2] + (b[2] - a[2]) * t;
  } else {
    const sinOmega = Math.sin(omega);
    const s0 = Math.sin((1 - t) * omega) / sinOmega;
    const s1 = Math.sin(t * omega) / sinOmega;
    vx = a[0] * s0 + b[0] * s1;
    vy = a[1] * s0 + b[1] * s1;
    vz = a[2] * s0 + b[2] * s1;
  }

  const lift = 1 + altitude * Math.sin(Math.PI * t);
  return { vec: [vx, vy, vz], scale: lift };
}

function isLand(latDeg: number, lonDeg: number): boolean {
  const regions: [number, number, number, number][] = [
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

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Precompute dotted grid points on unit sphere
    const dots: [number, number, number][] = [];
    for (let lat = -76; lat <= 78; lat += 4.2) {
      const cosLat = Math.cos((lat * Math.PI) / 180);
      const stepLon = Math.max(4.5, 4.5 / Math.max(cosLat, 0.25));
      for (let lon = -180; lon < 180; lon += stepLon) {
        if (isLand(lat, lon)) {
          dots.push(latLonToVec3(lat, lon));
        }
      }
    }

    // Subtle graticule rings (3 latitudes, 6 meridians)
    const latRings = [-30, 0, 30].map((lat) =>
      Array.from({ length: 49 }, (_, i) =>
        latLonToVec3(lat, -180 + (i / 48) * 360)
      )
    );
    const lonRings = [-120, -60, 0, 60, 120, 180].map((lon) =>
      Array.from({ length: 37 }, (_, i) =>
        latLonToVec3(-85 + (i / 36) * 170, lon)
      )
    );

    const hubVectors = HUBS.map((h) => latLonToVec3(h.lat, h.lon));

    const ARC_STEPS = 40;
    const precomputedArcs = NETWORK_LINKS.map((link) => {
      const a = hubVectors[link.from];
      const b = hubVectors[link.to];
      const samples = Array.from({ length: ARC_STEPS + 1 }, (_, i) =>
        slerpArcPoint(a, b, i / ARC_STEPS, link.altitude)
      );
      return { link, a, b, samples };
    });

    // Track arrival ripples on hubs when a packet lands
    const hubRipples = HUBS.map(() => -1);
    const prevProgress = NETWORK_LINKS.map((l) => l.phase);

    let animId = 0;
    let rotation = -1.1;
    let tilt = 0.24;
    let targetTilt = 0.24;
    let dragging = false;
    let lastX = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let hoveredHub = -1;
    let velocity = prefersReducedMotion ? 0 : 0.0022;
    const startTime = performance.now();

    const handlePointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;

      // Subtle mouse-driven vertical tilt
      const ny = (pointerY / Math.max(rect.height, 1) - 0.5) * 2;
      targetTilt = 0.24 + ny * 0.14;

      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      rotation += dx * 0.0065;
      velocity = dx * 0.0014;
    };
    const handlePointerUp = () => {
      dragging = false;
    };
    const handlePointerLeave = () => {
      dragging = false;
      pointerX = -9999;
      pointerY = -9999;
      hoveredHub = -1;
      targetTilt = 0.24;
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerUp);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    const drawRing = (
      ring: [number, number, number][],
      rot: number,
      radius: number,
      cx: number,
      cy: number,
      currentTilt: number
    ) => {
      ctx.strokeStyle = "rgba(22, 163, 74, 0.07)";
      ctx.lineWidth = 0.75;
      let drawing = false;
      ctx.beginPath();
      for (let i = 0; i < ring.length; i++) {
        const [vx, vy, vz] = ring[i];
        const p = projectVec3(vx, vy, vz, rot, radius, cx, cy, currentTilt);
        if (p.z > 0.02) {
          if (!drawing) {
            ctx.moveTo(p.x, p.y);
            drawing = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        } else {
          drawing = false;
        }
      }
      ctx.stroke();
    };

    const render = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) / 1000;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = rect.width;
      const height = rect.height;

      // Smooth tilt damping
      tilt += (targetTilt - tilt) * 0.08;

      if (width > 0 && height > 0) {
        if (
          canvas.width !== Math.round(width * dpr) ||
          canvas.height !== Math.round(height * dpr)
        ) {
          canvas.width = Math.round(width * dpr);
          canvas.height = Math.round(height * dpr);
        }

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);

        const radius = Math.min(width, height) * 0.43;
        const cx = width * 0.52;
        const cy = height * 0.5;

        // Soft outer atmospheric emerald/teal aura
        const aura = ctx.createRadialGradient(
          cx,
          cy,
          radius * 0.72,
          cx,
          cy,
          radius * 1.2
        );
        aura.addColorStop(0, "rgba(255, 255, 255, 0)");
        aura.addColorStop(0.74, "rgba(22, 163, 74, 0.14)");
        aura.addColorStop(0.92, "rgba(13, 148, 136, 0.22)");
        aura.addColorStop(1, "rgba(22, 163, 74, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, radius * 1.2, 0, Math.PI * 2);
        ctx.fill();

        // Translucent sphere body with crisp rim gradient
        const sphereGrad = ctx.createRadialGradient(
          cx - radius * 0.28,
          cy - radius * 0.28,
          radius * 0.08,
          cx,
          cy,
          radius
        );
        sphereGrad.addColorStop(0, "rgba(255, 255, 255, 0.99)");
        sphereGrad.addColorStop(0.72, "rgba(240, 253, 244, 0.88)");
        sphereGrad.addColorStop(0.93, "rgba(187, 247, 208, 0.68)");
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

        // Faint latitude & longitude graticule for 3D depth
        for (const ring of latRings) {
          drawRing(ring, rotation, radius, cx, cy, tilt);
        }
        for (const ring of lonRings) {
          drawRing(ring, rotation, radius, cx, cy, tilt);
        }

        // Render dotted continents
        for (const [vx, vy, vz] of dots) {
          const p = projectVec3(vx, vy, vz, rotation, radius, cx, cy, tilt);
          if (p.z > -0.05) {
            const alpha = Math.max(0.1, Math.min(0.86, p.z * 0.82 + 0.14));
            const size = 1.3 + Math.max(0, p.z) * 0.72;
            ctx.fillStyle = `rgba(17, 24, 39, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Project hubs & detect hover
        const projectedHubs = HUBS.map((h, idx) => {
          const [vx, vy, vz] = hubVectors[idx];
          return {
            ...h,
            idx,
            p: projectVec3(vx, vy, vz, rotation, radius, cx, cy, tilt),
          };
        });

        hoveredHub = -1;
        for (const h of projectedHubs) {
          if (h.p.z > 0.1) {
            const dist = Math.hypot(pointerX - h.p.x, pointerY - h.p.y);
            if (dist < 28) {
              hoveredHub = h.idx;
              break;
            }
          }
        }

        // Render great-circle arcs + eased luminous data pulses
        precomputedArcs.forEach(({ link, a, b, samples }, linkIdx) => {
          const isFutureLink =
            !HUBS[link.from].active || !HUBS[link.to].active;
          const isHighlighted =
            hoveredHub !== -1 &&
            (link.from === hoveredHub || link.to === hoveredHub);
          const baseRgb = isFutureLink ? "13, 148, 136" : "22, 163, 74";

          for (let i = 0; i < samples.length - 1; i++) {
            const s1 = samples[i];
            const s2 = samples[i + 1];
            const p1 = projectVec3(
              s1.vec[0],
              s1.vec[1],
              s1.vec[2],
              rotation,
              radius,
              cx,
              cy,
              tilt,
              s1.scale
            );
            const p2 = projectVec3(
              s2.vec[0],
              s2.vec[1],
              s2.vec[2],
              rotation,
              radius,
              cx,
              cy,
              tilt,
              s2.scale
            );

            const avgZ = (p1.z + p2.z) * 0.5;
            if (avgZ > 0.01) {
              const horizonFade = Math.min(1, avgZ / 0.22);
              const baseAlpha = isHighlighted
                ? 0.72
                : isFutureLink
                ? 0.24
                : 0.38;
              const alpha = baseAlpha * horizonFade;

              // Subtle outer glow when highlighted
              if (isHighlighted) {
                ctx.strokeStyle = `rgba(74, 222, 128, ${(0.28 * horizonFade).toFixed(3)})`;
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
              }

              ctx.strokeStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
              ctx.lineWidth = isHighlighted ? 1.75 : isFutureLink ? 1.0 : 1.25;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }

          // Animated eased data packet + arrival ripple trigger
          if (!prefersReducedMotion) {
            const rawT = (elapsed * link.speed + link.phase) % 1;
            if (rawT < prevProgress[linkIdx]) {
              hubRipples[link.to] = elapsed;
            }
            prevProgress[linkIdx] = rawT;

            const easedHead = easeInOutSine(rawT);
            const tailSteps = 10;
            const tailSpan = 0.14;

            for (let tIdx = tailSteps; tIdx >= 0; tIdx--) {
              const rawSample = Math.max(
                0,
                rawT - (tIdx / tailSteps) * tailSpan
              );
              const t = easeInOutSine(rawSample);
              const { vec, scale } = slerpArcPoint(a, b, t, link.altitude);
              const pt = projectVec3(
                vec[0],
                vec[1],
                vec[2],
                rotation,
                radius,
                cx,
                cy,
                tilt,
                scale
              );
              if (pt.z > 0.03) {
                const fade =
                  (1 - tIdx / (tailSteps + 1)) * Math.min(1, pt.z / 0.2);

                if (tIdx === 0) {
                  // Outer emerald halo
                  ctx.fillStyle = `rgba(22, 163, 74, ${(0.35 * fade).toFixed(3)})`;
                  ctx.beginPath();
                  ctx.arc(pt.x, pt.y, isHighlighted ? 6.5 : 5, 0, Math.PI * 2);
                  ctx.fill();

                  // Crisp bright core
                  ctx.fillStyle = `rgba(255, 255, 255, ${(0.95 * fade).toFixed(3)})`;
                  ctx.beginPath();
                  ctx.arc(pt.x, pt.y, isHighlighted ? 2.6 : 2.1, 0, Math.PI * 2);
                  ctx.fill();
                } else {
                  const r =
                    (isHighlighted ? 2.2 : 1.75) *
                    (1 - tIdx / (tailSteps + 2));
                  ctx.fillStyle = `rgba(74, 222, 128, ${(0.62 * fade).toFixed(3)})`;
                  ctx.beginPath();
                  ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
                  ctx.fill();
                }
              }
            }
            void easedHead;
          }
        });

        // Render hub pins, arrival ripples, breathing halos & labels
        for (const h of projectedHubs) {
          if (h.p.z > 0.04) {
            const visibility = Math.min(1, (h.p.z - 0.04) / 0.22);
            const isHovered = h.idx === hoveredHub;

            // Arrival ripple when a packet lands on this hub
            if (!prefersReducedMotion && hubRipples[h.idx] >= 0) {
              const age = elapsed - hubRipples[h.idx];
              if (age >= 0 && age < 0.85) {
                const pNorm = age / 0.85;
                const easeOut = 1 - Math.pow(1 - pNorm, 3);
                const rRadius = 4 + easeOut * 16;
                const rAlpha = (1 - pNorm) * 0.65 * visibility;
                ctx.strokeStyle = `rgba(22, 163, 74, ${rAlpha.toFixed(3)})`;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.arc(h.p.x, h.p.y, rRadius, 0, Math.PI * 2);
                ctx.stroke();
              }
            }

            // Ambient breathing halo for active hubs
            if (h.active && !prefersReducedMotion) {
              const pulse = (elapsed * 0.6 + h.idx * 0.35) % 1;
              const haloRadius = 4 + pulse * 10;
              const haloAlpha = (1 - pulse) * 0.32 * visibility;
              ctx.strokeStyle = `rgba(22, 163, 74, ${haloAlpha.toFixed(3)})`;
              ctx.lineWidth = 1.1;
              ctx.beginPath();
              ctx.arc(h.p.x, h.p.y, haloRadius, 0, Math.PI * 2);
              ctx.stroke();
            }

            ctx.save();
            ctx.globalAlpha = visibility;

            ctx.fillStyle = h.active ? "#16a34a" : "#0f766e";
            ctx.beginPath();
            ctx.arc(h.p.x, h.p.y, isHovered ? 5.2 : 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 1.6;
            ctx.stroke();

            ctx.font = isHovered
              ? "700 11px 'Plus Jakarta Sans', sans-serif"
              : "600 10px 'Plus Jakarta Sans', sans-serif";
            ctx.fillStyle = isHovered ? "#16a34a" : "#111317";
            ctx.fillText(h.label, h.p.x + 9, h.p.y + 3.5);

            ctx.restore();
          }
        }

        ctx.restore();
      }

      if (!dragging && !prefersReducedMotion) {
        const speedFactor = hoveredHub !== -1 ? 0.0007 : 0.0022;
        rotation += velocity;
        velocity = velocity * 0.95 + speedFactor * 0.05;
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
      canvas.removeEventListener("pointerleave", handlePointerLeave);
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
