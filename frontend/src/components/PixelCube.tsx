"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive 3D pixel cube (plain Three.js, dynamically imported by the
 * hero). A grid of small cubes assembles into a larger cube, idles with a
 * gentle rotation, and reacts to pointer + scroll. Falls back silently if
 * WebGL is unavailable or the user prefers reduced motion.
 */
export default function PixelCube() {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(4.2, 3.2, 6.5); camera.lookAt(0, 0, 0);
    const css = getComputedStyle(document.documentElement);
    const token = (n: string, fb: string) => css.getPropertyValue(n).trim() || fb;
    scene.add(new THREE.AmbientLight(new THREE.Color(token('--byteon-text', '#f5f5f2')), 0.55));
    const key = new THREE.DirectionalLight(new THREE.Color(token('--byteon-silver-light', '#f4f4f6')), 2.4); key.position.set(5, 8, 6); scene.add(key);
    const rim = new THREE.DirectionalLight(new THREE.Color(token('--byteon-silver', '#c9c9d1')), 1.4); rim.position.set(-6, -2, -4); scene.add(rim);
    const group = new THREE.Group(); scene.add(group);
    const N = 5, gap = 0.42, size = 0.34;
    const geo = new THREE.BoxGeometry(size, size, size);
    const shadeTokens = ['--byteon-silver-light', '--byteon-silver', '--byteon-silver-mid', '--byteon-silver-dark', '--byteon-gradient-mid'];
    const shades = shadeTokens.map((n) => new THREE.Color(token(n, '#c9c9d1')));
    const cubes: { mesh: THREE.Mesh; home: THREE.Vector3; seed: number }[] = [];
    for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) for (let z = 0; z < N; z++) {
      if (x > 0 && x < N - 1 && y > 0 && y < N - 1 && z > 0 && z < N - 1) continue; // hollow shell
      const mat = new THREE.MeshStandardMaterial({ color: shades[(x + y * 2 + z * 3) % shades.length].clone(), metalness: 0.85, roughness: 0.32 });
      const mesh = new THREE.Mesh(geo, mat);
      const home = new THREE.Vector3((x - (N - 1) / 2) * gap, (y - (N - 1) / 2) * gap, (z - (N - 1) / 2) * gap);
      mesh.position.copy(home).multiplyScalar(2.6); // start exploded, assemble in
      group.add(mesh); cubes.push({ mesh, home, seed: Math.random() * Math.PI * 2 });
    }
    let mx = 0, my = 0, raf = 0, visible = true;
    const onPointer = (e: PointerEvent) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
    window.addEventListener("pointermove", onPointer, { passive: true });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.02 });
    io.observe(el);
    const resize = () => { const w = el.clientWidth || 1, h = el.clientHeight || 1; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    resize(); window.addEventListener("resize", resize);
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      const assemble = Math.min(1, t / 2.2), ease = 1 - Math.pow(1 - assemble, 3);
      for (const c of cubes) {
        const spread = 1 + (1 - ease) * 1.6 + Math.sin(t * 1.4 + c.seed) * 0.035;
        c.mesh.position.copy(c.home).multiplyScalar(spread);
        c.mesh.rotation.set(Math.sin(t * 0.6 + c.seed) * 0.12, Math.cos(t * 0.5 + c.seed) * 0.12, 0);
      }
      const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      group.rotation.y = t * 0.22 + mx * 0.55 + scroll * 1.6;
      group.rotation.x = Math.sin(t * 0.3) * 0.16 + my * 0.35 - scroll * 0.5;
      group.position.y = Math.sin(t * 0.9) * 0.08;
      renderer.render(scene, camera);
    };
    const onTheme = () => {
      const c = getComputedStyle(document.documentElement);
      const cols = shadeTokens.map((n) => new THREE.Color(c.getPropertyValue(n).trim() || '#c9c9d1'));
      cubes.forEach((cube, i) => {
        const mat = cube.mesh.material as THREE.MeshStandardMaterial;
        mat.color.copy(cols[i % cols.length]);
      });
    };
    window.addEventListener('byteon:theme', onTheme);
    tick();
    return () => { cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener("pointermove", onPointer); window.removeEventListener("resize", resize); window.removeEventListener('byteon:theme', onTheme);
      renderer.dispose(); geo.dispose(); el.removeChild(renderer.domElement); };
  }, []);
  return <div ref={mount} aria-hidden="true" className="h-full w-full [&>canvas]:block" />;
}
