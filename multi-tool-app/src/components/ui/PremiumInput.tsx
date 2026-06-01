export function PremiumInput({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  type = 'number',
  unit,
  onUnitChange,
  unitOptions
}: { 
  label: string, 
  value: string, 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, 
  placeholder?: string, 
  type?: string,
  unit?: string,
  onUnitChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void,
  unitOptions?: string[]
}) {
  return (
    <div>
      <label>{label}</label>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input 
          type={type} 
          value={value} 
          onChange={onChange} 
          placeholder={placeholder}
          min="0"
          step="any"
          style={{ flex: 1 }}
        />
        {unitOptions && onUnitChange && (
          <select 
            value={unit} 
            onChange={onUnitChange}
            style={{ width: 'auto', flexShrink: 0, padding: '0.75rem 0.5rem', cursor: 'pointer' }}
          >
            {unitOptions.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        )}
      </div>
    </div>
  );
}
