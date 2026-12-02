import React from 'react';
import { StudioProvider, useStudio } from './context/StudioContext';
import Home from './pages/Home';
import Designer from './pages/Designer';

function MainAppContent() {
  const { currentPage } = useStudio();

  switch (currentPage) {
    case 'home':
      return <Home />;
    case 'designer':
    case '3d-designer':
      return <Designer />;
    default:
      return <Home />;
  }
}

export default function App() {
  return (
    <StudioProvider>
      <MainAppContent />
    </StudioProvider>
  );
}