// src/components/Select.tsx
interface Props extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  required?: boolean;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select: React.FC<Props> = ({ label, required, error, options, ...props }) => (
  <div className="field">
    <label>
      {label} {required && <span className="required">*</span>}
    </label>
    <select {...props}>
      <option value="">Select...</option>
      {options.map(o => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
    {error && <span className="error">{error}</span>}
  </div>
);