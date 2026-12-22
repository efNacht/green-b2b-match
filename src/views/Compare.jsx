import React from 'react';
import { Columns3, X, Check, Plus } from 'lucide-react';
import { SUPPLIERS } from '../data.js';
import { Bar, CertTiles, EmptyState, PageHeader, Risk, leadLabel, cn } from '../ui.jsx';

const RISK_RANK = { low: 0, medium: 1, high: 2 };

// better: 'max' | 'min' | null (not ranked). bar: shared scale for the row.
const ROWS = [
  { label: 'Sustainability score', get: (s) => s.score, show: (s) => s.score, better: 'max', bar: { max: 100 } },
  { label: 'CO₂ per unit', get: (s) => s.co2, show: (s) => `${s.co2.toFixed(1)} kg`, better: 'min', bar: { max: 3 } },
  { label: 'Water per unit', get: (s) => s.water, show: (s) => `${s.water} L`, better: 'min', bar: { max: 30 } },
  { label: 'Price index', get: (s) => s.priceIndex, show: (s) => `${s.priceIndex.toFixed(2)}×`, better: 'min' },
  { label: 'Lead time', get: (s) => s.lead[0] + s.lead[1], show: (s) => leadLabel(s.lead), better: 'min' },
  { label: 'Replies within', get: (s) => s.responseHours, show: (s) => `${s.responseHours} h`, better: 'min' },
  { label: 'Minimum order', show: (s) => s.minOrder },
  { label: 'Supply risk', get: (s) => RISK_RANK[s.risk.supply], show: (s) => <Risk level={s.risk.supply} />, better: 'min' },
  { label: 'Financial risk', get: (s) => RISK_RANK[s.risk.financial], show: (s) => <Risk level={s.risk.financial} />, better: 'min' },
  { label: 'Certifications', get: (s) => s.certifications.length, show: (s) => <CertTiles certs={s.certifications} />, better: 'max' },
];

/** ids of the suppliers holding the single best value in a row (ties all win; no winner if everyone ties). */
function winners(row, list) {
  if (!row.better || list.length < 2) return [];
  const vals = list.map(row.get);
  const best = row.better === 'max' ? Math.max(...vals) : Math.min(...vals);
  const ids = list.filter((s, i) => vals[i] === best).map((s) => s.id);
  return ids.length === list.length ? [] : ids;
}

export default function CompareView({ compareIds, toggleCompare, openSupplier, go }) {
  const list = compareIds.map((id) => SUPPLIERS.find((s) => s.id === id));

  if (list.length === 0) {
    return (
      <>
        <PageHeader title="Compare" meta="Side by side, up to three suppliers" />
        <div className="panel">
          <EmptyState
            icon={Columns3}
            title="Nothing to compare yet"
            action={
              <button type="button" className="btn btn-primary" onClick={() => go('suppliers')}>
                Choose suppliers
              </button>
            }
          >
            Tick up to three suppliers in the list, or use <span className="font-medium text-ink">Add to compare</span> in a supplier profile. The best value in each row is marked.
          </EmptyState>
        </div>
      </>
    );
  }

  const tally = new Map(list.map((s) => [s.id, 0]));
  const ranked = ROWS.filter((r) => r.better);
  const rowWinners = ROWS.map((r) => winners(r, list));
  rowWinners.forEach((w) => w.forEach((id) => tally.set(id, tally.get(id) + 1)));
  const leader = list.length > 1 ? [...list].sort((a, b) => tally.get(b.id) - tally.get(a.id))[0] : null;
  const leaderTied = leader && list.filter((s) => tally.get(s.id) === tally.get(leader.id)).length > 1;

  return (
    <>
      <PageHeader
        title="Compare"
        meta={`${list.length} of 3 suppliers`}
        actions={
          list.length < 3 && (
            <button type="button" className="btn btn-secondary" onClick={() => go('suppliers')}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add supplier
            </button>
          )
        }
      />

      {leader && (
        <p className="mb-3 text-base text-ink-2">
          {leaderTied ? (
            'No single supplier leads: the best values are split.'
          ) : (
            <>
              <span className="font-medium text-ink">{leader.name}</span> has the best value on{' '}
              <span className="num">{tally.get(leader.id)}</span> of {ranked.length} ranked measures.
            </>
          )}
        </p>
      )}

      <div className="panel relative hidden overflow-x-auto md:block">
        <table className="w-full min-w-[520px] table-fixed border-collapse text-base">
          <caption className="sr-only">Supplier comparison. The best value in each row is marked “best”.</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="sticky left-0 z-10 w-[116px] border-r border-line bg-sunken px-3 py-3 text-left align-bottom text-xs font-medium text-ink-3 md:w-[190px] md:border-r-0 md:px-4">
                Measure
              </th>
              {list.map((s) => (
                <th key={s.id} scope="col" className="px-4 py-3 text-left align-top font-normal">
                  <div className="flex items-start gap-1">
                    <button
                      type="button"
                      onClick={() => openSupplier(s.id)}
                      className="min-w-0 text-left font-semibold leading-snug text-ink hover:underline decoration-ink-3/60"
                    >
                      {s.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCompare(s.id)}
                      className="-mr-2 -mt-1 ml-auto shrink-0 rounded p-1.5 text-ink-3 hover:bg-ink/[0.06] hover:text-ink"
                      aria-label={`Remove ${s.name} from compare`}
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-0.5 text-sm text-ink-3">
                    {s.city}, {s.country}
                  </div>
                </th>
              ))}
              {list.length < 3 &&
                Array.from({ length: 3 - list.length }).map((_, i) => (
                  <th key={`empty-${i}`} scope="col" className="hidden px-4 py-3 text-left align-top sm:table-cell">
                    <button
                      type="button"
                      onClick={() => go('suppliers')}
                      className="flex h-full w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-line-strong py-3 text-sm font-normal text-ink-3 hover:border-ink-3 hover:text-ink-2"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add supplier
                    </button>
                  </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, ri) => (
              <tr key={row.label} className="border-b border-line last:border-b-0">
                <th scope="row" className="sticky left-0 z-10 border-r border-line bg-sunken px-3 py-3 text-left align-top text-sm font-medium text-ink-2 md:border-r-0 md:px-4">
                  {row.label}
                </th>
                {list.map((s) => {
                  const best = rowWinners[ri].includes(s.id);
                  return (
                    <td key={s.id} className={cn('num px-4 py-3 align-top', best ? 'text-ink' : 'text-ink-2')}>
                      <div className="flex items-center gap-2">
                        <span className={cn(best && 'font-semibold')}>{row.show(s)}</span>
                        {best && (
                          <span className="inline-flex items-center gap-0.5 rounded-sm bg-accent-soft px-1 text-xs font-semibold text-accent">
                            <Check className="h-3 w-3" aria-hidden="true" />
                            best
                          </span>
                        )}
                      </div>
                      {row.bar && (
                        <div className="mt-2 flex" aria-hidden="true">
                          <Bar value={row.get(s)} max={row.bar.max} width="w-full max-w-[160px]" tone={best ? 'accent' : 'ink'} />
                        </div>
                      )}
                    </td>
                  );
                })}
                {list.length < 3 &&
                  Array.from({ length: 3 - list.length }).map((_, i) => <td key={`e-${i}`} className="hidden sm:table-cell" />)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Phones: one block per measure, suppliers side by side under a sticky name row */}
      <div className="md:hidden">
        <div className="sticky top-12 z-10 -mx-4 grid gap-2 border-b border-line bg-bg/95 py-2 pl-7 pr-6 backdrop-blur-sm" style={{ gridTemplateColumns: `repeat(${list.length}, minmax(0, 1fr))` }}>
          {list.map((s) => (
            <div key={s.id} className="flex min-w-0 items-start gap-0.5">
              <button type="button" onClick={() => openSupplier(s.id)} className="min-w-0 text-left text-sm font-semibold leading-tight text-ink line-clamp-2">
                {s.name}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(s.id)}
                className="-mr-1 -mt-1 ml-auto shrink-0 rounded p-1.5 text-ink-3 hover:text-ink"
                aria-label={`Remove ${s.name} from compare`}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
        <dl className="panel mt-3 divide-y divide-line">
          {ROWS.map((row, ri) => (
            <div key={row.label} className="px-3 py-2.5">
              <dt className="label">{row.label}</dt>
              <dd className="mt-1 grid gap-2" style={{ gridTemplateColumns: `repeat(${list.length}, minmax(0, 1fr))` }}>
                {list.map((s) => {
                  const best = rowWinners[ri].includes(s.id);
                  return (
                    <div key={s.id} className={cn('num min-w-0 text-sm', best ? 'font-semibold text-ink' : 'text-ink-2')}>
                      <span className="sr-only">{s.name}: </span>
                      <span className="inline-flex flex-wrap items-center gap-1">
                        {row.show(s)}
                        {best && (
                          <span className="inline-flex items-center rounded-sm bg-accent-soft px-0.5 text-accent" title="Best in row">
                            <Check className="h-3 w-3" aria-hidden="true" />
                            <span className="sr-only">best</span>
                          </span>
                        )}
                      </span>
                      {row.bar && (
                        <span className="mt-1.5 flex" aria-hidden="true">
                          <Bar value={row.get(s)} max={row.bar.max} width="w-full" tone={best ? 'accent' : 'ink'} />
                        </span>
                      )}
                    </div>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {list.length === 1 && (
        <p className="mt-3 text-sm text-ink-3">Add one or two more suppliers to see which one leads each row.</p>
      )}
      <p className="mt-3 text-sm text-ink-3">Bars share one scale per row, so lengths compare directly. Demo values.</p>
    </>
  );
}
