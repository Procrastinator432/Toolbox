import { useState, useMemo } from 'react';
import { Monitor, Camera, Printer, Scale } from 'lucide-react';
import { ResultCard } from './ui/ResultCard';
import { PremiumInput } from './ui/PremiumInput';

type MediaToolType = 'aspect_ratio' | 'ppi' | 'golden_ratio' | 'print_size';

// GGT algorithm for Aspect Ratio
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export function MediaToolsCalculator() {
  const [activeTool, setActiveTool] = useState<MediaToolType>('aspect_ratio');

  // Aspect Ratio State
  const [arMode, setArMode] = useState<'find_ratio' | 'find_side'>('find_ratio');
  const [arW, setArW] = useState('1920');
  const [arH, setArH] = useState('1080');
  const [arRatioW, setArRatioW] = useState('16');
  const [arRatioH, setArRatioH] = useState('9');
  const [arKnownSide, setArKnownSide] = useState<'width' | 'height'>('width');
  const [arKnownValue, setArKnownValue] = useState('1920');

  // PPI State
  const [ppiW, setPpiW] = useState('2560');
  const [ppiH, setPpiH] = useState('1440');
  const [ppiDiag, setPpiDiag] = useState('27');

  // Golden Ratio State
  const [grLength, setGrLength] = useState('1000');

  // Print Size State
  const [printW, setPrintW] = useState('3000');
  const [printH, setPrintH] = useState('2000');
  const [printDpi, setPrintDpi] = useState('300');

  const renderToolInputs = () => {
    switch (activeTool) {
      case 'aspect_ratio':
        return (
          <>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Modus wählen:</label>
              <select 
                value={arMode} 
                onChange={(e) => setArMode(e.target.value as 'find_ratio' | 'find_side')}
                style={{ width: '100%', padding: '0.75rem', background: 'var(--input-bg)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer' }}
              >
                <option value="find_ratio">Seitenverhältnis ermitteln</option>
                <option value="find_side">Fehlende Seite berechnen</option>
              </select>
            </div>

            {arMode === 'find_ratio' ? (
              <>
                <PremiumInput label="Breite (Pixel/Länge)" value={arW} onChange={e => setArW(e.target.value)} placeholder="z.B. 1920" />
                <PremiumInput label="Höhe (Pixel/Länge)" value={arH} onChange={e => setArH(e.target.value)} placeholder="z.B. 1080" />
              </>
            ) : (
              <>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'end' }}>
                  <div style={{ flex: 1 }}><PremiumInput label="Verhältnis Breite" value={arRatioW} onChange={e => setArRatioW(e.target.value)} placeholder="16" /></div>
                  <div style={{ paddingBottom: '0.75rem', fontWeight: 'bold' }}>:</div>
                  <div style={{ flex: 1 }}><PremiumInput label="Verhältnis Höhe" value={arRatioH} onChange={e => setArRatioH(e.target.value)} placeholder="9" /></div>
                </div>
                
                <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>Gegebene Seite</label>
                    <select 
                      value={arKnownSide} 
                      onChange={(e) => setArKnownSide(e.target.value as 'width' | 'height')}
                      style={{ width: '100%', padding: '0.75rem', background: 'var(--input-bg)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer' }}
                    >
                      <option value="width">Breite</option>
                      <option value="height">Höhe</option>
                    </select>
                  </div>
                  <div style={{ flex: 2 }}>
                    <PremiumInput label="Wert" value={arKnownValue} onChange={e => setArKnownValue(e.target.value)} placeholder="z.B. 1920" />
                  </div>
                </div>
              </>
            )}
          </>
        );

      case 'ppi':
        return (
          <>
            <PremiumInput label="Auflösung Breite (Pixel)" value={ppiW} onChange={e => setPpiW(e.target.value)} placeholder="z.B. 2560" />
            <PremiumInput label="Auflösung Höhe (Pixel)" value={ppiH} onChange={e => setPpiH(e.target.value)} placeholder="z.B. 1440" />
            <PremiumInput label="Bildschirmdiagonale (Zoll)" value={ppiDiag} onChange={e => setPpiDiag(e.target.value)} placeholder="z.B. 27" />
          </>
        );

      case 'golden_ratio':
        return (
          <>
            <PremiumInput label="Gesamtlänge" value={grLength} onChange={e => setGrLength(e.target.value)} placeholder="z.B. 1000" />
            <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Der Goldene Schnitt teilt eine Strecke so, dass sich das kleinere zum größeren Teil verhält, wie das größere zur Gesamtstrecke (Faktor ≈ 1.618).</p>
          </>
        );

      case 'print_size':
        return (
          <>
            <PremiumInput label="Bildbreite (Pixel)" value={printW} onChange={e => setPrintW(e.target.value)} placeholder="z.B. 3000" />
            <PremiumInput label="Bildhöhe (Pixel)" value={printH} onChange={e => setPrintH(e.target.value)} placeholder="z.B. 2000" />
            <PremiumInput label="Druckauflösung (DPI)" value={printDpi} onChange={e => setPrintDpi(e.target.value)} placeholder="Standard: 300" />
          </>
        );
    }
  };

  const renderResults = () => {
    switch (activeTool) {
      case 'aspect_ratio':
        if (arMode === 'find_ratio') {
          const w = parseFloat(arW) || 0;
          const h = parseFloat(arH) || 0;
          let ratioStr = '0:0';
          let decimalStr = '0';
          if (w > 0 && h > 0) {
            const divisor = gcd(w, h);
            ratioStr = `${w / divisor}:${h / divisor}`;
            decimalStr = (w / h).toFixed(3);
          }
          return (
            <>
              <ResultCard title="Exaktes Verhältnis" value={ratioStr} unit="" delay={0.1} />
              <ResultCard title="Dezimalwert" value={decimalStr} unit="" delay={0.2} />
            </>
          );
        } else {
          const rw = parseFloat(arRatioW) || 0;
          const rh = parseFloat(arRatioH) || 0;
          const known = parseFloat(arKnownValue) || 0;
          let result = 0;
          let title = '';

          if (rw > 0 && rh > 0 && known > 0) {
            if (arKnownSide === 'width') {
              result = (known / rw) * rh;
              title = 'Berechnete Höhe';
            } else {
              result = (known / rh) * rw;
              title = 'Berechnete Breite';
            }
          }
          return (
            <ResultCard title={title || 'Fehlende Seite'} value={result > 0 ? result.toFixed(2).replace(/\.00$/, '') : '0'} unit="" delay={0.1} />
          );
        }

      case 'ppi':
        const w = parseFloat(ppiW) || 0;
        const h = parseFloat(ppiH) || 0;
        const diag = parseFloat(ppiDiag) || 0;
        let ppi = 0;
        if (w > 0 && h > 0 && diag > 0) {
          ppi = Math.sqrt(w * w + h * h) / diag;
        }
        return (
          <ResultCard title="Pixeldichte" value={ppi > 0 ? Math.round(ppi) : '0'} unit="PPI" delay={0.1} />
        );

      case 'golden_ratio':
        const total = parseFloat(grLength) || 0;
        const phi = 1.61803398875;
        const major = total / phi;
        const minor = total - major;
        return (
          <>
            <ResultCard title="Major (Größerer Teil)" value={major > 0 ? major.toFixed(2) : '0'} unit="" delay={0.1} />
            <ResultCard title="Minor (Kleinerer Teil)" value={minor > 0 ? minor.toFixed(2) : '0'} unit="" delay={0.2} />
          </>
        );

      case 'print_size':
        const pw = parseFloat(printW) || 0;
        const ph = parseFloat(printH) || 0;
        const dpi = parseFloat(printDpi) || 300;
        let cmW = 0;
        let cmH = 0;
        if (pw > 0 && ph > 0 && dpi > 0) {
          cmW = (pw / dpi) * 2.54;
          cmH = (ph / dpi) * 2.54;
        }
        return (
          <>
            <ResultCard title="Druck-Breite" value={cmW > 0 ? cmW.toFixed(2) : '0'} unit="cm" delay={0.1} />
            <ResultCard title="Druck-Höhe" value={cmH > 0 ? cmH.toFixed(2) : '0'} unit="cm" delay={0.2} />
          </>
        );
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h1>Medien & Design</h1>
        <p>Praktische Werkzeuge für Bildschirme, Fotos und Layouts.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>1. Werkzeug wählen</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', marginBottom: '2rem' }}>
            <ToolSelector active={activeTool === 'aspect_ratio'} onClick={() => setActiveTool('aspect_ratio')} icon={<Monitor size={20} />} label="Seitenverhältnis" />
            <ToolSelector active={activeTool === 'ppi'} onClick={() => setActiveTool('ppi')} icon={<Monitor size={20} />} label="PPI/DPI Rechner" />
            <ToolSelector active={activeTool === 'golden_ratio'} onClick={() => setActiveTool('golden_ratio')} icon={<Scale size={20} />} label="Goldener Schnitt" />
            <ToolSelector active={activeTool === 'print_size'} onClick={() => setActiveTool('print_size')} icon={<Printer size={20} />} label="Druckgröße" />
          </div>

          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>2. Parameter eingeben</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {renderToolInputs()}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {renderResults()}
        </div>

      </div>
    </div>
  );
}

function ToolSelector({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: '0.5rem', padding: '1rem 0.5rem',
        background: active ? 'hsla(250, 85%, 65%, 0.2)' : 'var(--input-bg)',
        border: `1px solid ${active ? 'var(--accent-primary)' : 'var(--border-color)'}`,
        borderRadius: '12px', color: active ? 'var(--accent-primary)' : 'var(--text-main)',
        cursor: 'pointer', transition: 'all var(--transition-fast)', textAlign: 'center'
      }}
      onMouseEnter={(e) => { if (!active) e.currentTarget.style.borderColor = 'hsla(250, 85%, 65%, 0.5)'; }}
      onMouseLeave={(e) => { if (!active) e.currentTarget.style.borderColor = 'var(--border-color)'; }}
    >
      {icon}
      <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{label}</span>
    </button>
  );
}
