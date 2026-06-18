'use client';

import { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT_DESKTOP = 400;
const PARTICLE_COUNT_MOBILE = 150;

function Particles({ count }: { count: number }) {
  const meshRef = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const { positions, sizes, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;

      sizes[i] = Math.random() * 2 + 0.5;

      const isOrange = Math.random() > 0.4;
      colors[i * 3] = isOrange ? 0.91 : 1.0;
      colors[i * 3 + 1] = isOrange ? 0.48 : 1.0;
      colors[i * 3 + 2] = isOrange ? 0.23 : 1.0;
    }

    return { positions, sizes, colors };
  }, [count]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 0.3;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(({ clock, camera }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const pos = meshRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3 + 1] += Math.sin(t * 0.3 + i * 0.1) * 0.0008;
      pos[i3] += Math.cos(t * 0.2 + i * 0.05) * 0.0005;
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
    meshRef.current.rotation.y = Math.sin(t * 0.05) * 0.05;

    camera.position.x += (mouse.current.x - camera.position.x) * 0.02;
    camera.position.y += (mouse.current.y - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry key={count}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function ResponsiveDPR() {
  const { gl } = useThree();
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    gl.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
  }, [gl]);
  return null;
}

export function CinematicLayer() {
  const [count, setCount] = useState(PARTICLE_COUNT_DESKTOP);

  useEffect(() => {
    const updateCount = () => {
      setCount(window.innerWidth < 768 ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT_DESKTOP);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
      >
        <ResponsiveDPR />
        <Particles count={count} />
      </Canvas>
    </div>
  );
}
