// src/utils/validation.ts
import type { FormData } from '../types.ts';  
export const validateStep1 = (data: FormData): string[] => {
  const errors: string[] = [];
  if (!data.title.trim()) errors.push('Title is required');
  if (data.title.length > 40) errors.push('Title must be ≤ 40 characters');
  if (!data.description.trim()) errors.push('Description is required');
  if (!data.type) errors.push('Bounty type is required');
  if (!data.dominant_core) errors.push('Impact core is required');
  if (data.mode === 'physical' && !data.location?.trim()) errors.push('Location is required for physical bounties');
  return errors;
};

export const validateStep2 = (data: FormData): string[] => {
  const errors: string[] = [];
  if (data.reward.amount <= 0) errors.push('Reward amount must be greater than 0');
  if (data.reward.winners < 1) errors.push('At least 1 winner required');
  if (!data.timeline.expiration_date) errors.push('Expiration date is required');
  if (data.hasImpactCertificate && !data.impactBriefMessage?.trim()) {
    errors.push('Impact brief is required when certificate is enabled');
  }
  return errors;
};

export const validateStep3 = (data: FormData): string[] => {
  const errors: string[] = [];
  if (!data.terms_accepted) errors.push('You must accept the terms');
  if (data.has_backer) {
    if (!data.backer?.name.trim()) errors.push('Backer name is required');
    if (!data.backer?.logo.trim()) errors.push('Backer logo URL is required');
  }
  return errors;
};