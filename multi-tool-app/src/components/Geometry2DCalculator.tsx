import { useState, useMemo } from 'react';
import { Square, RectangleHorizontal, Circle, CircleDashed, Triangle, Diamond, Layers } from 'lucide-react';
import { ResultCard } from './ui/ResultCard';
import { PremiumInput } from './ui/PremiumInput';

type Shape2DType = 'square' | 'rectangle' | 'circle' | 'ellipse' | 'triangle' | 'parallelogram' | 'trapezoid';
type LengthUnit = 'mm' | 'cm' | 'm' | 'km';

const UNIT_OPTIONS: LengthUnit[] = ['mm', 'cm', 'm', 'km'];

const toMeters = (value: number, unit: LengthUnit) => {
  if (unit === 'mm') return value / 1000;
  if (unit === 'cm') return value / 100;
  if (unit === 'm') return value;
  if (unit === 'km') return value * 1000;
  return value;
};

const fromMeters = (lengthInM: number, targetUnit: LengthUnit) => {
  if (targetUnit === 'mm') return lengthInM * 1000;
  if (targetUnit === 'cm') return lengthInM * 100;
  if (targetUnit === 'm') return lengthInM;
  if (targetUnit === 'km') return lengthInM / 1000;
  return lengthInM;
};

const fromSquareMeters = (areaInM2: number, targetUnit: LengthUnit) => {
  if (targetUnit === 'mm') return areaInM2 * 1_000_000;
  if (targetUnit === 'cm') return areaInM2 * 10_000;
  if (targetUnit === 'm') return areaInM2;
  if (targetUnit === 'km') return areaInM2 / 1_000_000;
  return areaInM2;
};

export function Geometry2DCalculator() {
  const [shape, setShape] = useState<Shape2DType>('rectangle');
  const [outputUnit, setOutputUnit] = useState<LengthUnit>('cm');

  const [p1, setP1] = useState<string>('');
  const [p1Unit, setP1Unit] = useState<LengthUnit>('cm');

  const [p2, setP2] = useState<string>('');
  const [p2Unit, setP2Unit] = useState<LengthUnit>('cm');

  const [p3, setP3] = useState<string>('');
  const [p3Unit, setP3Unit] = useState<LengthUnit>('cm');

  const [p4, setP4] = useState<string>('');
  const [p4Unit, setP4Unit] = useState<LengthUnit>('cm');

  const [p5, setP5] = useState<string>('');
  const [p5Unit, setP5Unit] = useState<LengthUnit>('cm');

  const calculateResults = () => {
    let areaM2 = 0;
    let perimeterM = 0;

    const v1 = toMeters(parseFloat(p1) || 0, p1Unit);
    const v2 = toMeters(parseFloat(p2) || 0, p2Unit);
    const v3 = toMeters(parseFloat(p3) || 0, p3Unit);
    const v4 = toMeters(parseFloat(p4) || 0, p4Unit);
    const v5 = toMeters(parseFloat(p5) || 0, p5Unit);

    switch (shape) {
      case 'square':
        areaM2 = v1 * v1;
        perimeterM = 4 * v1;
        break;
      case 'rectangle':
        areaM2 = v1 * v2;
        perimeterM = 2 * v1 + 2 * v2;
        break;
      case 'circle':
        areaM2 = Math.PI * v1 * v1;
        perimeterM = 2 * Math.PI * v1;
        break;
      case 'ellipse':
        areaM2 = Math.PI * v1 * v2;
        // Ramanujan Approximation for Perimeter
        perimeterM = Math.PI * (3 * (v1 + v2) - Math.sqrt((3 * v1 + v2) * (v1 + 3 * v2)));
        break;
      case 'triangle':
        const s = (v1 + v2 + v3) / 2;
        const areaSquared = s * (s - v1) * (s - v2) * (s - v3);
        areaM2 = areaSquared > 0 ? Math.sqrt(areaSquared) : 0;
        perimeterM = v1 + v2 + v3;
        break;
      case 'parallelogram':
        areaM2 = v1 * v3; // v1 = Grundseite a, v3 = Höhe h_a
        perimeterM = 2 * v1 + 2 * v2; // v2 = Seite b
        break;
      case 'trapezoid':
        areaM2 = ((v1 + v3) / 2) * v5; // v1=a, v3=c, v5=h
        perimeterM = v1 + v2 + v3 + v4; // v1=a, v2=b, v3=c, v4=d
        break;
    }

    const finalArea = fromSquareMeters(areaM2, outputUnit);
    const finalPerimeter = fromMeters(perimeterM, outputUnit);

    return {
      area: finalArea > 0 ? Number(finalArea.toPrecision(7)).toString() : '0',
      perimeter: finalPerimeter > 0 ? Number(finalPerimeter.toPrecision(7)).toString() : '0'
    };
  };

  const results = useMemo(() => calculateResults(), [shape, p1, p1Unit, p2, p2Unit, p3, p3Unit, p4, p4Unit, p5, p5Unit, outputUnit]);

  let labels = { l1: '', l2: '', l3: '', l4: '', l5: '' };
  let showP2 = false; let showP3 = false; let showP4 = false; let showP5 = false;

  switch (shape) {
    case 'square': labels.l1 = 'Seitenlänge (a)'; break;
    case 'rectangle': labels.l1 = 'Länge (a)'; labels.l2 = 'Breite (b)'; showP2 = true; break;
    case 'circle': labels.l1 = 'Radius (r)'; break;
    case 'ellipse': labels.l1 = 'Halbachse (a)'; labels.l2 = 'Halbachse (b)'; showP2 = true; break;
    case 'triangle': labels.l1 = 'Seite (a)'; labels.l2 = 'Seite (b)'; labels.l3 = 'Seite (c)'; showP2 = true; showP3 = true; break;
    case 'parallelogram': labels.l1 = 'Grundseite (a)'; labels.l2 = 'Seitenlänge (b)'; labels.l3 = 'Höhe (h)'; showP2 = true; showP3 = true; break;
    case 'trapezoid': labels.l1 = 'Untere Seite (a)'; labels.l2 = 'Linke Seite (b)'; labels.l3 = 'Obere Seite (c)'; labels.l4 = 'Rechte Seite (d)'; labels.l5 = 'Höhe (h)'; showP2 = true; showP3 = true; showP4 = true; showP5 = true; break;
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h1>2D-Geometrie-Rechner</h1>
        <p>Berechne Flächeninhalt und Umfang für verschiedene 2D-Formen.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>1. Form auswählen</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '2rem' }}>
            <ShapeSelector active={shape === 'square'} onClick={() => setShape('square')} icon={<Square size={20} />} label="Quadrat" />
            <ShapeSelector active={shape === 'rectangle'} onClick={() => setShape('rectangle')} icon={<RectangleHorizontal size={20} />} label="Rechteck" />
            <ShapeSelector active={shape === 'circle'} onClick={() => setShape('circle')} icon={<Circle size={20} />} label="Kreis" />
            <ShapeSelector active={shape === 'ellipse'} onClick={() => setShape('ellipse')} icon={<CircleDashed size={20} />} label="Ellipse" />
            <ShapeSelector active={shape === 'triangle'} onClick={() => setShape('triangle')} icon={<Triangle size={20} />} label="Dreieck" />
            <ShapeSelector active={shape === 'parallelogram'} onClick={() => setShape('parallelogram')} icon={<Diamond size={20} />} label="Parallelogramm" />
            <ShapeSelector active={shape === 'trapezoid'} onClick={() => setShape('trapezoid')} icon={<Layers size={20} />} label="Trapez" />
          </div>

          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>2. Maße eingeben</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <PremiumInput 
              label={labels.l1} value={p1} onChange={(e) => setP1(e.target.value)} placeholder="z.B. 5"
              unit={p1Unit} onUnitChange={(e) => setP1Unit(e.target.value as LengthUnit)} unitOptions={UNIT_OPTIONS}
            />
            {showP2 && (
              <PremiumInput 
                label={labels.l2} value={p2} onChange={(e) => setP2(e.target.value)} placeholder="z.B. 10" 
                unit={p2Unit} onUnitChange={(e) => setP2Unit(e.target.value as LengthUnit)} unitOptions={UNIT_OPTIONS}
              />
            )}
            {showP3 && (
              <PremiumInput 
                label={labels.l3} value={p3} onChange={(e) => setP3(e.target.value)} placeholder="z.B. 4" 
                unit={p3Unit} onUnitChange={(e) => setP3Unit(e.target.value as LengthUnit)} unitOptions={UNIT_OPTIONS}
              />
            )}
            {showP4 && (
              <PremiumInput 
                label={labels.l4} value={p4} onChange={(e) => setP4(e.target.value)} placeholder="z.B. 4" 
                unit={p4Unit} onUnitChange={(e) => setP4Unit(e.target.value as LengthUnit)} unitOptions={UNIT_OPTIONS}
              />
            )}
            {showP5 && (
              <PremiumInput 
                label={labels.l5} value={p5} onChange={(e) => setP5(e.target.value)} placeholder="z.B. 3" 
                unit={p5Unit} onUnitChange={(e) => setP5Unit(e.target.value as LengthUnit)} unitOptions={UNIT_OPTIONS}
              />
            )}
          </div>
        </div>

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

          <ResultCard title="Flächeninhalt (A)" value={results.area} unit={`${outputUnit}²`} delay={0.1} />
          <ResultCard title="Umfang (U)" value={results.perimeter} unit={`${outputUnit}`} delay={0.2} />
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
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: '0.5rem', padding: '0.75rem 0.5rem',
        background: active ? 'hsla(250, 85%, 65%, 0.2)' : 'var(--input-bg)',
        border: `1px solid ${active ? 'var(--accent-primary)' : 'var(--border-color)'}`,
        borderRadius: '12px', color: active ? 'var(--accent-primary)' : 'var(--text-main)',
        cursor: 'pointer', transition: 'all var(--transition-fast)', textAlign: 'center'
      }}
      onMouseEnter={(e) => { if (!active) e.currentTarget.style.borderColor = 'hsla(250, 85%, 65%, 0.5)'; }}
      onMouseLeave={(e) => { if (!active) e.currentTarget.style.borderColor = 'var(--border-color)'; }}
    >
      {icon}
      <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{label}</span>
    </button>
  );
}
