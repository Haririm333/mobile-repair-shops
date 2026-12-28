'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import type { ExplodedComponentItem } from '@/data/site-config';
import { createScreenDisplayTexture } from './screenTexture';

export type ExplodedPartId = ExplodedComponentItem['id'];

interface PhoneModelProps {
  /** Target separation factor: 0 = assembled, 1 = fully exploded */
  targetExplode?: number;
  /** Optional scroll-driven separation ref (0..1) updated by GSAP ScrollTrigger */
  scrollExplodeRef?: React.RefObject<number | null>;
  /** Currently highlighted module in Exploded view */
  activePartId?: ExplodedPartId | null;
  /** Mode adjusts resting pose and idle motion */
  mode: 'hero' | 'exploded';
  /** Respect user reduced-motion preference */
  reducedMotion?: boolean;
  /** Normalized desktop pointer coords for subtle Hero cursor tilt */
  pointerTargetRef?: React.RefObject<{ x: number; y: number }>;
  /** Click callback when a user taps a 3D component */
  onSelectPart?: (id: ExplodedPartId) => void;
  /** Optional callback invoked after the 3D canvas has mounted and framed */
  onReady?: () => void;
}

const PART_BASE_Z: Record<ExplodedPartId, number> = {
  screen: 0.084,
  battery: 0.012,
  motherboard: 0.0,
  camera: -0.048,
  'back-cover': -0.084,
};

// Symmetric Z separation centered cleanly around origin (0)
const PART_EXPLODE_Z: Record<ExplodedPartId, number> = {
  screen: 1.24,
  battery: 0.62,
  motherboard: 0.0,
  camera: -0.62,
  'back-cover': -1.24,
};

// Subtle symmetric Y stagger so internal modules remain unobscured
const PART_EXPLODE_Y: Record<ExplodedPartId, number> = {
  screen: 0.08,
  battery: 0.04,
  motherboard: 0.0,
  camera: -0.04,
  'back-cover': -0.08,
};

function createRoundedRectPath(
  width: number,
  height: number,
  radius: number
): THREE.Path {
  const path = new THREE.Path();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  path.moveTo(-hw + r, -hh);
  path.lineTo(hw - r, -hh);
  path.quadraticCurveTo(hw, -hh, hw, -hh + r);
  path.lineTo(hw, hh - r);
  path.quadraticCurveTo(hw, hh, hw - r, hh);
  path.lineTo(-hw + r, hh);
  path.quadraticCurveTo(-hw, hh, -hw, hh - r);
  path.lineTo(-hw, -hh + r);
  path.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return path;
}

function createRoundedRectShape(
  width: number,
  height: number,
  radius: number
): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

/**
 * Creates a continuous, bevelled brushed-titanium outer chassis frame with an open
 * interior cavity so assembled and exploded states share realistic edge contours.
 */
function createChassisFrameGeometry(): THREE.ExtrudeGeometry {
  const outer = createRoundedRectShape(1.58, 3.32, 0.21);
  const innerHole = createRoundedRectPath(1.48, 3.22, 0.16);
  outer.holes.push(innerHole);

  const depth = 0.132;
  const geom = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.014,
    bevelSegments: 5,
    curveSegments: 24,
  });
  geom.translate(0, 0, -depth / 2);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Creates a rounded-corner flat plate with crisp planar Z faces (no Z-bevel inflation)
 * so thin stacked layers (bezel, display, glass, camera pill, back cover) never z-fight.
 */
function createFlatRoundedPlateGeometry(
  width: number,
  height: number,
  radius: number,
  depth: number
): THREE.ExtrudeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 24,
  });
  geom.translate(0, 0, -depth / 2);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Creates a rounded-corner OLED display plane with normalized [0..1] UV coordinates
 * so the programmatic CanvasTexture maps edge-to-edge without distortion.
 */
function createRoundedDisplayGeometry(
  width: number,
  height: number,
  radius: number
): THREE.ShapeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geom = new THREE.ShapeGeometry(shape, 24);
  const pos = geom.attributes.position;
  const uv = geom.attributes.uv;

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, (x + width / 2) / width, (y + height / 2) / height);
  }
  uv.needsUpdate = true;
  return geom;
}

export function PhoneModel({
  targetExplode = 0,
  scrollExplodeRef,
  activePartId = null,
  mode,
  reducedMotion = false,
  pointerTargetRef,
  onSelectPart,
  onReady,
}: PhoneModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const rotatedGroupRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Group>(null);
  const batteryRef = useRef<THREE.Group>(null);
  const motherboardRef = useRef<THREE.Group>(null);
  const cameraRef = useRef<THREE.Group>(null);
  const backCoverRef = useRef<THREE.Group>(null);

  const explodeProgressRef = useRef(targetExplode);
  const readyNotifiedRef = useRef(false);
  const lastFramedSizeRef = useRef({ w: 0, h: 0 });
  const explodedBoundsRef = useRef<{ w: number; h: number; d: number } | null>(
    null
  );

  // Reusable math temporaries so zero objects are allocated inside useFrame
  const combinedBoxRef = useRef(new THREE.Box3());
  const partBoxRef = useRef(new THREE.Box3());
  const centerVecRef = useRef(new THREE.Vector3());
  const sizeVecRef = useRef(new THREE.Vector3());

  const { viewport, size, invalidate, gl } = useThree();

  // Reusable procedural geometries & screen CanvasTexture with explicit disposal
  const frameGeo = useMemo(() => createChassisFrameGeometry(), []);
  const bezelGeo = useMemo(
    () => createFlatRoundedPlateGeometry(1.50, 3.24, 0.172, 0.020),
    []
  );
  const glassGeo = useMemo(
    () => createFlatRoundedPlateGeometry(1.50, 3.24, 0.172, 0.004),
    []
  );
  const pillGeo = useMemo(
    () => createFlatRoundedPlateGeometry(0.30, 0.078, 0.039, 0.004),
    []
  );
  const backPlateGeo = useMemo(
    () => createFlatRoundedPlateGeometry(1.51, 3.25, 0.172, 0.024),
    []
  );
  const displayGeo = useMemo(
    () => createRoundedDisplayGeometry(1.41, 3.15, 0.142),
    []
  );
  const screenTexture = useMemo(() => {
    const maxAniso = gl.capabilities?.getMaxAnisotropy?.() ?? 8;
    return createScreenDisplayTexture(Math.min(16, maxAniso));
  }, [gl]);

  useEffect(() => {
    return () => {
      frameGeo.dispose();
      bezelGeo.dispose();
      glassGeo.dispose();
      pillGeo.dispose();
      backPlateGeo.dispose();
      displayGeo.dispose();
    };
  }, [frameGeo, bezelGeo, glassGeo, pillGeo, backPlateGeo, displayGeo]);

  useEffect(() => {
    return () => {
      screenTexture?.dispose();
    };
  }, [screenTexture]);

  // Hero keeps its existing responsive scaling; Exploded mode uses exact unit scale + camera distance fitting
  const heroScale = useMemo(() => {
    if (mode !== 'hero') return 1;
    return Math.min(viewport.width / 2.45, viewport.height / 4.15, 1.04);
  }, [mode, viewport.width, viewport.height]);

  // Trigger a frame render when canvas dimensions change (important when frameloop="demand")
  useEffect(() => {
    if (mode !== 'exploded') return;
    if (size.width > 0 && size.height > 0) {
      invalidate();
    }
    if (!readyNotifiedRef.current && size.width > 0 && size.height > 0) {
      readyNotifiedRef.current = true;
      onReady?.();
    }
  }, [mode, size.width, size.height, invalidate, onReady]);

  const activeAccent = (partId: ExplodedPartId) =>
    mode === 'exploded' && activePartId === partId ? 0.055 : 0;

  useFrame((state, delta) => {
    const root = rootRef.current;
    const rotated = rotatedGroupRef.current;
    if (!root || !rotated) return;

    const partRefs: Array<[ExplodedPartId, THREE.Group | null]> = [
      ['screen', screenRef.current],
      ['battery', batteryRef.current],
      ['motherboard', motherboardRef.current],
      ['camera', cameraRef.current],
      ['back-cover', backCoverRef.current],
    ];

    // Measure max exploded bounds once and refit perspective camera whenever canvas size changes
    if (mode === 'exploded' && state.size.width > 0 && state.size.height > 0) {
      if (!explodedBoundsRef.current && partRefs.every(([, g]) => Boolean(g))) {
        const prevPos = root.position.clone();
        const prevRot = rotated.rotation.clone();
        const prevPartZ = partRefs.map(([, g]) => g!.position.z);
        const prevPartY = partRefs.map(([, g]) => g!.position.y);

        root.position.set(0, 0, 0);
        rotated.rotation.set(0.14, -0.58, 0);
        partRefs.forEach(([id, g]) => {
          g!.position.z = PART_EXPLODE_Z[id];
          g!.position.y = PART_EXPLODE_Y[id];
        });
        root.updateWorldMatrix(true, true);

        const box = combinedBoxRef.current.makeEmpty();
        const pb = partBoxRef.current;
        partRefs.forEach(([, g]) => {
          pb.setFromObject(g!);
          box.union(pb);
        });
        box.getSize(sizeVecRef.current);
        explodedBoundsRef.current = {
          w: sizeVecRef.current.x,
          h: sizeVecRef.current.y,
          d: sizeVecRef.current.z,
        };

        partRefs.forEach(([, g], idx) => {
          g!.position.z = prevPartZ[idx];
          g!.position.y = prevPartY[idx];
        });
        rotated.rotation.copy(prevRot);
        root.position.copy(prevPos);
        root.updateWorldMatrix(true, true);
      }

      const bounds = explodedBoundsRef.current;
      if (
        bounds &&
        (lastFramedSizeRef.current.w !== state.size.width ||
          lastFramedSizeRef.current.h !== state.size.height)
      ) {
        lastFramedSizeRef.current.w = state.size.width;
        lastFramedSizeRef.current.h = state.size.height;

        const persp = state.camera as THREE.PerspectiveCamera;
        const aspect = state.size.width / state.size.height;
        const fovRad = THREE.MathUtils.degToRad(persp.fov || 36);
        const tanHalfV = Math.tan(fovRad / 2);
        const tanHalfH = tanHalfV * aspect;
        const usableFraction = 0.7; // ~15% padding on all sides

        const distV = bounds.h / (2 * usableFraction * tanHalfV) + bounds.d / 2;
        const distH = bounds.w / (2 * usableFraction * tanHalfH) + bounds.d / 2;
        const distance = Math.max(distV, distH);

        persp.aspect = aspect;
        persp.position.set(0, 0, distance);
        persp.lookAt(0, 0, 0);
        persp.updateProjectionMatrix();
      }
    }

    const scrollDriven =
      !reducedMotion &&
      scrollExplodeRef?.current !== null &&
      scrollExplodeRef?.current !== undefined
        ? scrollExplodeRef.current
        : null;
    const desiredExplode = scrollDriven !== null ? scrollDriven : targetExplode;

    if (scrollDriven !== null) {
      explodeProgressRef.current = scrollDriven;
    } else {
      const smoothStep = reducedMotion ? 1 : Math.min(1, delta * 6.5);
      explodeProgressRef.current = THREE.MathUtils.lerp(
        explodeProgressRef.current,
        desiredExplode,
        smoothStep
      );
    }
    const p = explodeProgressRef.current;

    for (const [id, group] of partRefs) {
      if (!group) continue;
      const isSelected = mode === 'exploded' && activePartId === id;
      const focusLiftY = isSelected && p > 0.2 ? 0.05 : 0;
      group.position.z = THREE.MathUtils.lerp(
        PART_BASE_Z[id],
        PART_EXPLODE_Z[id],
        p
      );
      group.position.y = THREE.MathUtils.lerp(
        0,
        PART_EXPLODE_Y[id] + focusLiftY,
        p
      );
    }

    if (mode === 'hero') {
      if (reducedMotion) {
        root.position.set(0, 0, 0);
        rotated.rotation.set(0.08, -0.32, 0.03);
      } else {
        const t = state.clock.elapsedTime;
        const pointer = pointerTargetRef?.current ?? { x: 0, y: 0 };
        root.position.set(0, Math.sin(t * 1.1) * 0.065, 0);

        const baseRotY = -0.32 + Math.sin(t * 0.55) * 0.1;
        const baseRotX = 0.08 + Math.cos(t * 0.7) * 0.03;
        const targetRotY = baseRotY + pointer.x * 0.22;
        const targetRotX = baseRotX - pointer.y * 0.14;

        const rotLerp = Math.min(1, delta * 4.5);
        rotated.rotation.y = THREE.MathUtils.lerp(
          rotated.rotation.y,
          targetRotY,
          rotLerp
        );
        rotated.rotation.x = THREE.MathUtils.lerp(
          rotated.rotation.x,
          targetRotX,
          rotLerp
        );
        rotated.rotation.z = THREE.MathUtils.lerp(
          rotated.rotation.z,
          0.03,
          rotLerp
        );
      }
    } else {
      // Exploded view: smooth 3/4 product perspective, then center combined Box3 midpoint at (0,0,0)
      const targetRotY = THREE.MathUtils.lerp(-0.34, -0.58, p);
      const targetRotX = THREE.MathUtils.lerp(0.07, 0.14, p);

      if (reducedMotion) {
        rotated.rotation.set(targetRotX, targetRotY, 0);
      } else {
        const rotLerp = Math.min(1, delta * 6.5);
        rotated.rotation.y = THREE.MathUtils.lerp(
          rotated.rotation.y,
          targetRotY,
          rotLerp
        );
        rotated.rotation.x = THREE.MathUtils.lerp(
          rotated.rotation.x,
          targetRotX,
          rotLerp
        );
        rotated.rotation.z = 0;
      }

      // Compute combined world-space bounding box of all 5 components and apply inverse midpoint
      root.position.set(0, 0, 0);
      root.updateWorldMatrix(true, true);

      const box = combinedBoxRef.current.makeEmpty();
      const pb = partBoxRef.current;
      for (const [, group] of partRefs) {
        if (!group) continue;
        pb.setFromObject(group);
        box.union(pb);
      }
      box.getCenter(centerVecRef.current);
      root.position.set(
        -centerVecRef.current.x,
        -centerVecRef.current.y,
        -centerVecRef.current.z
      );
    }
  });

  const handleSelect =
    (id: ExplodedPartId) => (e: { stopPropagation: () => void }) => {
      if (mode !== 'exploded' || !onSelectPart) return;
      e.stopPropagation();
      onSelectPart(id);
    };

  return (
    <group ref={rootRef} position={[0, 0, 0]} scale={heroScale}>
      <group
        ref={rotatedGroupRef}
        rotation={mode === 'hero' ? [0.08, -0.32, 0.03] : [0.07, -0.34, 0]}
      >
      {/* 1. SCREEN ASSEMBLY */}
      <group
        ref={screenRef}
        position={[0, 0, PART_BASE_Z.screen]}
        onClick={handleSelect('screen')}
      >
        {/* Thin, Uniform Deep-Black OLED Bezel Housing */}
        <mesh geometry={bezelGeo}>
          <meshStandardMaterial
            color="#070A10"
            metalness={0.0}
            roughness={0.72}
            emissive="#FFFFFF"
            emissiveIntensity={activeAccent('screen')}
          />
        </mesh>

        {/* Illuminated Display Layer (Programmatic CanvasTexture UI) */}
        <mesh geometry={displayGeo} position={[0, 0, 0.0112]}>
          <meshStandardMaterial
            color="#5A6675"
            map={screenTexture ?? undefined}
            emissive="#FFFFFF"
            emissiveMap={screenTexture ?? undefined}
            emissiveIntensity={0.86}
            roughness={0.7}
            metalness={0.0}
          />
        </mesh>

        {/* Separate Glossy Protective Glass Layer */}
        <mesh geometry={glassGeo} position={[0, 0, 0.0155]}>
          <meshPhysicalMaterial
            color="#FFFFFF"
            transparent
            opacity={0.04}
            roughness={0.04}
            metalness={0}
            clearcoat={0.75}
            clearcoatRoughness={0.04}
            reflectivity={0.85}
            depthWrite={false}
          />
        </mesh>

        {/* Top Earpiece Speaker Slit */}
        <RoundedBox
          args={[0.26, 0.016, 0.004]}
          radius={0.004}
          smoothness={2}
          position={[0, 1.592, 0.012]}
        >
          <meshStandardMaterial color="#1E293B" roughness={0.5} />
        </RoundedBox>

        {/* Horizontally Oriented Pill Front Camera Cutout */}
        <mesh geometry={pillGeo} position={[0, 1.448, 0.0132]}>
          <meshStandardMaterial
            color="#05070B"
            metalness={0.08}
            roughness={0.28}
          />
        </mesh>
        {/* Front Camera Lens Ring & Dark Optical Glass */}
        <mesh position={[0.088, 1.448, 0.0148]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.024, 0.024, 0.003, 22]} />
          <meshStandardMaterial
            color="#1E293B"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0.088, 1.448, 0.0158]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.016, 0.016, 0.003, 20]} />
          <meshPhysicalMaterial
            color="#091324"
            metalness={0.2}
            roughness={0.05}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[-0.082, 1.448, 0.015]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.013, 0.013, 0.003, 16]} />
          <meshStandardMaterial color="#0F172A" roughness={0.3} />
        </mesh>

        {/* Rear Copper/Graphite Shielding & Digitizer Flex Ribbon (visible when exploded) */}
        <RoundedBox
          args={[1.28, 2.88, 0.004]}
          radius={0.1}
          smoothness={2}
          position={[0, 0, -0.0125]}
        >
          <meshStandardMaterial
            color="#475569"
            metalness={0.78}
            roughness={0.32}
          />
        </RoundedBox>
        <RoundedBox
          args={[0.18, 0.44, 0.007]}
          radius={0.01}
          smoothness={2}
          position={[0.4, -0.52, -0.016]}
        >
          <meshStandardMaterial
            color="#C99A3B"
            metalness={0.75}
            roughness={0.28}
          />
        </RoundedBox>
      </group>

      {/* 2. BATTERY CELL */}
      <group
        ref={batteryRef}
        position={[0, 0, PART_BASE_Z.battery]}
        onClick={handleSelect('battery')}
      >
        {/* Brushed Neutral Metallic Cell Pouch */}
        <RoundedBox
          args={[0.92, 1.64, 0.056]}
          radius={0.04}
          smoothness={3}
          position={[-0.14, -0.34, 0]}
        >
          <meshStandardMaterial
            color="#9AA6B4"
            metalness={0.72}
            roughness={0.3}
            emissive="#FFFFFF"
            emissiveIntensity={activeAccent('battery')}
          />
        </RoundedBox>

        {/* Matte Charcoal Manufacturing Specification Label */}
        <RoundedBox
          args={[0.7, 0.96, 0.006]}
          radius={0.02}
          smoothness={2}
          position={[-0.14, -0.36, 0.03]}
        >
          <meshStandardMaterial
            color="#334155"
            roughness={0.55}
            metalness={0.2}
          />
        </RoundedBox>

        {/* Crisp Silver Spec Markings */}
        <RoundedBox
          args={[0.52, 0.055, 0.004]}
          radius={0.01}
          smoothness={2}
          position={[-0.14, -0.04, 0.034]}
        >
          <meshStandardMaterial
            color="#E2E8F0"
            metalness={0.5}
            roughness={0.35}
          />
        </RoundedBox>
        <RoundedBox
          args={[0.38, 0.036, 0.004]}
          radius={0.01}
          smoothness={2}
          position={[-0.21, -0.15, 0.034]}
        >
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.4}
            roughness={0.4}
          />
        </RoundedBox>

        {/* Kapton Insulation Collar at Top of Cell */}
        <RoundedBox
          args={[0.88, 0.13, 0.06]}
          radius={0.02}
          smoothness={2}
          position={[-0.14, 0.44, 0]}
        >
          <meshStandardMaterial
            color="#C49238"
            metalness={0.45}
            roughness={0.32}
          />
        </RoundedBox>

        {/* FPC Battery Connector Ribbon & Gold Plug */}
        <RoundedBox
          args={[0.24, 0.14, 0.014]}
          radius={0.012}
          smoothness={2}
          position={[0.36, 0.3, 0]}
        >
          <meshStandardMaterial
            color="#334155"
            metalness={0.5}
            roughness={0.4}
          />
        </RoundedBox>
        <RoundedBox
          args={[0.12, 0.09, 0.018]}
          radius={0.01}
          smoothness={2}
          position={[0.45, 0.3, 0]}
        >
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.9}
            roughness={0.22}
          />
        </RoundedBox>
      </group>

      {/* 3. MOTHERBOARD & BRUSHED SILVER TITANIUM FRAME */}
      <group
        ref={motherboardRef}
        position={[0, 0, PART_BASE_Z.motherboard]}
        onClick={handleSelect('motherboard')}
      >
        {/* Continuous Extruded Bevelled Titanium Chassis Frame */}
        <mesh geometry={frameGeo}>
          <meshStandardMaterial
            color="#A9B5C2"
            metalness={0.9}
            roughness={0.21}
          />
        </mesh>

        {/* Subtle Antenna Band Splits on Side Rails */}
        {[
          [-0.8, 1.24],
          [0.8, 1.24],
          [-0.8, -1.24],
          [0.8, -1.24],
        ].map(([ax, ay], idx) => (
          <RoundedBox
            key={idx}
            args={[0.016, 0.036, 0.138]}
            radius={0.005}
            smoothness={2}
            position={[ax, ay, 0]}
          >
            <meshStandardMaterial color="#64748B" roughness={0.45} />
          </RoundedBox>
        ))}

        {/* Slim Machined Side Buttons Following Frame Contours */}
        {/* Action / Mute Pill */}
        <RoundedBox
          args={[0.026, 0.12, 0.044]}
          radius={0.012}
          smoothness={3}
          position={[-0.806, 1.0, 0]}
        >
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.92}
            roughness={0.18}
          />
        </RoundedBox>
        {/* Volume Up */}
        <RoundedBox
          args={[0.028, 0.22, 0.048]}
          radius={0.013}
          smoothness={3}
          position={[-0.808, 0.72, 0]}
        >
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.92}
            roughness={0.18}
          />
        </RoundedBox>
        {/* Volume Down */}
        <RoundedBox
          args={[0.028, 0.22, 0.048]}
          radius={0.013}
          smoothness={3}
          position={[-0.808, 0.42, 0]}
        >
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.92}
            roughness={0.18}
          />
        </RoundedBox>
        {/* Power Button */}
        <RoundedBox
          args={[0.028, 0.34, 0.048]}
          radius={0.013}
          smoothness={3}
          position={[0.808, 0.56, 0]}
        >
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.92}
            roughness={0.18}
          />
        </RoundedBox>

        {/* Bottom USB-C Port & Speaker/Microphone Openings */}
        <RoundedBox
          args={[0.28, 0.09, 0.068]}
          radius={0.02}
          smoothness={2}
          position={[0, -1.615, 0]}
        >
          <meshStandardMaterial
            color="#64748B"
            metalness={0.82}
            roughness={0.28}
          />
        </RoundedBox>
        {/* Recessed USB-C Opening */}
        <RoundedBox
          args={[0.22, 0.022, 0.056]}
          radius={0.01}
          smoothness={2}
          position={[0, -1.668, 0]}
        >
          <meshStandardMaterial color="#0F172A" roughness={0.5} />
        </RoundedBox>
        {/* Internal USB-C Contact Tongue */}
        <RoundedBox
          args={[0.14, 0.016, 0.014]}
          radius={0.004}
          smoothness={2}
          position={[0, -1.666, 0]}
        >
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.85}
            roughness={0.25}
          />
        </RoundedBox>
        {/* Bottom Microphone & Speaker Perforations */}
        {[-0.42, -0.35, -0.28, 0.26, 0.33, 0.4, 0.47, 0.54].map((hx, idx) => (
          <mesh key={idx} position={[hx, -1.674, 0]}>
            <cylinderGeometry args={[0.013, 0.013, 0.01, 12]} />
            <meshStandardMaterial color="#1E293B" roughness={0.6} />
          </mesh>
        ))}

        {/* Upper Logic Board PCB (Dark Graphite PCB) */}
        <RoundedBox
          args={[1.26, 0.86, 0.024]}
          radius={0.03}
          smoothness={2}
          position={[0.04, 1.02, -0.01]}
        >
          <meshStandardMaterial
            color="#26313E"
            metalness={0.18}
            roughness={0.52}
            emissive="#FFFFFF"
            emissiveIntensity={activeAccent('motherboard')}
          />
        </RoundedBox>

        {/* Vertical Logic Board Arm */}
        <RoundedBox
          args={[0.31, 1.54, 0.024]}
          radius={0.025}
          smoothness={2}
          position={[0.51, -0.1, -0.01]}
        >
          <meshStandardMaterial
            color="#26313E"
            metalness={0.18}
            roughness={0.52}
            emissive="#FFFFFF"
            emissiveIntensity={activeAccent('motherboard')}
          />
        </RoundedBox>

        {/* Brushed Nickel-Silver EMI Shield Cans */}
        <RoundedBox
          args={[0.48, 0.44, 0.024]}
          radius={0.015}
          smoothness={2}
          position={[0.16, 1.04, 0.012]}
        >
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.92}
            roughness={0.2}
          />
        </RoundedBox>
        <RoundedBox
          args={[0.23, 0.42, 0.02]}
          radius={0.015}
          smoothness={2}
          position={[0.51, 0.14, 0.011]}
        >
          <meshStandardMaterial
            color="#B8C4D0"
            metalness={0.88}
            roughness={0.24}
          />
        </RoundedBox>

        {/* Matte Silicon IC Package & SMD Component Array */}
        <RoundedBox
          args={[0.25, 0.23, 0.015]}
          radius={0.01}
          smoothness={2}
          position={[-0.35, 1.15, 0.008]}
        >
          <meshStandardMaterial color="#111827" roughness={0.55} />
        </RoundedBox>
        <RoundedBox
          args={[0.12, 0.05, 0.012]}
          radius={0.006}
          smoothness={2}
          position={[0.51, 0.56, 0.008]}
        >
          <meshStandardMaterial
            color="#CBD5E1"
            metalness={0.85}
            roughness={0.25}
          />
        </RoundedBox>

        {/* Gold B2B Connectors */}
        <RoundedBox
          args={[0.18, 0.08, 0.014]}
          radius={0.01}
          smoothness={2}
          position={[-0.25, 0.85, 0.008]}
        >
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.92}
            roughness={0.2}
          />
        </RoundedBox>
        <RoundedBox
          args={[0.16, 0.1, 0.014]}
          radius={0.01}
          smoothness={2}
          position={[0.51, -0.7, 0.008]}
        >
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.92}
            roughness={0.2}
          />
        </RoundedBox>
      </group>

      {/* 4. CAMERA OPTICAL MODULE */}
      <group
        ref={cameraRef}
        position={[0, 0, PART_BASE_Z.camera]}
        onClick={handleSelect('camera')}
      >
        <group position={[-0.32, 1.06, 0]}>
          {/* Machined Graphite Camera Module Bracket */}
          <RoundedBox args={[0.64, 0.7, 0.064]} radius={0.08} smoothness={4}>
            <meshStandardMaterial
              color="#475569"
              metalness={0.8}
              roughness={0.26}
              emissive="#FFFFFF"
              emissiveIntensity={activeAccent('camera')}
            />
          </RoundedBox>

          {/* Three Separated Multi-Depth Optical Lenses */}
          {[
            [-0.14, 0.16],
            [-0.14, -0.16],
            [0.14, 0.0],
          ].map(([lx, ly], idx) => (
            <group key={idx} position={[lx, ly, -0.034]}>
              {/* Outer Brushed Silver Metallic Ring */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.122, 0.122, 0.038, 32]} />
                <meshStandardMaterial
                  color="#CBD5E1"
                  metalness={0.94}
                  roughness={0.16}
                />
              </mesh>
              {/* Recessed Matte Black Aperture Baffle */}
              <mesh position={[0, 0, -0.011]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.092, 0.092, 0.022, 28]} />
                <meshStandardMaterial color="#0A0F18" roughness={0.65} />
              </mesh>
              {/* Dark Optical Glass Lens */}
              <mesh position={[0, 0, -0.019]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.07, 0.07, 0.014, 24]} />
                <meshPhysicalMaterial
                  color="#070E1A"
                  metalness={0.18}
                  roughness={0.04}
                  clearcoat={1}
                  clearcoatRoughness={0.04}
                  reflectivity={1}
                />
              </mesh>
              {/* Inner Optical Sensor Element */}
              <mesh position={[0, 0, -0.024]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.028, 0.028, 0.005, 18]} />
                <meshStandardMaterial
                  color="#1E3A8A"
                  metalness={0.75}
                  roughness={0.12}
                />
              </mesh>
            </group>
          ))}

          {/* Dual-Tone LED Flash */}
          <mesh position={[0.15, 0.21, -0.034]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.014, 18]} />
            <meshStandardMaterial
              color="#FEF3C7"
              emissive="#FDE68A"
              emissiveIntensity={0.12}
              roughness={0.22}
            />
          </mesh>
        </group>
      </group>

      {/* 5. BACK COVER ENCLOSURE */}
      <group
        ref={backCoverRef}
        position={[0, 0, PART_BASE_Z['back-cover']]}
        onClick={handleSelect('back-cover')}
      >
        {/* Premium Satin Silver Rear Glass */}
        <mesh geometry={backPlateGeo}>
          <meshPhysicalMaterial
            color="#B8C3CF"
            metalness={0.36}
            roughness={0.22}
            clearcoat={0.88}
            clearcoatRoughness={0.12}
            emissive="#FFFFFF"
            emissiveIntensity={activeAccent('back-cover')}
          />
        </mesh>

        {/* Precision Brushed Silver Camera Housing Bezel */}
        <RoundedBox
          args={[0.7, 0.76, 0.022]}
          radius={0.1}
          smoothness={4}
          position={[-0.32, 1.06, -0.016]}
        >
          <meshStandardMaterial
            color="#94A3B8"
            metalness={0.88}
            roughness={0.2}
          />
        </RoundedBox>

        {/* Inner Copper Wireless Charging Coil & Graphite Thermal Pad */}
        <mesh position={[0, -0.1, 0.015]}>
          <ringGeometry args={[0.37, 0.47, 40]} />
          <meshStandardMaterial
            color="#B87333"
            metalness={0.88}
            roughness={0.26}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, -0.1, 0.014]}>
          <circleGeometry args={[0.34, 32]} />
          <meshStandardMaterial
            color="#334155"
            roughness={0.55}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
      </group>
    </group>
  );
}
