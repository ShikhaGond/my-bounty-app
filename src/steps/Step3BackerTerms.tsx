import React from 'react';
import { Input } from '../components/Input';
import { Toggle } from '../components/Toggle';
import { Button } from '../components/Button';
import type { FormData } from '../types.ts';

interface Props {
  data: FormData;
  setData: React.Dispatch<React.SetStateAction<FormData>>;
  errors: string[];
  onSubmit: () => void;
}

export const Step3BackerTerms: React.FC<Props> = ({ data, setData, errors, onSubmit }) => {
  return (
    <>
      <h2>3. Backer & Confirmation</h2>

      <Toggle
        label="This bounty has a sponsor/backer"
        checked={data.has_backer}
        onChange={(checked) => setData({
          ...data,
          has_backer: checked,
          backer: checked ? data.backer ?? { name: '', logo: '', message: '' } : undefined
        })}
      />

      {data.has_backer && (
        <>
          <Input
            label="Backer Name"
            required
            value={data.backer?.name || ''}
            onChange={(e) => setData({
              ...data,
              backer: { ...data.backer!, name: e.target.value }
            })}
          />

          <Input
            label="Backer Logo (URL)"
            required
            type="url"
            value={data.backer?.logo || ''}
            onChange={(e) => setData({
              ...data,
              backer: { ...data.backer!, logo: e.target.value }
            })}
            placeholder="https://example.com/logo.png"
          />

          <div className="field">
            <label>Backer Message (Optional)</label>
            <textarea
              rows={3}
              value={data.backer?.message || ''}
              onChange={(e) => setData({
                ...data,
                backer: { ...data.backer!, message: e.target.value }
              })}
            />
          </div>
        </>
      )}

      <div className="terms-box">
        <label className="checkbox">
          <input
            type="checkbox"
            checked={data.terms_accepted}
            onChange={(e) => setData({ ...data, terms_accepted: e.target.checked })}
          />
          <span>I agree to the <a href="#" target="_blank">Terms & Conditions</a> and understand that bounties are binding.</span>
        </label>
      </div>

      {errors.length > 0 && (
        <div className="error-list">
          {errors.map((e, i) => <p key={i}>• {e}</p>)}
        </div>
      )}

      <div className="submit-section">
        <Button variant="submit" onClick={onSubmit} disabled={errors.length > 0}>
          Create Bounty
        </Button>
      </div>
    </>
  );
};