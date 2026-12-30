import type { ReactNode } from 'react';
import type { AlertSeverity } from '../types/trials';

interface AlertCardProps {
  title: string;
  value: number | string;
  description?: ReactNode;
  severity: 'info' | 'warning' | 'critical';
  children?: ReactNode;
}

const SEVERITY_COLORS: Record<AlertSeverity, { border: string; bg: string; text: string }> = {
  info: { border: '#cbd5e1', bg: '#ffffff', text: '#0f172a' },
  warning: { border: '#f59e0b', bg: '#fffbeb', text: '#92400e' },
  critical: { border: '#ef4444', bg: '#fef2f2', text: '#991b1b' },
};

export function AlertCard({
  title,
  value,
  description,
  severity = 'info',
  children,
}: AlertCardProps) {
  const theme = SEVERITY_COLORS[severity];

  return (
    <div
      style={{
        border: `1px solid ${theme.border}`,
        borderLeft: `4px solid ${theme.border}`,
        backgroundColor: theme.bg,
        color: theme.text,
        borderRadius: '8px',
        padding: '1rem 1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.25rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, opacity: 0.85 }}>{title}</span>
        {children}
      </div>
      <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{value}</div>
      {description && (
        <span style={{ fontSize: '0.75rem', opacity: 0.75 }}>{description}</span>
      )}
    </div>
  );
}