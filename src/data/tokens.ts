import { ApplicationStatus, MatchCategory } from '../types';

export const MATCH_COLORS: Record<
  MatchCategory,
  { text: string; bg: string; border: string; label: string }
> = {
  Strong: {
    text: '#047857',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    label: 'Strong match',
  },
  Good: {
    text: '#1D4ED8',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    label: 'Good match',
  },
  Low: {
    text: '#B45309',
    bg: '#FFFBEB',
    border: '#FDE68A',
    label: 'Low match',
  },
};

export const STATUS_COLORS: Record<
  ApplicationStatus,
  { text: string; bg: string }
> = {
  'Not reviewed': { text: '#475569', bg: '#F1F5F9' },
  Saved: { text: '#6D28D9', bg: '#F5F3FF' },
  Applied: { text: '#047857', bg: '#ECFDF5' },
  Submitted: { text: '#1D4ED8', bg: '#EFF6FF' },
  'Follow-up': { text: '#B45309', bg: '#FFFBEB' },
  Ignored: { text: '#64748B', bg: '#F1F5F9' },
  'Not suitable': { text: '#B91C1C', bg: '#FEF2F2' },
};

export const ALL_STATUSES: ApplicationStatus[] = [
  'Not reviewed',
  'Saved',
  'Applied',
  'Submitted',
  'Follow-up',
  'Ignored',
  'Not suitable',
];

export const ALL_MATCH_CATEGORIES: MatchCategory[] = ['Strong', 'Good', 'Low'];
