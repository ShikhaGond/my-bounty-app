// src/components/Toggle.tsx
interface Props {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const Toggle: React.FC<Props> = ({ label, checked, onChange }) => (
  <label className="toggle">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
    />
    <span className="slider"></span>
    <span className="toggle-label">{label}</span>
  </label>
);