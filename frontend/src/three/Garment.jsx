import React, { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { createGraphicTexture } from './GraphicTexture';

const DEFAULT_MODEL = '/models/hoodie.glb';

export default function Garment({ modelPath, wireframe, stressMap }) {
  // 1. Force valid path (ignores invalid assets path if passed from parent)
  const validPath = (modelPath && !modelPath.includes('/assets/models/')) 
    ? modelPath 
    : DEFAULT_MODEL;

  // 2. Load GLTF Scene
  const { scene } = useGLTF(validPath);

  // 3. Create Graphic Texture
  const graphicTexture = useMemo(() => createGraphicTexture(), []);

  // 4. Traverse & Configure Geometry/Materials Safely
  const clonedScene = useMemo(() => {
    if (!scene) return null;

    const clone = scene.clone(true);

    // Auto-fit inside view boundary
    const box = new THREE.Box3().setFromObject(clone);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    clone.position.sub(center);
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0) {
      const scale = 2.0 / maxDim;
      clone.scale.set(scale, scale, scale);
    }

    // Process Meshes safely
    clone.traverse((child) => {
      if (child.isMesh) {
        // Clone material so we don't pollute global cache
        child.material = child.material.clone();
        child.material.side = THREE.DoubleSide;
        child.material.wireframe = !!wireframe;

        if (stressMap) {
          child.material = new THREE.MeshStandardMaterial({
            color: '#ef4444',
            wireframe: !!wireframe,
            roughness: 0.5,
            side: THREE.DoubleSide
          });
        } else if (graphicTexture) {
          child.material.map = graphicTexture;
          child.material.needsUpdate = true;
        }
      }
    });

    return clone;
  }, [scene, graphicTexture, wireframe, stressMap]);

  return clonedScene ? <primitive object={clonedScene} /> : null;
}

// Preload the target file path
useGLTF.preload(DEFAULT_MODEL);