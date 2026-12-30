import type { CSSProperties } from 'react';
import type { TrialStatus } from '../types/trials';

interface StatusBadgeProps {
  status: TrialStatus;
}

const STATUS_STYLES: Record<TrialStatus, CSSProperties> = {
  Recruiting: {
    backgroundColor: '#dcfce7',
    color: '#166534',
    borderColor: '#86efac',
  },
  Completed: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    borderColor: '#93c5fd',
  },
  Not_Yet_Recruiting: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
    borderColor: '#d1d5db',
  },
  Active_Not_Recruiting: {
    backgroundColor: '#e0f2fe',
    color: '#075985',
    borderColor: '#7dd3fc',
  },
  Enrolling_By_Invitation: {
    backgroundColor: '#ede9fe',
    color: '#5b21b6',
    borderColor: '#c4b5fd',
  },
  Withdrawn: {
    backgroundColor: '#f4f4f5',
    color: '#52525b',
    borderColor: '#d4d4d8',
  },
  Terminated: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    borderColor: '#fca5a5',
  },
  Suspended: {
    backgroundColor: '#fef3c7',
    color: '#92400e',
    borderColor: '#fcd34d',
  },
  Unknown: {
    backgroundColor: '#f1f5f9',
    color: '#475569',
    borderColor: '#cbd5e1',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const label = status.replaceAll('_', ' ');

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.25rem 0.65rem',
        borderRadius: '9999px',
        fontSize: '0.8rem',
        fontWeight: 600,
        lineHeight: 1.2,
        border: '1px solid',
        whiteSpace: 'nowrap',
        ...STATUS_STYLES[status],
      }}
    >
      {label}
    </span>
  );
}