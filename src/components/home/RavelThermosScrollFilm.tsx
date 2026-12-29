"use client";

import { useEffect, useRef } from "react";

const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/**
 * Renders 16:9 frame (1600x900 virtual coordinates) of MiTermo.top's Ravel-inspired scroll film:
 * 0.0-3.5s: Cream hills & crimson vacuum capsule trailing a continuous thermal seal line
 * 3.5-6.2s: Deep cobalt ice wave (#0a2a9c) with floating crystalline ice cubes ("Hielo.")
 * 6.2-9.2s: Warm amber/ochre dunes (#7a4a00) with golden steam ribbons ("Vapor.")
 * 9.2-12.2s: Macro pullback revealing double-wall 18/8 stainless steel + copper vacuum shield ("Sella.")
 * 12.2-15.0s: Wide warm reveal of three insulated vessels (tumbler, sports bottle, classic flask) ("Un solo termo.")
 */
function renderThermosSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  // Sky backdrop
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const act1Out = seg(t, 2.2, 4.4);
  const act2In = seg(t, 2.5, 4.7);
  const act2Out = seg(t, 5.4, 7.1);
  const act3In = seg(t, 5.5, 7.2);
  const act3Out = seg(t, 8.2, 10.1);
  const act4In = seg(t, 8.4, 10.6);
  const act4Out = seg(t, 11.4, 13.0);
  const act5In = seg(t, 11.4, 13.9);

  // --- ACT 1: Cream sculptural hills + crimson vacuum sphere + trailing thread ---
  const a1Alpha = 1 - act1Out;
  if (a1Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = a1Alpha;
    const shiftX = t * 88;

    // Far cream hill
    ctx.fillStyle = "#dfd0c5";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 40) {
      const y = 470 + Math.sin((x + shiftX * 0.5) * 0.0042) * 70 + Math.cos(x * 0.002) * 28;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Mid sculptural ridge with subtle double-wall contour lines
    ctx.fillStyle = "#d5c2b4";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 40) {
      const y = 595 + Math.sin((x + shiftX * 0.85) * 0.0055 + 1.1) * 62;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(16, 13, 12, 0.08)";
    ctx.lineWidth = 3;
    for (let band = 0; band < 4; band++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 40) {
        const y = 635 + band * 44 + Math.sin((x + shiftX * 0.85) * 0.0055 + 1.1) * 48;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Trailing crimson thermal seal line from left edge to vacuum orb
    const orbX = 880 + t * 170;
    const orbY = 530 - Math.sin(t * 1.65) * 95;
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-40, 700);
    ctx.bezierCurveTo(320, 690, 560, 480, orbX, orbY);
    ctx.stroke();

    // Giant crimson insulated thermal orb with concentric vacuum rings
    const orbR = 112 - t * 14;
    ctx.save();
    ctx.translate(orbX, orbY);
    ctx.rotate(t * 1.45);
    const orbGrad = ctx.createRadialGradient(-orbR * 0.3, -orbR * 0.3, orbR * 0.1, 0, 0, orbR);
    orbGrad.addColorStop(0, "#e53943");
    orbGrad.addColorStop(0.65, "#c8101a");
    orbGrad.addColorStop(1, "#7d070d");
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(38, orbR), 0, Math.PI * 2);
    ctx.fill();

    // Vacuum ring bands
    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = 4;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.ellipse(0, k * 14, Math.max(24, orbR * 0.86), Math.max(10, orbR * 0.28), 0.25, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  // --- ACT 2: Deep Cobalt Ice Wave (#0a2a9c) + Ice Cubes ("Hielo.") ---
  const a2Alpha = act2In * (1 - act2Out);
  if (a2Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = a2Alpha;
    const waveT = (t - 2.5) * 1.3;

    // Back cobalt swell
    ctx.fillStyle = "#1437b8";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 36) {
      const y = 470 + Math.sin(x * 0.0048 - waveT) * 78 + Math.cos(x * 0.009) * 24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Foreground deep cobalt wave
    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 32) {
      const y = 585 + Math.sin(x * 0.0062 - waveT * 1.35 + 1.4) * 86;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Sculpted ice crystals riding the cobalt wave
    const cubes = [
      { x: 310, y: 495, s: 76, rot: -0.24 },
      { x: 520, y: 635, s: 58, rot: 0.31 },
      { x: 1180, y: 520, s: 88, rot: 0.18 },
      { x: 1360, y: 650, s: 52, rot: -0.35 },
    ];
    for (const c of cubes) {
      ctx.save();
      ctx.translate(c.x, c.y + Math.sin(waveT * 1.4 + c.x * 0.01) * 16);
      ctx.rotate(c.rot + Math.sin(waveT) * 0.06);
      drawRoundedRect(ctx, -c.s / 2, -c.s / 2, c.s, c.s, 14);
      ctx.fillStyle = "rgba(236, 245, 255, 0.88)";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }

    // Sports insulated bottle tilting over the crest with crimson arc
    const bx = 460 + (t - 4.75) * 65;
    const by = 450 + Math.sin(waveT * 1.2) * 18;
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-20, 620);
    ctx.quadraticCurveTo(260, 410, bx + 60, by - 45);
    ctx.quadraticCurveTo(860, 320, 1620, 560);
    ctx.stroke();

    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-0.18);
    drawRoundedRect(ctx, -56, -135, 112, 265, 26);
    ctx.fillStyle = "#ece0d8";
    ctx.fill();
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 5;
    ctx.stroke();
    // Lid & FreeSip loop
    drawRoundedRect(ctx, -44, -172, 88, 42, 12);
    ctx.fillStyle = "#100d0c";
    ctx.fill();
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(0, -172, 28, Math.PI, 0);
    ctx.stroke();
    // Cold gauge stripe
    drawRoundedRect(ctx, -34, -40, 68, 92, 12);
    ctx.fillStyle = "#0a2a9c";
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  // --- ACT 3: Warm Ochre Dunes & Golden Coffee/Mate Steam ("Vapor.") ---
  const a3Alpha = act3In * (1 - act3Out);
  if (a3Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = a3Alpha;
    const duneT = (t - 5.5) * 1.1;

    // Warm golden background dune
    ctx.fillStyle = "#d9a24b";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 36) {
      const y = 490 + Math.sin(x * 0.0038 + duneT * 0.7) * 68;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Rich ochre foreground dune
    ctx.fillStyle = "#7a4a00";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 36) {
      const y = 620 + Math.sin(x * 0.0052 + duneT + 2.2) * 74;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Rising steam ribbons on right half
    ctx.strokeStyle = "rgba(255, 245, 232, 0.72)";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    for (let i = 0; i < 4; i++) {
      const sx = 980 + i * 115;
      ctx.beginPath();
      for (let y = 590; y >= 150; y -= 24) {
        const x = sx + Math.sin(y * 0.02 + duneT * 2.1 + i) * 28;
        if (y === 590) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Classic insulated coffee/mate flask with crimson pour line
    const fx = 1120 - (t - 7.0) * 40;
    const fy = 520;
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-20, 690);
    ctx.bezierCurveTo(460, 740, 820, 420, fx, fy + 40);
    ctx.stroke();

    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(0.14);
    drawRoundedRect(ctx, -64, -155, 128, 300, 22);
    ctx.fillStyle = "#100d0c";
    ctx.fill();
    drawRoundedRect(ctx, -58, -192, 116, 44, 10);
    ctx.fillStyle = "#c8101a";
    ctx.fill();
    // Side handle
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(64, -90);
    ctx.lineTo(106, -75);
    ctx.lineTo(106, 75);
    ctx.lineTo(64, 90);
    ctx.stroke();
    // Thermal copper core badge
    drawRoundedRect(ctx, -40, -52, 80, 116, 12);
    ctx.fillStyle = "#ece0d8";
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  // --- ACT 4: Macro Double-Wall 18/8 Stainless + Copper Vacuum Cutaway ("Sella.") ---
  const a4Alpha = act4In * (1 - act4Out);
  if (a4Alpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = a4Alpha;
    const scale = 1.38 - seg(t, 8.6, 11.3) * 0.42;
    ctx.translate(W * 0.46, H * 0.5);
    ctx.scale(scale, scale);

    // Outer stainless wall
    drawRoundedRect(ctx, -310, -340, 620, 680, 72);
    ctx.fillStyle = "#100d0c";
    ctx.fill();

    // Vacuum gap
    drawRoundedRect(ctx, -264, -296, 528, 592, 54);
    ctx.fillStyle = "#2b2523";
    ctx.fill();

    // Copper radiation shield ring
    drawRoundedRect(ctx, -238, -270, 476, 540, 46);
    ctx.strokeStyle = "#c97b36";
    ctx.lineWidth = 10;
    ctx.stroke();

    // Inner 18/8 food-grade chamber split into stacked thermal bands (cream, cobalt, ochre)
    ctx.save();
    drawRoundedRect(ctx, -214, -246, 428, 492, 36);
    ctx.clip();
    ctx.fillStyle = "#ece0d8";
    ctx.fillRect(-220, -250, 440, 175);
    ctx.fillStyle = "#0a2a9c";
    ctx.fillRect(-220, -75, 440, 165);
    ctx.fillStyle = "#7a4a00";
    ctx.fillRect(-220, 90, 440, 170);

    // Crimson vacuum thread crossing the three thermal bands
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(-220, -140);
    ctx.bezierCurveTo(-60, -190, 80, 20, 220, -20);
    ctx.stroke();
    ctx.restore();

    // Silicone gasket seal detail at neck
    drawRoundedRect(ctx, -150, -356, 300, 32, 16);
    ctx.fillStyle = "#c8101a";
    ctx.fill();
    ctx.restore();
  }

  // --- ACT 5: Final Reveal — 3 Iconic Vessel Silhouettes Centered Between "Un solo" & "termo." ---
  if (act5In > 0.01) {
    ctx.save();
    ctx.globalAlpha = act5In;
    const lift = (1 - easeOutCubic(act5In)) * 90;

    // Warm architectural studio floor
    ctx.fillStyle = "#d9c9be";
    ctx.fillRect(0, 690, W, 210);

    // Soft studio shadows
    ctx.fillStyle = "rgba(16, 13, 12, 0.14)";
    for (const cx of [520, 800, 1080]) {
      ctx.beginPath();
      ctx.ellipse(cx, 742, 92, 20, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 1. Left: Cobalt Sports Bottle (Owala / Hydro Flask silhouette)
    ctx.save();
    ctx.translate(520, 560 + lift);
    drawRoundedRect(ctx, -56, -120, 112, 290, 26);
    ctx.fillStyle = "#0a2a9c";
    ctx.fill();
    drawRoundedRect(ctx, -44, -156, 88, 42, 12);
    ctx.fillStyle = "#100d0c";
    ctx.fill();
    ctx.strokeStyle = "#ece0d8";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(0, -154, 24, Math.PI, 0);
    ctx.stroke();
    // Protective silicone boot
    drawRoundedRect(ctx, -58, 116, 116, 56, 18);
    ctx.fillStyle = "#100d0c";
    ctx.fill();
    ctx.restore();

    // 2. Center: Hero Insulated Tumbler with Handle & Straw + Thermal Bands Pattern
    ctx.save();
    ctx.translate(800, 540 + lift * 0.7);
    // Straw
    drawRoundedRect(ctx, -9, -245, 18, 95, 8);
    ctx.fillStyle = "#c8101a";
    ctx.fill();
    // Comfort handle
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 22;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(64, -100);
    ctx.lineTo(122, -88);
    ctx.lineTo(114, 62);
    ctx.lineTo(54, 74);
    ctx.stroke();
    // Tapered tumbler body (fits car cup holder)
    ctx.beginPath();
    ctx.moveTo(-72, -135);
    ctx.lineTo(72, -135);
    ctx.lineTo(52, 190);
    ctx.lineTo(-52, 190);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "#ece0d8";
    ctx.fillRect(-80, -140, 160, 118);
    ctx.fillStyle = "#0a2a9c";
    ctx.fillRect(-80, -22, 160, 108);
    ctx.fillStyle = "#7a4a00";
    ctx.fillRect(-80, 86, 160, 114);
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-80, -70);
    ctx.bezierCurveTo(-10, -100, 15, 45, 80, 15);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 5;
    ctx.stroke();
    // FlowState rotating lid
    drawRoundedRect(ctx, -78, -162, 156, 32, 10);
    ctx.fillStyle = "#100d0c";
    ctx.fill();
    ctx.restore();

    // 3. Right: Ochre Classic Mountain / Coffee Flask
    ctx.save();
    ctx.translate(1080, 560 + lift);
    drawRoundedRect(ctx, -54, -128, 108, 298, 22);
    ctx.fillStyle = "#7a4a00";
    ctx.fill();
    // Steel cup lid
    drawRoundedRect(ctx, -50, -172, 100, 50, 14);
    ctx.fillStyle = "#100d0c";
    ctx.fill();
    // Crimson seal band
    drawRoundedRect(ctx, -54, -126, 108, 14, 4);
    ctx.fillStyle = "#c8101a";
    ctx.fill();
    ctx.restore();

    // Subtle crimson floor thread leading down toward showcase
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(800, 730);
    ctx.bezierCurveTo(980, 770, 1380, 760, 1574, 900);
    ctx.stroke();
    ctx.restore();
  }
}

interface OverlayTiming {
  ref: React.RefObject<HTMLDivElement | null>;
  timings: [number, number, number, number];
}

export default function RavelThermosScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const railDiscRef = useRef<HTMLDivElement | null>(null);

  const s0Ref = useRef<HTMLDivElement | null>(null);
  const s1Ref = useRef<HTMLDivElement | null>(null);
  const s2Ref = useRef<HTMLDivElement | null>(null);
  const s3Ref = useRef<HTMLDivElement | null>(null);
  const s4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vctx = virtualCanvas.getContext("2d", { alpha: false });
    if (!vctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const overlays: OverlayTiming[] = [
      { ref: s0Ref, timings: [-1, -0.5, 0.3, 0.55] },
      { ref: s1Ref, timings: [1.4, 1.65, 2.05, 2.25] },
      { ref: s2Ref, timings: [2.85, 3.1, 3.55, 3.75] },
      { ref: s3Ref, timings: [4.2, 4.32, 4.55, 4.68] },
      { ref: s4Ref, timings: [5.15, 5.5, 9, 10] },
    ];

    let stageHeight = window.innerHeight || 800;
    let cw = window.innerWidth || 1280;
    let ch = stageHeight;
    let isMobile = cw <= 760 || (ch > cw && cw <= 900);
    let s = 0;
    let lastDrawnS = -999;
    let lastTime = performance.now();
    let rafId = 0;

    function layout() {
      if (!canvas) return;
      stageHeight = window.innerHeight || 800;
      cw = window.innerWidth || 1280;
      ch = stageHeight;
      isMobile = cw <= 760 || (ch > cw && cw <= 900);
      const maxDpr = isMobile ? 2 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.max(1, Math.round(cw * dpr));
      canvas.height = Math.max(1, Math.round(ch * dpr));
      lastDrawnS = -999;
    }

    function updateOverlays(curS: number) {
      for (const item of overlays) {
        const el = item.ref.current;
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = item.timings;
        const visible = curS >= inFrom - 0.05 && curS <= outTo + 0.05;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, idx) => {
          const gap = (inTo - inFrom) * 0.18 * idx;
          const a = easeOutCubic(seg(curS, inFrom + gap, inTo + gap));
          const b = seg(curS, outFrom, outTo);
          const ty = (1 - a - b * b) * 112;
          span.style.transform = `translate3d(0, ${ty.toFixed(2)}%, 0)`;
        });

        const fades = el.querySelectorAll<HTMLElement>("[data-fade]");
        fades.forEach((node) => {
          const a = easeOutCubic(seg(curS, inFrom, inTo));
          const b = seg(curS, outFrom, outTo);
          node.style.opacity = `${(a * (1 - b)).toFixed(3)}`;
        });
      }
    }

    function drawFilm(curS: number) {
      if (!ctx || !vctx || !canvas) return;
      let filmTime = evalFilmTime(clamp(curS, 0, 6));
      if (reducedMotion) {
        if (curS < 0.9) filmTime = 0;
        else if (curS < 2.5) filmTime = 5.04;
        else if (curS < 4) filmTime = 7.62;
        else if (curS < 5) filmTime = 11.0;
        else filmTime = 15.0;
      }

      const frameIdx = clamp(Math.round(filmTime * 24), 0, 360);
      renderThermosSceneToVirtual(vctx, filmTime);

      const W = canvas.width;
      const H = canvas.height;
      const sky = getSkyColor(frameIdx);

      if (!isMobile) {
        const aspectSrc = 1600 / 900;
        const aspectDst = W / H;
        let dw = W;
        let dh = H;
        let dx = 0;
        let dy = 0;
        if (aspectDst > aspectSrc) {
          dw = W;
          dh = W / aspectSrc;
          dy = (H - dh) / 2;
        } else {
          dh = H;
          dw = H * aspectSrc;
          dx = (W - dw) / 2;
        }
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);
        ctx.drawImage(virtualCanvas, dx, dy, dw, dh);
      } else {
        // Non-cropped bottom-aligned mobile framing with seamless sky extension
        const z = evalZoom(filmTime);
        const p = evalPan(filmTime);
        const a = W / z;
        const dh = a * (900 / 1600);
        const x = clamp(W / 2 - p * a, W - a, 0);
        const y = H - dh;

        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);
        ctx.drawImage(virtualCanvas, x, y, a, dh);

        const gradH = dh * 0.13;
        const grad = ctx.createLinearGradient(0, y, 0, y + gradH);
        grad.addColorStop(0, sky);
        grad.addColorStop(1, `${sky}00`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, y, W, gradH);
      }
    }

    function updateRail(curS: number) {
      const rail = railRef.current;
      const disc = railDiscRef.current;
      if (!rail || !disc) return;
      const p = clamp(curS / 6, 0, 1);
      const railH = Math.max(1, rail.clientHeight - 22);
      disc.style.transform = `translate3d(0, ${(p * railH).toFixed(1)}px, 0) rotate(${(p * 900).toFixed(1)}deg)`;
      rail.style.opacity = curS > 6.3 ? "0" : "1";
    }

    function tick(now: number) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const goal = window.scrollY / Math.max(1, stageHeight);
      if (reducedMotion) {
        s = goal;
      } else {
        const diff = goal - s;
        if (Math.abs(diff) < 0.0003) {
          s = goal;
        } else {
          s += diff * (1 - Math.exp(-dt / 0.1));
        }
      }

      if (Math.abs(s - lastDrawnS) > 0.0001) {
        lastDrawnS = s;
        if (s <= 7.1) {
          drawFilm(s);
          updateOverlays(s);
        }
        updateRail(s);
        window.dispatchEvent(new CustomEvent("mitermo-film-scroll", { detail: { s } }));
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    drawFilm(0);
    updateOverlays(0);
    updateRail(0);
    rafId = requestAnimationFrame(tick);

    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });
    document.fonts?.ready.then(layout).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Progress Rail with Rotating Crimson Vacuum Cap */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={railDiscRef} className="ravel-rail-disc">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path d="M5 8.5 Q12 5.5 19 8.5" fill="none" stroke="#7d070d" strokeWidth="1.4" />
            <path d="M4 12 Q12 9 20 12" fill="none" stroke="#7d070d" strokeWidth="1.4" />
            <path d="M5 15.5 Q12 12.5 19 15.5" fill="none" stroke="#7d070d" strokeWidth="1.4" />
            <circle cx="12" cy="12" r="3" fill="none" stroke="#ece0d8" strokeWidth="1.2" opacity="0.7" />
          </svg>
        </div>
      </div>

      {/* Pinned 700svh Scroll-Scrubbed Film */}
      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Animación interactiva de una esfera térmica sellada al vacío recorriendo paisajes de hielo cobalto y vapor cálido hasta revelar tres termos y botellas térmicas"
          />

          {/* s0: Opening Headline */}
          <div
            id="s0"
            ref={s0Ref}
            className="ravel-say ravel-say-s0"
            style={{ left: "var(--pad)", top: "14%" }}
          >
            <h1
              className="ravel-h"
              style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
            >
              <span className="ln">
                <span>Todo empieza con</span>
              </span>
              <span className="ln">
                <span>el vacío perfecto.</span>
              </span>
            </h1>
            <p className="sub" style={{ marginTop: "0.9em", color: "var(--ink)" }}>
              <span className="ln">
                <span>Termos, botellas térmicas y conservación real.</span>
              </span>
            </p>
          </div>

          {/* s1: Cobalt Ice Beat */}
          <div
            id="s1"
            ref={s1Ref}
            className="ravel-say ravel-say-s1"
            style={{ left: "45%", top: "34%" }}
          >
            <h2 className="big" style={{ color: "var(--cobalt)" }}>
              <span className="ln">
                <span>Hielo.</span>
              </span>
            </h2>
            <p className="sub" style={{ color: "var(--ink)" }}>
              <span className="ln">
                <span>Frío intacto hasta 48 horas sin sudar por fuera.</span>
              </span>
            </p>
            <a href="#frio" className="more" data-fade="">
              Ver botellas de frío
            </a>
          </div>

          {/* s2: Ochre Heat Beat */}
          <div
            id="s2"
            ref={s2Ref}
            className="ravel-say ravel-say-s2"
            style={{ left: "var(--pad)", top: "13%" }}
          >
            <h2 className="big" style={{ color: "var(--ochre)" }}>
              <span className="ln">
                <span>Vapor.</span>
              </span>
            </h2>
            <p className="sub" style={{ color: "var(--ink)" }}>
              <span className="ln">
                <span>Café, mate y comida caliente toda la jornada.</span>
              </span>
            </p>
          </div>

          {/* s3: Macro Vacuum Wall Beat */}
          <div
            id="s3"
            ref={s3Ref}
            className="ravel-say ravel-say-s3"
            style={{
              left: "62%",
              top: "60%",
              color: "#ffffff",
              fontWeight: 900,
              letterSpacing: "-0.055em",
              lineHeight: 0.88,
              fontSize: "clamp(34px, 4.6vw, 84px)",
            }}
          >
            <span className="ln">
              <span>Sella.</span>
            </span>
          </div>

          {/* s4: Final Reveal */}
          <div id="s4" ref={s4Ref} className="ravel-say">
            <h2
              className="ravel-h ravel-say-s4-h2"
              style={{
                position: "absolute",
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                display: "flex",
                justifyContent: "space-between",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Un solo</span>
              </span>
              <span className="ln">
                <span>termo.</span>
              </span>
            </h2>

            <p
              className="sub ravel-say-s4-sub"
              style={{
                position: "absolute",
                left: "var(--pad)",
                bottom: "36px",
                maxWidth: "14em",
                margin: 0,
              }}
            >
              <span className="ln">
                <span>La temperatura exacta, estés donde estés.</span>
              </span>
            </p>

            <a
              href="#recomendador"
              className="btn ravel-say-s4-btn"
              data-fade=""
              style={{
                position: "absolute",
                right: "calc(var(--pad) + 36px)",
                bottom: "32px",
              }}
            >
              Elegir mi termo
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
