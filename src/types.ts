// src/types.ts
export interface FormData {
  title: string;
  description: string;
  type: string;
  dominant_core: string;
  mode: 'digital' | 'physical';
  location?: string;
  reward: { currency: string; amount: number; winners: number };
  timeline: {
    expiration_date: string;
    estimated_completion: { days: number; hours: number; minutes: number };
  };
  hasImpactCertificate: boolean;
  impactBriefMessage?: string;
  has_backer: boolean;
  backer?: { name: string; logo: string; message?: string };
  terms_accepted: boolean;
}