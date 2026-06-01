export function ResultCard({ title, value, unit, delay = 0 }: { title: string, value: string | number, unit: string, delay?: number }) {
  return (
    <div 
      className="glass-panel animate-fade-in" 
      style={{ 
        padding: '2rem',
        animationDelay: `${delay}s`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}
    >
      <h3 style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{title}</h3>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
        <span style={{ 
          fontSize: '2.5rem', 
          fontWeight: 700, 
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          {value}
        </span>
        <span style={{ color: 'var(--text-muted)' }}>{unit}</span>
      </div>
    </div>
  );
}
