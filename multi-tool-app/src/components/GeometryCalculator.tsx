import { useState, useMemo } from 'react';
import { Cylinder, Cuboid, CircleDashed, Box, Triangle, Layers, Circle } from 'lucide-react';
import { ResultCard } from './ui/ResultCard';
import { PremiumInput } from './ui/PremiumInput';

type ShapeType = 'cylinder' | 'cube' | 'sphere' | 'hemisphere' | 'spherical_layer' | 'cuboid' | 'pyramid' | 'truncated_pyramid' | 'cone' | 'truncated_cone' | 'ellipsoid';
type LengthUnit = 'mm' | 'cm' | 'm' | 'km';

const UNIT_OPTIONS: LengthUnit[] = ['mm', 'cm', 'm', 'km'];

// Conversion multiplier to meters
const toMeters = (value: number, unit: LengthUnit) => {
  if (unit === 'mm') return value / 1000;
  if (unit === 'cm') return value / 100;
  if (unit === 'm') return value;
  if (unit === 'km') return value * 1000;
  return value;
};

// Conversion from cubic meters to target volume unit
const fromCubicMeters = (volumeInM3: number, targetUnit: LengthUnit) => {
  if (targetUnit === 'mm') return volumeInM3 * 1_000_000_000;
  if (targetUnit === 'cm') return volumeInM3 * 1_000_000;
  if (targetUnit === 'm') return volumeInM3;
  if (targetUnit === 'km') return volumeInM3 / 1_000_000_000;
  return volumeInM3;
};

// Conversion from square meters to target area unit
const fromSquareMeters = (areaInM2: number, targetUnit: LengthUnit) => {
  if (targetUnit === 'mm') return areaInM2 * 1_000_000;
  if (targetUnit === 'cm') return areaInM2 * 10_000;
  if (targetUnit === 'm') return areaInM2;
  if (targetUnit === 'km') return areaInM2 / 1_000_000;
  return areaInM2;
};

export function GeometryCalculator() {
  const [shape, setShape] = useState<ShapeType>('cuboid');
  
  // Output unit
  const [outputUnit, setOutputUnit] = useState<LengthUnit>('cm');

  // Generic parameters up to 3 dimensions
  const [p1, setP1] = useState<string>('');
  const [p1Unit, setP1Unit] = useState<LengthUnit>('cm');

  const [p2, setP2] = useState<string>('');
  const [p2Unit, setP2Unit] = useState<LengthUnit>('cm');

  const [p3, setP3] = useState<string>('');
  const [p3Unit, setP3Unit] = useState<LengthUnit>('cm');

  const calculateResults = () => {
    let volumeM3 = 0;
    let surfaceAreaM2 = 0;

    const v1 = toMeters(parseFloat(p1) || 0, p1Unit);
    const v2 = toMeters(parseFloat(p2) || 0, p2Unit);
    const v3 = toMeters(parseFloat(p3) || 0, p3Unit);

    switch (shape) {
      case 'cylinder':
        volumeM3 = Math.PI * v1 * v1 * v2;
        surfaceAreaM2 = 2 * Math.PI * v1 * (v1 + v2);
        break;
      case 'cube':
        volumeM3 = Math.pow(v1, 3);
        surfaceAreaM2 = 6 * Math.pow(v1, 2);
        break;
      case 'sphere':
        volumeM3 = (4/3) * Math.PI * Math.pow(v1, 3);
        surfaceAreaM2 = 4 * Math.PI * Math.pow(v1, 2);
        break;
      case 'hemisphere':
        volumeM3 = (2/3) * Math.PI * Math.pow(v1, 3);
        surfaceAreaM2 = 3 * Math.PI * Math.pow(v1, 2);
        break;
      case 'spherical_layer':
        volumeM3 = (1/6) * Math.PI * v3 * (3 * v1 * v1 + 3 * v2 * v2 + v3 * v3);
        const x = (v3 * v3 + v2 * v2 - v1 * v1) / (2 * v3);
        const R = Math.sqrt(v1 * v1 + x * x);
        surfaceAreaM2 = 2 * Math.PI * R * v3 + Math.PI * v1 * v1 + Math.PI * v2 * v2;
        break;
      case 'cuboid':
        volumeM3 = v1 * v2 * v3;
        surfaceAreaM2 = 2 * (v1 * v2 + v1 * v3 + v2 * v3);
        break;
      case 'pyramid':
        volumeM3 = (1/3) * v1 * v1 * v2;
        surfaceAreaM2 = v1 * v1 + 2 * v1 * Math.sqrt((v1/2)*(v1/2) + v2 * v2);
        break;
      case 'truncated_pyramid':
        volumeM3 = (v3 / 3) * (v1 * v1 + v1 * v2 + v2 * v2);
        surfaceAreaM2 = v1 * v1 + v2 * v2 + 2 * (v1 + v2) * Math.sqrt(Math.pow((v1 - v2) / 2, 2) + v3 * v3);
        break;
      case 'cone':
        volumeM3 = (1/3) * Math.PI * v1 * v1 * v2;
        surfaceAreaM2 = Math.PI * v1 * (v1 + Math.sqrt(v1 * v1 + v2 * v2));
        break;
      case 'truncated_cone':
        volumeM3 = (1/3) * Math.PI * v3 * (v1 * v1 + v1 * v2 + v2 * v2);
        surfaceAreaM2 = Math.PI * (v1 * v1 + v2 * v2 + (v1 + v2) * Math.sqrt(Math.pow(v1 - v2, 2) + v3 * v3));
        break;
      case 'ellipsoid':
        volumeM3 = (4/3) * Math.PI * v1 * v2 * v3;
        const p = 1.6075;
        const sum = Math.pow(v1 * v2, p) + Math.pow(v1 * v3, p) + Math.pow(v2 * v3, p);
        surfaceAreaM2 = 4 * Math.PI * Math.pow(sum / 3, 1 / p);
        break;
    }

    const finalVolume = fromCubicMeters(volumeM3, outputUnit);
    const finalSurfaceArea = fromSquareMeters(surfaceAreaM2, outputUnit);

    return {
      volume: finalVolume > 0 ? Number(finalVolume.toPrecision(7)).toString() : '0',
      surfaceArea: finalSurfaceArea > 0 ? Number(finalSurfaceArea.toPrecision(7)).toString() : '0'
    };
  };

  const results = useMemo(() => calculateResults(), [shape, p1, p1Unit, p2, p2Unit, p3, p3Unit, outputUnit]);

  let labels = { l1: '', l2: '', l3: '' };
  let showP2 = false;
  let showP3 = false;

  switch (shape) {
    case 'cylinder': labels = { l1: 'Radius (r)', l2: 'Höhe (h)', l3: '' }; showP2 = true; break;
    case 'cube': labels = { l1: 'Seitenlänge (a)', l2: '', l3: '' }; break;
    case 'sphere': labels = { l1: 'Radius (r)', l2: '', l3: '' }; break;
    case 'hemisphere': labels = { l1: 'Radius (r)', l2: '', l3: '' }; break;
    case 'spherical_layer': labels = { l1: 'Unterer Radius (r1)', l2: 'Oberer Radius (r2)', l3: 'Höhe (h)' }; showP2 = true; showP3 = true; break;
    case 'cuboid': labels = { l1: 'Länge (l)', l2: 'Breite (b)', l3: 'Höhe (h)' }; showP2 = true; showP3 = true; break;
    case 'pyramid': labels = { l1: 'Grundkante (a)', l2: 'Höhe (h)', l3: '' }; showP2 = true; break;
    case 'truncated_pyramid': labels = { l1: 'Untere Kante (a1)', l2: 'Obere Kante (a2)', l3: 'Höhe (h)' }; showP2 = true; showP3 = true; break;
    case 'cone': labels = { l1: 'Radius (r)', l2: 'Höhe (h)', l3: '' }; showP2 = true; break;
    case 'truncated_cone': labels = { l1: 'Unterer Radius (R)', l2: 'Oberer Radius (r)', l3: 'Höhe (h)' }; showP2 = true; showP3 = true; break;
    case 'ellipsoid': labels = { l1: 'Halbachse (a)', l2: 'Halbachse (b)', l3: 'Halbachse (c)' }; showP2 = true; showP3 = true; break;
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h1>Geometrie-Rechner</h1>
        <p>Berechne Volumen und Oberflächen für alle wichtigen 3D-Körper inkl. Einheiten-Konvertierung.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* Input Form Panel */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>1. Form auswählen</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '2rem' }}>
            <ShapeSelector active={shape === 'cuboid'} onClick={() => setShape('cuboid')} icon={<Cuboid size={20} />} label="Quader" />
            <ShapeSelector active={shape === 'cube'} onClick={() => setShape('cube')} icon={<Box size={20} />} label="Würfel" />
            <ShapeSelector active={shape === 'sphere'} onClick={() => setShape('sphere')} icon={<CircleDashed size={20} />} label="Kugel" />
            <ShapeSelector active={shape === 'hemisphere'} onClick={() => setShape('hemisphere')} icon={<CircleDashed size={20} />} label="Halbkugel" />
            <ShapeSelector active={shape === 'spherical_layer'} onClick={() => setShape('spherical_layer')} icon={<Layers size={20} />} label="Kugelschicht" />
            <ShapeSelector active={shape === 'cylinder'} onClick={() => setShape('cylinder')} icon={<Cylinder size={20} />} label="Zylinder" />
            <ShapeSelector active={shape === 'cone'} onClick={() => setShape('cone')} icon={<Triangle size={20} />} label="Kegel" />
            <ShapeSelector active={shape === 'truncated_cone'} onClick={() => setShape('truncated_cone')} icon={<Layers size={20} />} label="Kegelstumpf" />
            <ShapeSelector active={shape === 'pyramid'} onClick={() => setShape('pyramid')} icon={<Triangle size={20} />} label="Pyramide" />
            <ShapeSelector active={shape === 'truncated_pyramid'} onClick={() => setShape('truncated_pyramid')} icon={<Layers size={20} />} label="Pyramidenstumpf" />
            <ShapeSelector active={shape === 'ellipsoid'} onClick={() => setShape('ellipsoid')} icon={<Circle size={20} />} label="Ellipsoid" />
          </div>

          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>2. Maße eingeben</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <PremiumInput 
              label={labels.l1} 
              value={p1} 
              onChange={(e) => setP1(e.target.value)} 
              placeholder="z.B. 5"
              unit={p1Unit}
              onUnitChange={(e) => setP1Unit(e.target.value as LengthUnit)}
              unitOptions={UNIT_OPTIONS}
            />
            
            {showP2 && (
              <PremiumInput 
                label={labels.l2} 
                value={p2} 
                onChange={(e) => setP2(e.target.value)} 
                placeholder="z.B. 10" 
                unit={p2Unit}
                onUnitChange={(e) => setP2Unit(e.target.value as LengthUnit)}
                unitOptions={UNIT_OPTIONS}
              />
            )}

            {showP3 && (
              <PremiumInput 
                label={labels.l3} 
                value={p3} 
                onChange={(e) => setP3(e.target.value)} 
                placeholder="z.B. 4" 
                unit={p3Unit}
                onUnitChange={(e) => setP3Unit(e.target.value as LengthUnit)}
                unitOptions={UNIT_OPTIONS}
              />
            )}
          </div>
        </div>

        {/* Results Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
             <h3 style={{ fontSize: '1.125rem', color: 'var(--text-muted)' }}>Ergebnis-Einheit:</h3>
             <select 
               value={outputUnit} 
               onChange={(e) => setOutputUnit(e.target.value as LengthUnit)}
               style={{ width: '120px', cursor: 'pointer', padding: '0.5rem', background: 'var(--input-bg)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
             >
               {UNIT_OPTIONS.map(u => <option key={u} value={u}>{u}</option>)}
             </select>
          </div>

          <ResultCard 
            title="Volumen (V)" 
            value={results.volume} 
            unit={`${outputUnit}³`} 
            delay={0.1}
          />
          <ResultCard 
            title="Oberfläche (O)" 
            value={results.surfaceArea} 
            unit={`${outputUnit}²`}
            delay={0.2}
          />
        </div>

      </div>
    </div>
  );
}

function ShapeSelector({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        padding: '0.75rem 0.5rem',
        background: active ? 'hsla(250, 85%, 65%, 0.2)' : 'var(--input-bg)',
        border: `1px solid ${active ? 'var(--accent-primary)' : 'var(--border-color)'}`,
        borderRadius: '12px',
        color: active ? 'var(--accent-primary)' : 'var(--text-main)',
        cursor: 'pointer',
        transition: 'all var(--transition-fast)',
        textAlign: 'center'
      }}
      onMouseEnter={(e) => {
        if (!active) e.currentTarget.style.borderColor = 'hsla(250, 85%, 65%, 0.5)';
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.borderColor = 'var(--border-color)';
      }}
    >
      {icon}
      <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{label}</span>
    </button>
  );
}
