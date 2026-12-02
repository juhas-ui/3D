import React from 'react';

export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight
        position={[3, 8, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight position={[-4, 4, -4]} intensity={0.6} />
      <directionalLight position={[0, -2, 3]} intensity={0.3} />
    </>
  );
}