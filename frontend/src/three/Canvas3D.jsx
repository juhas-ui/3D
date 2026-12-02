import React, { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Center, Html, Environment, ContactShadows } from '@react-three/drei';
import Garment from './Garment';

class ModelErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <Html center>
          <div style={{ background: '#ef4444', color: '#fff', padding: '12px 18px', borderRadius: '8px', textAlign: 'center', fontFamily: 'sans-serif' }}>
            ⚠️ 3D Model file missing or invalid.
          </div>
        </Html>
      );
    }
    return this.props.children;
  }
}

function Loader() {
  return (
    <Html center>
      <div style={{ background: '#ffffff', padding: '10px 18px', borderRadius: '20px', fontWeight: '600', color: '#7c3aed', boxShadow: '0 4px 14px rgba(0,0,0,0.1)' }}>
        Loading Real 3D Garment...
      </div>
    </Html>
  );
}

export default function Canvas3D({ garmentConfig }) {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '500px' }}>
      <Canvas camera={{ position: [0, 0, 2.8], fov: 45 }}>
        <color attach="background" args={['#e5e5e5']} />
        
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 5, 4]} intensity={1.2} />
        <Environment preset="city" />

        <Suspense fallback={<Loader />}>
          <Center position={[0, 0, 0]}>
            <ModelErrorBoundary>
              <Garment
                modelPath={garmentConfig?.modelPath}
                wireframe={garmentConfig?.wireframe}
                stressMap={garmentConfig?.stressMap}
              />
            </ModelErrorBoundary>
          </Center>
        </Suspense>

        <ContactShadows position={[0, -1.2, 0]} opacity={0.4} scale={5} blur={2.5} far={4} />
        <OrbitControls makeDefault enablePan enableZoom rotateSpeed={0.6} minDistance={1.2} maxDistance={5} />
      </Canvas>
    </div>
  );
}