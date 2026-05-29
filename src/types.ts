/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Program {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  impactMetric: string;
  iconName: string;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  company: string;
  expertise: string[];
  bio: string;
  country: string;
  imageUrl: string;
}

export interface ImpactStory {
  id: string;
  name: string;
  age: number;
  country: string;
  story: string;
  program: string;
  imageUrl: string;
  currentStatus: string;
}

export interface SponsorshipTier {
  id: string;
  amount: number;
  title: string;
  impactText: string;
  breakdown: string[];
}

export interface SubscriptionState {
  email: string;
  status: 'idle' | 'loading' | 'success' | 'error';
  message: string;
}

export interface MentorshipApplication {
  name: string;
  email: string;
  interests: string[];
  reason: string;
  mentorId: string;
}
