import { useState } from 'react';
import { Box, Calculator, Settings, Menu, Monitor } from 'lucide-react';
import { GeometryCalculator } from './components/GeometryCalculator';
import { Geometry2DCalculator } from './components/Geometry2DCalculator';
import { MediaToolsCalculator } from './components/MediaToolsCalculator';
import './index.css';

function App() {
  const [activeTool, setActiveTool] = useState('geometry3d');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="app-container">
      <button 
        className="btn-icon mobile-menu-btn" 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{ display: 'none', position: 'fixed', top: '1rem', left: '1rem', zIndex: 50 }}
      >
        <Menu size={24} />
      </button>
      
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`} style={{
        transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.3s ease',
      }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            <Calculator size={28} color="var(--accent-primary)" />
            <span>MultiTools</span>
          </h2>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button 
            className={`btn-icon ${activeTool === 'geometry3d' ? 'active' : ''}`}
            onClick={() => setActiveTool('geometry3d')}
            style={{ 
              display: 'flex', 
              justifyContent: 'flex-start', 
              gap: '0.75rem',
              width: '100%',
              padding: '0.75rem 1rem',
              background: activeTool === 'geometry3d' ? 'var(--bg-card-hover)' : 'transparent',
              borderColor: activeTool === 'geometry3d' ? 'var(--accent-primary)' : 'transparent'
            }}
          >
            <Box size={20} />
            <span>3D-Geometrie</span>
          </button>

          <button 
            className={`btn-icon ${activeTool === 'geometry2d' ? 'active' : ''}`}
            onClick={() => setActiveTool('geometry2d')}
            style={{ 
              display: 'flex', 
              justifyContent: 'flex-start', 
              gap: '0.75rem',
              width: '100%',
              padding: '0.75rem 1rem',
              background: activeTool === 'geometry2d' ? 'var(--bg-card-hover)' : 'transparent',
              borderColor: activeTool === 'geometry2d' ? 'var(--accent-primary)' : 'transparent'
            }}
          >
            <Calculator size={20} />
            <span>2D-Geometrie</span>
          </button>

          <button 
            className={`btn-icon ${activeTool === 'media' ? 'active' : ''}`}
            onClick={() => setActiveTool('media')}
            style={{ 
              display: 'flex', 
              justifyContent: 'flex-start', 
              gap: '0.75rem',
              width: '100%',
              padding: '0.75rem 1rem',
              background: activeTool === 'media' ? 'var(--bg-card-hover)' : 'transparent',
              borderColor: activeTool === 'media' ? 'var(--accent-primary)' : 'transparent'
            }}
          >
            <Monitor size={20} />
            <span>Medien & Design</span>
          </button>
          
          <button 
            className={`btn-icon ${activeTool === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTool('settings')}
            style={{ 
              display: 'flex', 
              justifyContent: 'flex-start', 
              gap: '0.75rem',
              width: '100%',
              padding: '0.75rem 1rem',
              marginTop: 'auto',
              background: activeTool === 'settings' ? 'var(--bg-card-hover)' : 'transparent',
              borderColor: activeTool === 'settings' ? 'var(--accent-primary)' : 'transparent'
            }}
          >
            <Settings size={20} />
            <span>Einstellungen</span>
          </button>
        </nav>
      </aside>

      <main className="main-content">
        {activeTool === 'geometry3d' && <GeometryCalculator />}
        {activeTool === 'geometry2d' && <Geometry2DCalculator />}
        {activeTool === 'media' && <MediaToolsCalculator />}
        {activeTool === 'settings' && (
          <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
            <h1>Einstellungen</h1>
            <p style={{ marginTop: '1rem' }}>Weitere Konfigurationen folgen hier...</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
