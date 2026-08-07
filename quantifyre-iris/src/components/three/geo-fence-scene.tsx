"use client";

import React, { useRef, useEffect, useState } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  label: string;
  pulse: number;
  pulseSpeed: number;
}

interface PulseWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface DataParticle {
  x: number;
  y: number;
  vy: number;
  alpha: number;
  text: string;
}

export default function GeoFenceScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      isHovering: false,
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.isHovering = true;
    };

    const handleMouseLeave = () => {
      mouse.isHovering = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    // Color palette matching brand
    const colors = ["#7C3AED", "#6C3FEF", "#F97316", "#D4A843", "#10B981"];
    const labels = [
      "Zone #148",
      "Gandhinagar Hub",
      "Ahmd West",
      "Retail Ring A",
      "QSR Corridor",
      "Commuter Mall",
      "Metro Station",
    ];

    // Initialize Nodes
    const nodeCount = Math.min(45, Math.floor((width * height) / 25000));
    const nodes: Node[] = [];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: 3 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        label: labels[Math.floor(Math.random() * labels.length)],
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.03,
      });
    }

    // Pulse waves array
    const pulseWaves: PulseWave[] = [];

    // Periodic pulse wave creation
    const pulseInterval = setInterval(() => {
      if (nodes.length === 0) return;
      const randomNode = nodes[Math.floor(Math.random() * nodes.length)];
      pulseWaves.push({
        x: randomNode.x,
        y: randomNode.y,
        radius: 5,
        maxRadius: 120 + Math.random() * 80,
        alpha: 0.6,
        color: randomNode.color,
      });
    }, 1800);

    // Data streams
    const dataStreams: DataParticle[] = [];
    const dataTexts = [
      "23.0225° N, 72.5714° E",
      "PROVE_ROI :: 2.5x",
      "TARGET_LOCKED",
      "ATTRIBUTION_CONFIRMED",
      "PRECISION_98.4%",
      "ZONE_#148_ACTIVE",
    ];

    for (let i = 0; i < 12; i++) {
      dataStreams.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: -0.3 - Math.random() * 0.5,
        alpha: 0.2 + Math.random() * 0.4,
        text: dataTexts[Math.floor(Math.random() * dataTexts.length)],
      });
    }

    // Main Render Loop
    const render = () => {
      // Smooth mouse spring position
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw Satellite Map Grid Pattern
      ctx.strokeStyle = "rgba(124, 58, 237, 0.05)";
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Draw Interactive Mouse Geo-Target reticle & pulse
      const activeRadius = 140;
      ctx.save();
      // Target Circle
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, activeRadius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(124, 58, 237, 0.25)";
      ctx.setLineDash([6, 6]);
      ctx.stroke();

      // Outer Pulsing Ring
      const ringScale = 1 + Math.sin(Date.now() * 0.003) * 0.08;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, activeRadius * ringScale, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(249, 115, 22, 0.2)";
      ctx.setLineDash([]);
      ctx.stroke();

      // Reticle Crosshair
      ctx.strokeStyle = "rgba(124, 58, 237, 0.4)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      // top tick
      ctx.moveTo(mouse.x, mouse.y - activeRadius - 10);
      ctx.lineTo(mouse.x, mouse.y - activeRadius + 10);
      // bottom tick
      ctx.moveTo(mouse.x, mouse.y + activeRadius - 10);
      ctx.lineTo(mouse.x, mouse.y + activeRadius + 10);
      // left tick
      ctx.moveTo(mouse.x - activeRadius - 10, mouse.y);
      ctx.lineTo(mouse.x - activeRadius + 10, mouse.y);
      // right tick
      ctx.moveTo(mouse.x + activeRadius - 10, mouse.y);
      ctx.lineTo(mouse.x + activeRadius + 10, mouse.y);
      ctx.stroke();

      // HUD Label under mouse
      ctx.font = "10px monospace";
      ctx.fillStyle = "rgba(124, 58, 237, 0.7)";
      ctx.fillText(
        `📍 AI GEO-TARGET LOCKED [${Math.round(mouse.x)}, ${Math.round(mouse.y)}]`,
        mouse.x + 15,
        mouse.y + 25
      );
      ctx.restore();

      // 3. Update & Draw Pulse Waves
      for (let i = pulseWaves.length - 1; i >= 0; i--) {
        const wave = pulseWaves[i];
        wave.radius += 1.2;
        wave.alpha -= 0.006;

        if (wave.alpha <= 0 || wave.radius >= wave.maxRadius) {
          pulseWaves.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        ctx.strokeStyle = wave.color;
        ctx.globalAlpha = wave.alpha * 0.4;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      // 4. Update & Draw Data Particle Streams
      ctx.font = "9px monospace";
      for (let i = 0; i < dataStreams.length; i++) {
        const stream = dataStreams[i];
        stream.y += stream.vy;
        if (stream.y < -20) {
          stream.y = height + 20;
          stream.x = Math.random() * width;
        }

        ctx.fillStyle = "rgba(124, 58, 237, " + stream.alpha * 0.5 + ")";
        ctx.fillText(stream.text, stream.x, stream.y);
      }

      // 5. Connect Nodes with Laser Beams
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 160) {
            const opacity = (1 - dist / 160) * 0.35;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(124, 58, 237, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // 6. Update & Draw Nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        // Move nodes
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off bounds
        if (node.x < 20 || node.x > width - 20) node.vx *= -1;
        if (node.y < 20 || node.y > height - 20) node.vy *= -1;

        // Magnetic Attraction to Mouse
        const mdx = mouse.x - node.x;
        const mdy = mouse.y - node.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mdist < activeRadius + 40) {
          const force = (activeRadius + 40 - mdist) / (activeRadius + 40);
          node.x += (mdx / mdist) * force * 1.5;
          node.y += (mdy / mdist) * force * 1.5;

          // Connect laser beam to mouse target
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = "rgba(249, 115, 22, 0.35)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Pulse animation
        node.pulse += node.pulseSpeed;
        const pulseScale = 1 + Math.sin(node.pulse) * 0.25;

        // Draw Node Outer Glow Ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 2.2 * pulseScale, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.globalAlpha = 0.12;
        ctx.fill();

        // Draw Node Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(pulseInterval);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div className="absolute inset-0 h-full w-full pointer-events-auto">
      <canvas ref={canvasRef} className="h-full w-full block" />
    </div>
  );
}
