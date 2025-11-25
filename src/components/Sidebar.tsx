// src/components/Sidebar.tsx
interface Props {
  currentStep: number;
  onStepClick: (step: number) => void;
  canAccessStep: (step: number) => boolean;
}

const steps = ['Basics', 'Rewards & Timeline', 'Backer & Confirm'];

export const Sidebar: React.FC<Props> = ({ currentStep, onStepClick, canAccessStep }) => (
  <aside className="sidebar">
    <h2>Create Bounty</h2>
    <nav className="steps-nav">
      {steps.map((label, i) => {
        const step = i + 1;
        const isCompleted = currentStep > step;
        const isActive = currentStep === step;
        const clickable = canAccessStep(step);

        return (
          <div
            key={step}
            className={`step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''} ${!clickable ? 'disabled' : ''}`}
            onClick={() => clickable && onStepClick(step)}
          >
            <span className="step-number">{isCompleted ? '✓' : step}</span>
            <span className="step-label">{label}</span>
          </div>
        );
      })}
    </nav>
  </aside>
);