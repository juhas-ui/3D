import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Canvas3D from '../three/Canvas3D';
import { useStudio } from '../context/StudioContext';
import '../styles/home.css';

export default function Home() {
  const { setCurrentPage, garmentConfig } = useStudio();

  return (
    <div className="home-wrapper">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-grid">
          {/* Left Column: Headlines & Action Buttons */}
          <div className="hero-content">
            <span className="hero-badge">✨ AI TAILOR STUDIO 2.0</span>
            <h1 className="hero-headline">
              Design Clothing in Real-Time <span className="gradient-text">3D with AI</span>
            </h1>
            <p className="hero-subtext">
              Transform fashion concepts into manufacturing-ready 3D garments and 2D DXF patterns 
              instantly using real-time dynamic cloth draping and generative AI textures.
            </p>
            <div className="hero-actions">
              <button className="btn-primary-gradient" onClick={() => setCurrentPage('designer')}>
                Start Designing →
              </button>
              <button className="btn-glass" onClick={() => alert('Launching Demo Stream...')}>
                ▶ Watch Demo
              </button>
            </div>
          </div>

          {/* Right Column: Interactive 3D Viewer Card */}
          <div className="hero-viewer-card">
            <div className="viewer-3d-wrapper">
              <Canvas3D garmentConfig={garmentConfig} />
              <span className="viewer-watermark">Interactive 3D Preview</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED COMPANIES LOGO STRIP */}
      <section className="trusted-section">
        <p>POWERING NEXT-GEN FASHION HOUSES & ATELIERS</p>
        <div className="trusted-logos">
          <span>CLO3D LABS</span>
          <span>BROWZWEAR CO</span>
          <span>PACDORA AI</span>
          <span>TAILORNOVA</span>
          <span>STREETWEAR STUDIO</span>
        </div>
      </section>

      {/* 3. CORE FEATURES GRID */}
      <section className="features-section">
        <h2 className="section-title">End-to-End Digital Apparel Suite</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>AI Texture & Pattern Generation</h3>
            <p>Generate seamless high-resolution fabric textures, embroidery, and prints using natural prompts.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧵</div>
            <h3>3D Garment CAD Engine</h3>
            <p>Real-time cloth draping, tension heatmaps, and customizable multi-panel mesh breakdown.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📐</div>
            <h3>2D Vector Pattern Generator</h3>
            <p>Automatic conversion of 3D draping into DXF, SVG, and PDF manufacturing cut patterns.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📏</div>
            <h3>Multi-Avatar Body Fitting</h3>
            <p>Test stretch, wrinkle physics, and fit strain across XS to XXL customizable mannequin models.</p>
          </div>
        </div>
      </section>

      {/* 4. GALLERY SHOWCASE */}
      <section className="gallery-section">
        <h2 className="section-title">Created with AI Tailor Studio</h2>
        <div className="gallery-grid">
          <div className="gallery-item" onClick={() => setCurrentPage('designer')}>
            <img src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop" alt="Oversized Hoodie" />
            <div className="gallery-overlay"><span>Oversized Streetwear Hoodie</span></div>
          </div>
          <div className="gallery-item" onClick={() => setCurrentPage('designer')}>
            <img src="https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop" alt="Denim Jacket" />
            <div className="gallery-overlay"><span>Heavyweight Denim Jacket</span></div>
          </div>
          <div className="gallery-item" onClick={() => setCurrentPage('designer')}>
            <img src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop" alt="Sportswear Track Suit" />
            <div className="gallery-overlay"><span>Athletic Track Jacket</span></div>
          </div>
        </div>
      </section>

      {/* 5. PRICING SECTION */}
      <section className="pricing-section">
        <h2 className="section-title">Flexible Plans for Creators & Brands</h2>
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Starter</h3>
            <div className="price">$0<span>/month</span></div>
            <ul>
              <li>✓ 3 Active 3D Projects</li>
              <li>✓ Standard Fabric Library</li>
              <li>✓ Watermarked PNG Exports</li>
            </ul>
            <button className="btn-pricing" onClick={() => setCurrentPage('designer')}>Start Free</button>
          </div>
          <div className="pricing-card highlighted">
            <span className="popular-badge">MOST POPULAR</span>
            <h3>Professional</h3>
            <div className="price">$49<span>/month</span></div>
            <ul>
              <li>✓ Unlimited 3D Projects</li>
              <li>✓ DXF / SVG Pattern Exports</li>
              <li>✓ AI Prompt-to-Texture Suite</li>
              <li>✓ Fit Tension Stress Map</li>
            </ul>
            <button className="btn-primary-gradient" onClick={() => setCurrentPage('designer')}>Upgrade to Pro</button>
          </div>
        </div>
      </section>
    </div>
  );
}