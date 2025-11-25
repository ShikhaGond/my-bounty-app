// src/steps/Step2RewardsTimeline.tsx
import type { FormData } from '../types.ts';
import { Input } from '../components/Input.tsx';
import { Select } from '../components/Select.tsx';
import { Toggle } from '../components/Toggle.tsx';

interface Props {
  data: FormData;
  setData: React.Dispatch<React.SetStateAction<FormData>>;
  errors: string[];
}

export const Step2RewardsTimeline: React.FC<Props> = ({ data, setData, errors }) => {
  return (
    <>
      <h2>2. Rewards & Timeline</h2>

      <div className="section">
        <h3>Reward Details</h3>
        <div className="grid-2">
          <Select
            label="Currency"
            value={data.reward.currency}
            onChange={(e) =>
              setData({
                ...data,
                reward: { ...data.reward, currency: e.target.value },
              })
            }
            options={[
              { value: 'USD', label: 'USD' },
              { value: 'EUR', label: 'EUR' },
              { value: 'INR', label: 'INR' },
              { value: 'GBP', label: 'GBP' },
              { value: 'JPY', label: 'JPY' },
              { value: 'CAD', label: 'CAD' },
            ]}
          />

          <Input
            label="Total Reward Amount"
            required
            type="number"
            min="1"
            value={data.reward.amount || ''}
            onChange={(e) =>
              setData({
                ...data,
                reward: { ...data.reward, amount: Number(e.target.value) || 0 },
              })
            }
          />
        </div>

        <Input
          label="Number of Winners"
          type="number"
          min="1"
          value={data.reward.winners}
          onChange={(e) =>
            setData({
              ...data,
              reward: { ...data.reward, winners: Number(e.target.value) || 1 },
            })
          }
        />
      </div>

      <div className="section">
        <h3>Timeline</h3>
        <Input
          label="Submission Deadline"
          required
          type="date"
          value={data.timeline.expiration_date}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) =>
            setData({
              ...data,
              timeline: { ...data.timeline, expiration_date: e.target.value },
            })
          }
        />

        <label style={{ display: 'block', margin: '1rem 0 0.5rem', fontWeight: 600 }}>
          Estimated Completion Time
        </label>
        <div className="grid-3">
          <Input
            label="Days"
            type="number"
            min="0"
            value={data.timeline.estimated_completion.days}
            onChange={(e) =>
              setData((d) => ({
                ...d,
                timeline: {
                  ...d.timeline,
                  estimated_completion: {
                    ...d.timeline.estimated_completion,
                    days: Number(e.target.value) || 0,
                  },
                },
              }))
            }
          />
          <Input
            label="Hours"
            type="number"
            min="0"
            max="23"
            value={data.timeline.estimated_completion.hours}
            onChange={(e) =>
              setData((d) => ({
                ...d,
                timeline: {
                  ...d.timeline,
                  estimated_completion: {
                    ...d.timeline.estimated_completion,
                    hours: Number(e.target.value) || 0,
                  },
                },
              }))
            }
          />
          <Input
            label="Minutes"
            type="number"
            min="0"
            max="59"
            value={data.timeline.estimated_completion.minutes}
            onChange={(e) =>
              setData((d) => ({
                ...d,
                timeline: {
                  ...d.timeline,
                  estimated_completion: {
                    ...d.timeline.estimated_completion,
                    minutes: Number(e.target.value) || 0,
                  },
                },
              }))
            }
          />
        </div>
      </div>

      <Toggle
        label="Issue Impact Certificate?"
        checked={data.hasImpactCertificate}
        onChange={(checked) =>
          setData({
            ...data,
            hasImpactCertificate: checked,
            impactBriefMessage: checked ? data.impactBriefMessage : '',
          })
        }
      />

      {data.hasImpactCertificate && (
        <div className="field">
          <label>
            Impact Brief <span className="required">*</span>
          </label>
          <textarea
            rows={4}
            value={data.impactBriefMessage || ''}
            onChange={(e) => setData({ ...data, impactBriefMessage: e.target.value })}
            placeholder="Describe the real-world impact..."
          />
        </div>
      )}

      {errors.length > 0 && (
        <div className="error-list">
          {errors.map((err, i) => (
            <p key={i}>• {err}</p>
          ))}
        </div>
      )}
    </>
  );
};