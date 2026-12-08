import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

export function Hero3DCanvas() {
  const mountRef = useRef(null);
  const prefersReducedMotion = useReducedMotionPref();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || prefersReducedMotion) return undefined;

    let renderer;
    let frameId;

    try {
      const width = container.clientWidth || 380;
      const height = container.clientHeight || 380;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 5.4;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      // Core wireframe icosahedron
      const icoGeo = new THREE.IcosahedronGeometry(1.45, 1);
      const icoMat = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        wireframe: true,
        transparent: true,
        opacity: 0.48,
      });
      const icosahedron = new THREE.Mesh(icoGeo, icoMat);
      group.add(icosahedron);

      // Inner solid glowing core
      const coreGeo = new THREE.OctahedronGeometry(0.75, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        emissive: 0x3b82f6,
        emissiveIntensity: 0.55,
        roughness: 0.25,
        metalness: 0.7,
      });
      const innerCore = new THREE.Mesh(coreGeo, coreMat);
      group.add(innerCore);

      // Orbital ring
      const torusGeo = new THREE.TorusGeometry(2.05, 0.028, 16, 100);
      const torusMat = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.65,
      });
      const ring = new THREE.Mesh(torusGeo, torusMat);
      ring.rotation.x = Math.PI / 3;
      ring.rotation.y = Math.PI / 6;
      group.add(ring);

      // Lights
      const ambient = new THREE.AmbientLight(0xffffff, 0.8);
      scene.add(ambient);
      const pointLight = new THREE.PointLight(0x22d3ee, 2.2, 20);
      pointLight.position.set(3, 3, 4);
      scene.add(pointLight);

      let targetX = 0;
      let targetY = 0;

      const onPointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetX = nx * 0.35;
        targetY = ny * 0.35;
      };

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || 380;
        const h = container.clientHeight || 380;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize);

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        icosahedron.rotation.y += 0.004;
        icosahedron.rotation.x += 0.002;
        innerCore.rotation.y -= 0.007;
        ring.rotation.z += 0.005;

        group.rotation.y += (targetX - group.rotation.y) * 0.05;
        group.rotation.x += (targetY - group.rotation.x) * 0.05;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        if (frameId) cancelAnimationFrame(frameId);
        icoGeo.dispose();
        icoMat.dispose();
        coreGeo.dispose();
        coreMat.dispose();
        torusGeo.dispose();
        torusMat.dispose();
        renderer.dispose();
      };
    } catch {
      setWebglFailed(true);
      return undefined;
    }
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || webglFailed) {
    return (
      <div className="flex h-64 w-64 items-center justify-center rounded-full border border-blue-500/30 bg-gradient-to-br from-blue-500/15 via-purple-500/15 to-cyan-500/15 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
        <div className="flex h-40 w-40 items-center justify-center rounded-full border border-cyan-400/40 bg-navy-900/80">
          <span className="font-mono text-2xl font-bold text-gradient">{'<Java />'}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D developer geometric core"
      className="h-64 w-64 sm:h-72 sm:w-72"
    />
  );
}
