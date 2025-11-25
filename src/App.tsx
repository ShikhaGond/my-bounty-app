// src/App.tsx
import { useState } from 'react';
import { Sidebar } from './components/Sidebar.tsx';
import { Step1Basics } from './steps/Step1Basics.tsx';
import { Step2RewardsTimeline } from './steps/Step2RewardsTimeline.tsx';
import { Step3BackerTerms } from './steps/Step3BackerTerms.tsx';
import type { FormData } from './types.ts';
import { validateStep1, validateStep2, validateStep3 } from './utils/validation.ts';
import './App.css';

const initialData: FormData = {
  title: '',
  description: '',
  type: '',
  dominant_core: '',
  mode: 'digital',
  reward: { currency: 'USD', amount: 500, winners: 1 },
  timeline: { expiration_date: '', estimated_completion: { days: 14, hours: 0, minutes: 0 } },
  hasImpactCertificate: false,
  has_backer: false,
  terms_accepted: false,
};

export default function App() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(initialData);
  const [submitted, setSubmitted] = useState(false);
  const [payload, setPayload] = useState<FormData & { terms_accepted: true } | null>(null);

  const e1 = validateStep1(data);
  const e2 = validateStep2(data);
  const e3 = validateStep3(data);

  const canGo = (s: number): boolean =>
    s === 1 || (s === 2 && e1.length === 0) || (s === 3 && e1.length === 0 && e2.length === 0);

  const submit = () => {
    if (e3.length > 0) return;
    setTimeout(() => {
      setPayload({ ...data, terms_accepted: true });
      setSubmitted(true);
    }, 1000);
  };

  if (submitted && payload) {
    return (
      <div className="result-screen">
        <div className="result-card">
          <h1>Bounty Created Successfully!</h1>
          <pre>{JSON.stringify(payload, null, 2)}</pre>
          <button onClick={() => location.reload()} className="btn btn-primary">
            Create Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Sidebar currentStep={step} onStepClick={setStep} canAccessStep={canGo} />
      <main className="main">
        <div className="wizard-card">
          {step === 1 && <Step1Basics data={data} setData={setData} errors={e1} />}
          {step === 2 && <Step2RewardsTimeline data={data} setData={setData} errors={e2} />}
          {step === 3 && <Step3BackerTerms data={data} setData={setData} errors={e3} onSubmit={submit} />}
          <div className="navigation">
            {step > 1 && (
              <button onClick={() => setStep(step - 1)} className="btn btn-secondary">
                Back
              </button>
            )}
            {step < 3 && (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canGo(step + 1)}
                className="btn btn-primary"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}