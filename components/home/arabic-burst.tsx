"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const BRONZE = 0x7d6554;
const ROSE = 0xc4a09a;
const GOLD = 0xc9b8a8;

function motifGeometry(kind: number) {
  const points: THREE.Vector3[] = [];
  if (kind === 0) {
    const spikes = 8;
    for (let i = 0; i <= spikes * 2; i += 1) {
      const r = i % 2 === 0 ? 1 : 0.42;
      const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
      points.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0));
    }
  } else if (kind === 1) {
    for (let i = 0; i <= 24; i += 1) {
      const a = (i / 24) * Math.PI * 1.6 + Math.PI * 0.7;
      const r = 0.55 + (i % 2) * 0.12;
      points.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r * 1.15, 0));
    }
  } else {
    points.push(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0.35, 0.2, 0),
      new THREE.Vector3(0.95, 0.15, 0),
      new THREE.Vector3(0.4, -0.2, 0),
      new THREE.Vector3(0.6, -0.9, 0),
      new THREE.Vector3(0, -0.4, 0),
      new THREE.Vector3(-0.6, -0.9, 0),
      new THREE.Vector3(-0.4, -0.2, 0),
      new THREE.Vector3(-0.95, 0.15, 0),
      new THREE.Vector3(-0.35, 0.2, 0),
      new THREE.Vector3(0, 1, 0),
    );
  }
  return new THREE.BufferGeometry().setFromPoints(points);
}

type Burst = {
  mesh: THREE.Line;
  x: number;
  delay: number;
  speed: number;
  spin: number;
  spread: number;
  size: number;
};

export function ArabicBurst() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const colors = [BRONZE, ROSE, GOLD];
    const bursts: Burst[] = [];
    const count = 28;

    for (let i = 0; i < count; i += 1) {
      const kind = i % 3;
      const material = new THREE.LineBasicMaterial({
        color: colors[kind],
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const mesh = new THREE.Line(motifGeometry(kind), material);
      scene.add(mesh);
      bursts.push({
        mesh,
        x: (Math.random() - 0.5) * 1.6,
        delay: Math.random(),
        speed: 0.35 + Math.random() * 0.45,
        spin: (Math.random() - 0.5) * 1.8,
        spread: (Math.random() - 0.5) * 0.7,
        size: 0.035 + Math.random() * 0.055,
      });
    }

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.left = -aspect;
      camera.right = aspect;
      camera.top = 1;
      camera.bottom = -1;
      camera.updateProjectionMatrix();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const cycle = 4.8;
    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const aspect = camera.right;

      bursts.forEach((burst, index) => {
        const t = ((elapsed * burst.speed + burst.delay * cycle) % cycle) / cycle;
        const rise = t * t;
        const explode = Math.pow(t, 0.65);
        const y = -1.05 + rise * 2.25;
        const x = burst.x * aspect + burst.spread * explode * aspect;
        const scale = burst.size * (0.35 + explode * 1.8);
        const fade = t < 0.12 ? t / 0.12 : t > 0.72 ? Math.max(0, 1 - (t - 0.72) / 0.28) : 1;

        burst.mesh.position.set(x, y, 0);
        burst.mesh.rotation.z = elapsed * burst.spin + index;
        burst.mesh.scale.setScalar(scale);
        const material = burst.mesh.material as THREE.LineBasicMaterial;
        material.opacity = fade * 0.42;
      });

      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.dispose();
      scene.traverse((object: THREE.Object3D) => {
        if (object instanceof THREE.Line) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material.dispose();
        }
      });
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={hostRef} aria-hidden className="pointer-events-none absolute inset-0 z-[1]" />
  );
}
