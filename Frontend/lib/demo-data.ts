export const kycSummary = [
  { label: 'Applicants screened', value: '128' },
  { label: 'Auto-approved', value: '94' },
  { label: 'Manual review', value: '21' },
  { label: 'Pending docs', value: '13' },
];

export const riskSignals = [
  {
    title: 'High transfer velocity',
    description: 'Several inbound transfers were detected in a short review window.',
    severity: 'Medium',
    variant: 'warning' as const,
  },
  {
    title: 'Address mismatch',
    description: 'Submitted proof of address requires a closer manual review.',
    severity: 'Low',
    variant: 'success' as const,
  },
  {
    title: 'Sanctions screening',
    description: 'No direct hit, but fuzzy match confidence is low enough to verify.',
    severity: 'High',
    variant: 'danger' as const,
  },
];

export const recentActivity = [
  { label: 'Latest onboarding', value: 'Customer ID 2049' },
  { label: 'Last review', value: '12 minutes ago' },
  { label: 'Alerts today', value: '4 escalations' },
];

export const kycDecision = {
  label: 'Verified with review',
  variant: 'warning' as const,
  description:
    'The applicant is provisionally verified. Identity and address checks passed, but the source-of-funds narrative should be reviewed before final approval.',
  tags: ['Identity verified', 'Address checked', 'Manual review queued'],
};

export const kycChecks = [
  { label: 'Document authenticity', value: 'Pass', status: 'success' as const },
  { label: 'Face match', value: 'Pass', status: 'success' as const },
  { label: 'PEP / sanctions', value: 'Needs review', status: 'warning' as const },
  { label: 'Source of funds', value: 'Open question', status: 'danger' as const },
];
