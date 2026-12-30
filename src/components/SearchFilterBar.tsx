import { Search, X } from 'lucide-react';
import type { TrialPhase, TrialStatus } from '../types/trials';

export interface TrialFilters {
  query: string;
  status: TrialStatus | 'ALL';
  phase: TrialPhase | 'ALL';
  conditionCategory: string;
  country: string;
  industryOnly: boolean;
  hasResultsOnly: boolean;
}

interface SearchFilterBarProps {
  filters: TrialFilters;
  onChange: (next: TrialFilters) => void;
  statusOptions: TrialStatus[];
  phaseOptions: string[];
  categoryOptions: string[];
  countryOptions: string[];
  totalCount: number;
  filteredCount: number;
}

const fieldStyle = {
  padding: '0.5rem 0.65rem',
  borderRadius: '6px',
  border: '1px solid #3f3f46',
  backgroundColor: '#18181b',
  color: '#f4f4f5',
  fontSize: '0.9rem',
};

export function SearchFilterBar({
  filters,
  onChange,
  statusOptions,
  phaseOptions,
  categoryOptions,
  countryOptions,
  totalCount,
  filteredCount,
}: SearchFilterBarProps) {
  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.status !== 'ALL' ||
    filters.phase !== 'ALL' ||
    filters.conditionCategory !== 'ALL' ||
    filters.country !== 'ALL' ||
    filters.industryOnly ||
    filters.hasResultsOnly;

  const resetFilters = () =>
    onChange({
      query: '',
      status: 'ALL',
      phase: 'ALL',
      conditionCategory: 'ALL',
      country: 'ALL',
      industryOnly: false,
      hasResultsOnly: false,
    });

  return (
    <section
      aria-label="Search and filter clinical trials"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        padding: '1rem',
        border: '1px solid #27272a',
        borderRadius: '8px',
        backgroundColor: '#111114',
        marginBottom: '1.5rem',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(220px, 2fr) repeat(4, minmax(140px, 1fr))',
          gap: '0.65rem',
        }}
      >
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: '0.65rem', opacity: 0.65, pointerEvents: 'none' }}
          />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="Search NCT ID, title, condition, drug, sponsor..."
            style={{ ...fieldStyle, width: '100%', paddingLeft: '2.1rem' }}
          />
        </div>

        <select
          aria-label="Filter by status"
          value={filters.status}
          onChange={(e) =>
            onChange({ ...filters, status: e.target.value as TrialStatus | 'ALL' })
          }
          style={fieldStyle}
        >
          <option value="ALL">All Statuses</option>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status.replaceAll('_', ' ')}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by phase"
          value={filters.phase}
          onChange={(e) =>
            onChange({ ...filters, phase: e.target.value as TrialPhase | 'ALL' })
          }
          style={fieldStyle}
        >
          <option value="ALL">All Phases</option>
          {phaseOptions.map((phase) => (
            <option key={phase} value={phase}>
              {phase}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by condition category"
          value={filters.conditionCategory}
          onChange={(e) =>
            onChange({ ...filters, conditionCategory: e.target.value })
          }
          style={fieldStyle}
        >
          <option value="ALL">All Categories</option>
          {categoryOptions.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by country"
          value={filters.country}
          onChange={(e) => onChange({ ...filters, country: e.target.value })}
          style={fieldStyle}
        >
          <option value="ALL">All Countries</option>
          {countryOptions.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.875rem',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
          <label style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={filters.industryOnly}
              onChange={(e) => onChange({ ...filters, industryOnly: e.target.checked })}
            />
            Industry sponsored only
          </label>

          <label style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={filters.hasResultsOnly}
              onChange={(e) => onChange({ ...filters, hasResultsOnly: e.target.checked })}
            />
            Has posted results
          </label>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ opacity: 0.8 }}>
            Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong> trials
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                padding: '0.35rem 0.6rem',
                borderRadius: '6px',
                border: '1px solid #3f3f46',
                backgroundColor: '#27272a',
                color: '#f4f4f5',
                cursor: 'pointer',
              }}
            >
              <X size={14} />
              Clear filters
            </button>
          )}
        </div>
      </div>
    </section>
  );
}