import React from 'react';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import type { FormData } from '../types.ts';

const types = ['Content', 'Design', 'Development', 'Marketing', 'Other'];
const cores = ['Water', 'Earth', 'Social', 'Energy'];

interface Props {
  data: FormData;
  setData: React.Dispatch<React.SetStateAction<FormData>>;
  errors: string[];
}

export const Step1Basics: React.FC<Props> = ({ data, setData, errors }) => {
  return (
    <>
      <h2>1. Basic Details</h2>

      <Input
        label="Bounty Title"
        required
        value={data.title}
        onChange={(e) => setData({ ...data, title: e.target.value })}
        maxLength={40}
        placeholder="e.g. Design a climate action logo"
      />
      <small>{data.title.length}/40 characters</small>

      <div className="field">
        <label>Description <span className="required">*</span></label>
        <textarea
          rows={5}
          value={data.description}
          onChange={(e) => setData({ ...data, description: e.target.value })}
          placeholder="Clearly describe the task, deliverables, and acceptance criteria..."
        />
      </div>

      <Select
        label="Bounty Type"
        required
        value={data.type}
        onChange={(e) => setData({ ...data, type: e.target.value })}
        options={types.map(t => ({ value: t, label: t }))}
      />

      <Select
        label="Dominant Impact Core"
        required
        value={data.dominant_core}
        onChange={(e) => setData({ ...data, dominant_core: e.target.value })}
        options={cores.map(c => ({ value: c, label: c }))}
      />

      <div className="field">
        <label>Bounty Mode</label>
        <div className="radio-group">
          <label><input type="radio" checked={data.mode === 'digital'} onChange={() => setData({ ...data, mode: 'digital', location: '' })} /> Digital</label>
          <label><input type="radio" checked={data.mode === 'physical'} onChange={() => setData({ ...data, mode: 'physical' })} /> Physical</label>
        </div>
      </div>

      {data.mode === 'physical' && (
        <Input
          label="Location"
          required
          value={data.location || ''}
          onChange={(e) => setData({ ...data, location: e.target.value })}
          placeholder="e.g. Nairobi, Kenya"
        />
      )}

      {errors.length > 0 && (
        <div className="error-list">
          {errors.map((e, i) => <p key={i}>• {e}</p>)}
        </div>
      )}
    </>
  );
};