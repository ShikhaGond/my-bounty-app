// src/components/Input.tsx
import React from 'react';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
  error?: string;
}

export const Input: React.FC<Props> = ({ label, required, error, ...props }) => (
  <div className="field">
    <label>
      {label} {required && <span className="required">*</span>}
    </label>
    <input {...props} />
    {error && <span className="error">{error}</span>}
  </div>
);