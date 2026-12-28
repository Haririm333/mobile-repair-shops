'use client';

import React from 'react';
import * as THREE from 'three';
import { Environment, Lightformer } from '@react-three/drei';

/**
 * Bright, neutral studio lighting rig calibrated for light UI surfaces (#F8FAFC / #FFFFFF).
 * Includes a soft all-around neutral studio room inside the procedural Environment
 * so brushed silver titanium edges reflect evenly without dark gaps.
 */
export function StudioLighting() {
  return (
    <>
      <ambientLight intensity={0.8} color="#FFFFFF" />

      {/* Bright studio key light */}
      <directionalLight
        position={[4.5, 7, 6.5]}
        intensity={2.2}
        color="#FFFFFF"
      />

      {/* Soft neutral left/front fill light */}
      <directionalLight
        position={[-5.5, 2.5, 5.5]}
        intensity={1.65}
        color="#F8FAFC"
      />

      {/* Subtle neutral rim light */}
      <directionalLight
        position={[-3.5, 3.5, -5.5]}
        intensity={1.35}
        color="#FFFFFF"
      />

      {/* Clean studio lower bounce */}
      <pointLight
        position={[2.5, -2.5, 4]}
        intensity={0.55}
        distance={14}
        color="#E2E8F0"
      />

      <Environment resolution={128}>
        {/* Continuous soft studio backdrop sphere so metallic edges never reflect black void */}
        <mesh scale={30}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color="#CBD5E1" side={THREE.BackSide} />
        </mesh>

        <Lightformer
          form="rect"
          intensity={2.6}
          color="#FFFFFF"
          position={[0, 5, 3]}
          scale={[8, 3, 1]}
          rotation={[Math.PI / 2.6, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.3}
          color="#F8FAFC"
          position={[-5, 0.5, 2.5]}
          scale={[3, 7, 1]}
          rotation={[0, Math.PI / 2.3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#F1F5F9"
          position={[5, -0.5, 2]}
          scale={[3, 6.5, 1]}
          rotation={[0, -Math.PI / 2.4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#F8FAFC"
          position={[0, 1, -5]}
          scale={[6, 5, 1]}
          rotation={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}
