import { useMemo, useState } from 'react';
import { Activity, AlertTriangle, ShieldAlert } from 'lucide-react';
import { AlertCard } from './components/AlertCard';
import { StatusBadge } from './components/StatusBadge';
import { SearchFilterBar, type TrialFilters } from './components/SearchFilterBar';
import rawTrials from './data/trials.json';
import type { ClinicalTrial, TrialStatus } from './types/trials';

function parsePhases(phase: ClinicalTrial['phase']): string[] {
  if (!phase) return [];
  return phase
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
}

function parseCountries(country: ClinicalTrial['country']): string[] {
  if (!country) return [];
  return country
    .split(';')
    .map((c) => c.trim())
    .filter(Boolean);
}

type StatusTagItem =
  | { kind: 'status'; status: TrialStatus }
  | { kind: 'criterion'; label: string };

function StatusTagRow({ items }: { items: StatusTagItem[] }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.3rem',
        marginTop: '0.6rem',
      }}
    >
      {items.map((item) => {
        if (item.kind === 'status') {
          return <StatusBadge key={item.status} status={item.status} />;
        }

        return (
          <span
            key={item.label}
            style={{
              fontSize: '0.72rem',
              fontWeight: 600,
              padding: '0.12rem 0.5rem',
              borderRadius: '9999px',
              backgroundColor: '#f4f4f5',
              color: '#3f3f46',
              border: '1px solid #d4d4d8',
              lineHeight: 1.3,
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            {item.label}
          </span>
        );
      })}
    </div>
  );
}

const trials = rawTrials as unknown as ClinicalTrial[];

const ACTIVE_STATUSES: TrialStatus[] = [
  'Recruiting',
  'Active_Not_Recruiting',
  'Enrolling_By_Invitation',
];

const INITIAL_FILTERS: TrialFilters = {
  query: '',
  status: 'ALL',
  phase: 'ALL',
  conditionCategory: 'ALL',
  country: 'ALL',
  industryOnly: false,
  hasResultsOnly: false,
};

export function App() {
  const [trialList] = useState<ClinicalTrial[]>(trials);
  const [filters, setFilters] = useState<TrialFilters>(INITIAL_FILTERS);

  const kpis = useMemo(() => {
    const activeCount = trialList.filter((t) =>
      ACTIVE_STATUSES.includes(t.status)
    ).length;

    const lowEnrollmentCount = trialList.filter(
      (t) =>
        t.status === 'Recruiting' &&
        t.enrollment !== null &&
        t.enrollment < 50
    ).length;

    const haltedCount = trialList.filter(
      (t) => t.status === 'Terminated' || t.status === 'Suspended'
    ).length;

    return { activeCount, lowEnrollmentCount, haltedCount };
  }, [trialList]);

  const statusOptions = useMemo(
    () => Array.from(new Set(trialList.map((t) => t.status))),
    [trialList]
  );

  const phaseOptions = useMemo(() => {
    const set = new Set<string>();
    for (const trial of trialList) {
      for (const token of parsePhases(trial.phase)) {
        set.add(token);
      }
    }
    return Array.from(set).sort();
  }, [trialList]);

  const categoryOptions = useMemo(
    () =>
      Array.from(
        new Set(
          trialList
            .map((t) => t.condition_category)
            .filter((category): category is string => Boolean(category))
        )
      ).sort(),
    [trialList]
  );

  const countryOptions = useMemo(() => {
    const set = new Set<string>();
    for (const trial of trialList) {
      for (const token of parseCountries(trial.country)) {
        set.add(token);
      }
    }
    return Array.from(set).sort();
  }, [trialList]);

  const filteredTrials = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    return trialList.filter((trial) => {
      if (filters.status !== 'ALL' && trial.status !== filters.status) {
        return false;
      }

      if (
        filters.phase !== 'ALL' &&
        !parsePhases(trial.phase).includes(filters.phase)
      ) {
        return false;
      }

      if (
        filters.conditionCategory !== 'ALL' &&
        trial.condition_category !== filters.conditionCategory
      ) {
        return false;
      }

      if (
        filters.country !== 'ALL' &&
        !parseCountries(trial.country).includes(filters.country)
      ) {
        return false;
      }

      if (filters.industryOnly && !trial.is_industry) {
        return false;
      }

      if (filters.hasResultsOnly && !trial.has_results) {
        return false;
      }

      if (q) {
        const haystack = [
          trial.nct_id,
          trial.title,
          trial.condition,
          trial.intervention ?? '',
          trial.sponsor,
          trial.condition_category,
          trial.country ?? '',
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(q)) {
          return false;
        }
      }

      return true;
    });
  }, [trialList, filters]);

  return (
    <main
      style={{
        maxWidth: '1120px',
        margin: '0 auto',
        padding: '2rem 1.25rem',
        textAlign: 'left',
      }}
    >
      <header style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ margin: '0 0 0.35rem', fontSize: '2rem' }}>
          Clinical Trial Pipeline &amp; Safety Alerts
        </h1>
        <p style={{ opacity: 0.8 }}>
          Monitoring {trialList.length} trials across {statusOptions.length} status groups
        </p>
      </header>

      <section
        aria-label="KPI Alerts"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          marginBottom: '1.75rem',
        }}
      >
        <AlertCard
          title="Total Active Trials"
          value={kpis.activeCount}
          description={
            <>
              Recruiting, active, or invitation-only
              <StatusTagRow
                items={[
                  { kind: 'status', status: 'Recruiting' },
                  { kind: 'status', status: 'Active_Not_Recruiting' },
                  { kind: 'status', status: 'Enrolling_By_Invitation' },
                ]}
              />
            </>
          }
          severity="info"
        >
          <Activity size={18} />
        </AlertCard>

        <AlertCard
          title="Low Enrollment Warnings"
          value={kpis.lowEnrollmentCount}
          description={
            <>
              Studies with &lt; 50 participants (non-null)
              <StatusTagRow
                items={[
                  { kind: 'status', status: 'Recruiting' },
                  { kind: 'criterion', label: '< 50 enrolled' },
                ]}
              />
            </>
          }
          severity="warning"
        >
          <AlertTriangle size={18} />
        </AlertCard>

        <AlertCard
          title="Terminated / Suspended"
          value={kpis.haltedCount}
          description={
            <>
              Requires safety or stop-reason review
              <StatusTagRow
                items={[
                  { kind: 'status', status: 'Terminated' },
                  { kind: 'status', status: 'Suspended' },
                ]}
              />
            </>
          }
          severity="critical"
        >
          <ShieldAlert size={18} />
        </AlertCard>
      </section>

      <SearchFilterBar
        filters={filters}
        onChange={setFilters}
        statusOptions={statusOptions}
        phaseOptions={phaseOptions}
        categoryOptions={categoryOptions}
        countryOptions={countryOptions}
        totalCount={trialList.length}
        filteredCount={filteredTrials.length}
      />

      <section
        aria-label="Clinical trials table"
        style={{
          overflowX: 'auto',
          border: '1px solid #27272a',
          borderRadius: '8px',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ backgroundColor: '#18181b', borderBottom: '1px solid #27272a' }}>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>NCT ID</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Title</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Phase</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Sponsor</th>
              <th style={{ padding: '0.75rem', textAlign: 'left' }}>Country</th>
              <th style={{ padding: '0.75rem', textAlign: 'right' }}>Enrollment</th>
            </tr>
          </thead>
          <tbody>
            {filteredTrials.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding: '1.5rem', textAlign: 'center', opacity: 0.75 }}>
                  No trials match the current filters.
                </td>
              </tr>
            ) : (
              filteredTrials.map((trial) => (
                <tr key={trial.nct_id} style={{ borderBottom: '1px solid #27272a' }}>
                  <td style={{ padding: '0.75rem', whiteSpace: 'nowrap', fontFamily: 'monospace' }}>
                    {trial.nct_id}
                  </td>
                  <td style={{ padding: '0.75rem' }}>
                    <div style={{ fontWeight: 600 }}>{trial.title}</div>
                    <div style={{ fontSize: '0.8rem', opacity: 0.75 }}>
                      {trial.condition}
                      {trial.intervention ? ` · ${trial.intervention}` : ''}
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem', whiteSpace: 'nowrap' }}>
                    <StatusBadge status={trial.status} />
                  </td>
                  <td style={{ padding: '0.75rem', whiteSpace: 'nowrap' }}>
                    {(() => {
                      const phases = parsePhases(trial.phase);
                      if (phases.length === 0) return 'N/A';

                      return (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                          {phases.map((phase) => (
                            <span
                              key={phase}
                              style={{
                                padding: '0.15rem 0.45rem',
                                borderRadius: '9999px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                backgroundColor: '#27272a',
                                border: '1px solid #3f3f46',
                                color: '#e4e4e7',
                              }}
                            >
                              {phase.replaceAll('_', ' ')}
                            </span>
                          ))}
                        </div>
                      );
                    })()}
                  </td>
                  <td style={{ padding: '0.75rem' }}>{trial.sponsor}</td>
                  <td style={{ padding: '0.75rem', minWidth: '180px' }}>
                    {(() => {
                      const countries = parseCountries(trial.country);
                      if (countries.length === 0) return '—';

                      return (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                          {countries.map((country) => (
                            <span
                              key={country}
                              style={{
                                padding: '0.15rem 0.45rem',
                                borderRadius: '9999px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                backgroundColor: '#27272a',
                                border: '1px solid #3f3f46',
                                color: '#e4e4e7',
                              }}
                            >
                              {country}
                            </span>
                          ))}
                        </div>
                      );
                    })()}
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                    {trial.enrollment !== null ? trial.enrollment.toLocaleString() : '—'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default App;