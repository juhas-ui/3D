import React, { createContext, useContext, useState } from 'react';

const StudioContext = createContext();

export function StudioProvider({ children }) {
  const [currentPage, setCurrentPage] = useState('home');
  
  // Clean default garment configuration
  const [garmentConfig, setGarmentConfig] = useState({
    modelPath: '/models/hoodie.glb', // ✅ FIXED: Points directly to public/models/hoodie.glb
    wireframe: false,
    stressMap: false,
    parts: {
      front: { color: '#ffffff' },
      sleeves: { color: '#ffffff' },
      hood: { color: '#ffffff' }
    }
  });

  const value = {
    currentPage,
    setCurrentPage,
    garmentConfig,
    setGarmentConfig,
  };

  return (
    <StudioContext.Provider value={value}>
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const context = useContext(StudioContext);
  if (!context) {
    throw new Error('useStudio must be used within a StudioProvider');
  }
  return context;
}