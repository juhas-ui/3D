import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Canvas3D from '../three/Canvas3D';
import { useStudio } from '../context/StudioContext';
import '../styles/designer.css';

export default function Designer() {
  const { garmentConfig, setGarmentConfig } = useStudio();
  const [activePart, setActivePart] = useState('front');

  // Handle Logo / Image Upload onto the 3D Garment Surface
  const handleDecalUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const textureUrl = URL.createObjectURL(file);
      setGarmentConfig((prev) => ({
        ...prev,
        parts: {
          ...prev.parts,
          [activePart]: { ...prev.parts[activePart], decal: textureUrl }
        }
      }));
    }
  };

  const updateColor = (color) => {
    setGarmentConfig((prev) => ({
      ...prev,
      parts: {
        ...prev.parts,
        [activePart]: { ...prev.parts[activePart], color }
      }
    }));
  };

  return (
    <div className="designer-page-container">
      {/* TOP APPLICATION BAR */}
      <header className="designer-header">
        <div className="header-left">
          <Navbar />
        </div>
        <div className="header-search">
          <input type="text" placeholder="Search templates, materials, prints..." />
        </div>
        <div className="header-actions">
          <button className="btn-head-action">💾 Save</button>
          <button className="btn-head-action primary">📥 Export DXF/3D</button>
        </div>
      </header>

      {/* THREE-PANEL DESIGN WORKSPACE */}
      <div className="designer-body">
        
        {/* LEFT PANEL: CATEGORIES & THUMBNAILS */}
        <aside className="left-designer-panel">
          <h3>Categories</h3>
          <div className="clothing-category-list">
            {['Hoodie', 'T-Shirt', 'Jacket', 'Dress', 'Saree', 'Jeans', 'Shorts', 'Sportswear'].map((cat) => (
              <button
                key={cat}
                className={`cat-tab-btn ${garmentConfig.category === cat ? 'active' : ''}`}
                onClick={() => setGarmentConfig((prev) => ({ ...prev, category: cat }))}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="panel-divider" />

          <h3>Recently Used</h3>
          <div className="recent-thumbnails-grid">
            <div className="thumb-item" onClick={() => setGarmentConfig((prev) => ({ ...prev, category: 'Hoodies' }))}>
              <img src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=150" alt="Hoodie" />
              <span>Streetwear Hoodie</span>
            </div>
            <div className="thumb-item" onClick={() => setGarmentConfig((prev) => ({ ...prev, category: 'T-Shirts' }))}>
              <img src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=150" alt="T-Shirt" />
              <span>Cotton Tee</span>
            </div>
          </div>
        </aside>

        {/* CENTER PANEL: 3D GARMENT VIEWPORT */}
        <main className="center-viewport-panel">
          <Canvas3D garmentConfig={garmentConfig} />

          {/* BOTTOM ORBIT BAR */}
          <div className="bottom-orbit-bar">
            <button className="orbit-btn" onClick={() => alert('Use mouse wheel to Zoom')}>🔍 Zoom</button>
            <button
              className={`orbit-btn ${garmentConfig.wireframe ? 'active' : ''}`}
              onClick={() => setGarmentConfig((prev) => ({ ...prev, wireframe: !prev.wireframe }))}
            >
              🕸️ Wireframe
            </button>
            <button
              className={`orbit-btn ${garmentConfig.stressMap ? 'active' : ''}`}
              onClick={() => setGarmentConfig((prev) => ({ ...prev, stressMap: !prev.stressMap }))}
            >
              🌡️ Tension Map
            </button>
            <button className="orbit-btn" onClick={() => setGarmentConfig((prev) => ({ ...prev, wireframe: false, stressMap: false }))}>
              ↺ Reset View
            </button>
          </div>
        </main>

        {/* RIGHT PANEL: GARMENT PROPERTIES */}
        <aside className="right-properties-panel">
          <h3>Properties</h3>

          <div className="prop-group">
            <label>Sub-Mesh Component</label>
            <select value={activePart} onChange={(e) => setActivePart(e.target.value)}>
              <option value="front">Front Chest Panel</option>
              <option value="back">Back Panel</option>
              <option value="sleeves">Sleeves & Cuffs</option>
              <option value="hood">Hood / Collar</option>
            </select>
          </div>

          <div className="prop-group">
            <label>Fabric Color</label>
            <div className="color-palette-grid">
              {['#ffffff', '#0f172a', '#2563eb', '#dc2626', '#16a34a', '#d97706', '#7c3aed'].map((c) => (
                <span
                  key={c}
                  className="color-picker-dot"
                  style={{ backgroundColor: c }}
                  onClick={() => updateColor(c)}
                />
              ))}
            </div>
          </div>

          <div className="prop-group">
            <label>Fabric Texture Type</label>
            <div className="fabric-type-selector">
              {['Cotton', 'Silk', 'Denim', 'Wool', 'Leather', 'Satin'].map((fab) => (
                <button
                  key={fab}
                  className="fabric-btn"
                  onClick={() =>
                    setGarmentConfig((prev) => ({
                      ...prev,
                      parts: {
                        ...prev.parts,
                        [activePart]: { ...prev.parts[activePart], fabric: fab.toLowerCase() }
                      }
                    }))
                  }
                >
                  {fab}
                </button>
              ))}
            </div>
          </div>

          <div className="prop-group">
            <label>Upload Logo / Decal Texture</label>
            <input type="file" accept="image/*" onChange={handleDecalUpload} className="file-input-custom" />
          </div>
        </aside>
      </div>
    </div>
  );
}