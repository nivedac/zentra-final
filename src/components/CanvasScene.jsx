import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

function Orb({ sceneState, reducedMotion }) {
  const groupRef = useRef(null);
  const shellRef = useRef(null);
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.15, 12), []);
  const coreMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#f1dfcf',
        roughness: 0.22,
        metalness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        emissive: '#C87740',
        emissiveIntensity: 0.12,
      }),
    [],
  );

  useFrame((state) => {
    if (!groupRef.current) return;

    const t = state.clock.elapsedTime;
    const floatOffset = reducedMotion ? 0 : Math.sin(t * 1.2) * 0.14;
    const driftOffset = reducedMotion ? 0 : Math.cos(t * 0.7) * 0.06;
    const idleY = reducedMotion ? 0 : t * 0.15;

    groupRef.current.position.set(
      sceneState.current.x + driftOffset,
      sceneState.current.y + floatOffset,
      sceneState.current.z,
    );
    groupRef.current.rotation.set(
      sceneState.current.rotX + Math.sin(t * 0.45) * 0.04,
      sceneState.current.rotY + idleY,
      sceneState.current.rotZ + Math.cos(t * 0.55) * 0.03,
    );
    groupRef.current.scale.setScalar(sceneState.current.scale);

    const normalizedGlow = THREE.MathUtils.clamp((sceneState.current.glow - 1.15) / 0.7, 0, 1);
    coreMaterial.emissiveIntensity = 0.1 + normalizedGlow * 0.08;

    if (shellRef.current) {
      shellRef.current.material.opacity = 0.12 + sceneState.current.glow * 0.045;
      shellRef.current.rotation.y = -idleY * 0.55;
      shellRef.current.rotation.x = t * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry} material={coreMaterial} />
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.62, 4]} />
        <meshBasicMaterial color="#e7c7ae" transparent opacity={0.18} wireframe />
      </mesh>
      <mesh scale={0.52}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#fff5ea" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

function CameraRig({ sceneState, reducedMotion }) {
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera }) => {
    target.set(
      sceneState.current.cameraX,
      sceneState.current.cameraY,
      sceneState.current.cameraZ,
    );
    camera.position.lerp(target, reducedMotion ? 0.2 : 0.07);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function CanvasScene({ sceneState, reducedMotion }) {
  const [viewportScale, setViewportScale] = useState(() =>
    typeof window !== 'undefined' && window.innerHeight < 800 ? 0.82 : 1,
  );
  const glowRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const updateViewportScale = () => {
      setViewportScale(window.innerHeight < 800 ? 0.82 : 1);
    };

    updateViewportScale();
    window.addEventListener('resize', updateViewportScale);

    return () => window.removeEventListener('resize', updateViewportScale);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !glowRef.current) return undefined;

    let frameId = 0;

    const syncGlow = () => {
      if (!glowRef.current) return;
      const normalizedGlow = THREE.MathUtils.clamp((sceneState.current.glow - 1.15) / 0.7, 0, 1);
      const opacity = 0.3 + normalizedGlow * 0.18;
      const y = normalizedGlow * 30;
      const scale = 1 + normalizedGlow * 0.04;

      glowRef.current.style.opacity = opacity.toFixed(3);
      glowRef.current.style.transform = `translate3d(-50%, calc(-50% + ${y.toFixed(2)}px), 0) scale(${scale.toFixed(3)})`;

      frameId = window.requestAnimationFrame(syncGlow);
    };

    frameId = window.requestAnimationFrame(syncGlow);

    return () => window.cancelAnimationFrame(frameId);
  }, [sceneState]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{ transform: `scale(${viewportScale})`, transformOrigin: 'center center' }}
    >
      <div
        ref={glowRef}
        className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(200,119,64,0.42),rgba(200,119,64,0.10)_42%,transparent_72%)] blur-[90px]"
        style={{ opacity: 0.3, transform: 'translate3d(-50%, -50%, 0)' }}
      />
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.2, 6.5], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#2E1F26']} />
        <fog attach="fog" args={['#2E1F26', 9, 16]} />
        <ambientLight intensity={0.62} color="#C87740" />
        <directionalLight position={[4, 3, 5]} intensity={2.15} color="#f7eadf" />
        <directionalLight position={[-3, -2, 2]} intensity={0.48} color="#f1d4be" />
        <pointLight position={[0, 0, 3]} intensity={9.5} distance={8} color="#C87740" />
        <Environment preset="sunset" />
        <CameraRig sceneState={sceneState} reducedMotion={reducedMotion} />
        <Orb sceneState={sceneState} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
