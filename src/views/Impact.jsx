import React, { useState } from 'react';
import { FileText, ChartColumn } from 'lucide-react';
import { SUPPLIERS, INITIAL_PARTNERSHIPS, MONTHLY_CO2, CSRD_READINESS, CERTIFICATIONS } from '../data.js';
import { EmptyState, PageHeader, StatStrip, eur, fmt, cn } from '../ui.jsx';

const BASE_CO2 = INITIAL_PARTNERSHIPS.reduce((a, p) => a + p.co2SavedT, 0);
// Litres of process water avoided per tonne of CO2 avoided in this demo portfolio (fixed ratio).
const WATER_PER_T = 1550;

export default function ImpactView({ partnerships, notify, go, openSupplier }) {
  const active = partnerships.filter((p) => p.status === 'active');
  const co2 = partnerships.reduce((a, p) => a + p.co2SavedT, 0);
  const spend = partnerships.reduce((a, p) => a + p.spendEur, 0);
  const verifiedShare = active.length
    ? Math.round((active.filter((p) => SUPPLIERS.find((s) => s.id === p.supplierId).verified).length / active.length) * 100)
    : 0;

  // The monthly series is fixed demo data, scaled to the partnerships still in the list.
  const factor = BASE_CO2 ? co2 / BASE_CO2 : 0;
  const monthly = MONTHLY_CO2.map(([m, v]) => [m, Math.round(v * factor)]);

  const certCounts = Object.keys(CERTIFICATIONS)
    .map((c) => ({ c, n: SUPPLIERS.filter((s) => s.certifications.includes(c)).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n || a.c.localeCompare(b.c))
    .slice(0, 6);

  const top = [...active].sort((a, b) => b.co2SavedT - a.co2SavedT);

  return (
    <>
      <PageHeader
        title="Impact"
        meta="January – December 2026, demo workspace"
        actions={
          <button type="button" className="btn btn-secondary" onClick={() => notify('CSRD reports are not available in this demo.')}>
            <FileText className="h-4 w-4" aria-hidden="true" />
            CSRD report
          </button>
        }
      />

      <StatStrip
        items={[
          { label: 'CO₂ avoided', value: fmt(co2), unit: 't' },
          { label: 'Water saved', value: `${(Math.round((co2 * WATER_PER_T) / 1e5) / 10).toFixed(1)}M`, unit: 'L' },
          { label: 'Sustainable spend', value: eur(spend) },
          { label: 'Verified partners', value: `${verifiedShare}%` },
        ]}
      />

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <section className="panel p-4 md:p-5 lg:col-span-2" aria-labelledby="co2-title">
          <h2 id="co2-title" className="text-base font-semibold text-ink">
            CO₂ avoided per month
          </h2>
          <p className="text-sm text-ink-3">Tonnes, all partnerships</p>
          {co2 === 0 ? (
            <EmptyState icon={ChartColumn} title="No partnership data" action={<button type="button" className="btn btn-secondary" onClick={() => go('partnerships')}>Open partnerships</button>}>
              The chart fills in once you have active partnerships.
            </EmptyState>
          ) : (
            <MonthlyChart data={monthly} />
          )}
        </section>

        <section className="panel p-4 md:p-5" aria-labelledby="csrd-title">
          <h2 id="csrd-title" className="text-base font-semibold text-ink">
            CSRD readiness
          </h2>
          <p className="text-sm text-ink-3">Progress towards the 2026 report</p>
          <ul className="mt-5 space-y-5">
            {CSRD_READINESS.map((r) => (
              <li key={r.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-base text-ink">{r.label}</span>
                  <span className="num text-base font-semibold text-ink">{r.value}%</span>
                </div>
                <div
                  className="mt-2 h-1.5 rounded-full bg-line"
                  role="meter"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={r.value}
                  aria-label={r.label}
                >
                  <div className={cn('h-full rounded-full', r.value >= 75 ? 'bg-accent' : 'bg-warn')} style={{ width: `${r.value}%` }} />
                </div>
                <p className="mt-1.5 text-sm text-ink-3">{r.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel p-4 md:p-5 lg:col-span-2" aria-labelledby="cert-title">
          <h2 id="cert-title" className="text-base font-semibold text-ink">
            Most common certifications
          </h2>
          <p className="text-sm text-ink-3">
            Suppliers holding each, out of <span className="num">{SUPPLIERS.length}</span> in the directory
          </p>
          <ul className="mt-4 space-y-2.5">
            {certCounts.map(({ c, n }) => (
              <li key={c} className="grid grid-cols-[minmax(0,1fr)_72px_24px] items-center gap-3 sm:grid-cols-[minmax(0,280px)_1fr_28px]">
                <span className="flex min-w-0 items-center gap-2 text-base text-ink">
                  <span className="cert-tile w-11 shrink-0" aria-hidden="true">
                    {CERTIFICATIONS[c].code}
                  </span>
                  <span className="truncate" title={CERTIFICATIONS[c].name}>{CERTIFICATIONS[c].name}</span>
                </span>
                <span className="h-2 rounded-r-sm bg-line/60" aria-hidden="true">
                  <span className="block h-full rounded-r-sm bg-ink-3" style={{ width: `${(n / SUPPLIERS.length) * 100}%` }} />
                </span>
                <span className="num text-right text-base font-medium text-ink">{n}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel p-4 md:p-5" aria-labelledby="top-title">
          <h2 id="top-title" className="text-base font-semibold text-ink">
            Largest contributors
          </h2>
          <p className="text-sm text-ink-3">CO₂ avoided by active partner</p>
          {top.length === 0 ? (
            <p className="mt-4 text-base text-ink-2">No active partnerships.</p>
          ) : (
            <ol className="mt-3 divide-y divide-line">
              {top.map((p) => {
                const s = SUPPLIERS.find((x) => x.id === p.supplierId);
                return (
                  <li key={p.id} className="flex items-baseline justify-between gap-3 py-2.5">
                    <button type="button" onClick={() => openSupplier(s.id)} className="min-w-0 truncate text-left text-base text-ink hover:underline decoration-ink-3/60">
                      {s.name}
                    </button>
                    <span className="num shrink-0 text-base text-ink">
                      {fmt(p.co2SavedT)} <span className="text-ink-3">t</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      </div>
    </>
  );
}

function niceMax(v) {
  const step = v <= 50 ? 10 : v <= 100 ? 25 : v <= 200 ? 40 : 100;
  return { max: Math.max(step, Math.ceil(v / step) * step), step };
}

function MonthlyChart({ data }) {
  const [showTable, setShowTable] = useState(false);
  const { max, step } = niceMax(Math.max(...data.map(([, v]) => v)));
  const ticks = [];
  for (let t = 0; t <= max; t += step) ticks.push(t);
  const total = data.reduce((a, [, v]) => a + v, 0);

  return (
    <div className="mt-4">
      <div className="relative h-52 pl-9" role="img" aria-label={`Bar chart, CO₂ avoided per month in tonnes, total ${fmt(total)}. Highest in ${data.reduce((a, b) => (b[1] > a[1] ? b : a))[0]}.`}>
        {/* grid */}
        <div className="absolute inset-y-0 left-9 right-0" aria-hidden="true">
          {ticks.map((t) => (
            <div key={t} className="absolute inset-x-0 border-t border-line" style={{ bottom: `${(t / max) * 100}%` }}>
              <span className="num absolute -left-9 -translate-y-1/2 w-7 text-right text-xs text-ink-3">{t}</span>
            </div>
          ))}
        </div>
        {/* bars */}
        <ol className="relative flex h-full items-end gap-[2px]" aria-hidden="true">
          {data.map(([m, v]) => (
            <li key={m} className="group relative flex h-full flex-1 items-end justify-center">
              <span
                className="block w-full max-w-[28px] rounded-t-[4px] bg-accent/80 transition-colors group-hover:bg-accent"
                style={{ height: `${(v / max) * 100}%` }}
              />
              <span className="num pointer-events-none absolute z-10 -translate-y-1 whitespace-nowrap rounded bg-ink px-1.5 py-0.5 text-xs text-surface opacity-0 transition-opacity group-hover:opacity-100" style={{ bottom: `${(v / max) * 100}%` }}>
                {m} · {v} t
              </span>
            </li>
          ))}
        </ol>
      </div>
      <ol className="mt-2 flex gap-[2px] pl-9" aria-hidden="true">
        {data.map(([m]) => (
          <li key={m} className="flex-1 text-center text-xs text-ink-3">
            <span className="hidden sm:inline">{m}</span>
            <span className="sm:hidden">{m[0]}</span>
          </li>
        ))}
      </ol>
      <button type="button" className="mt-3 text-sm font-medium text-accent hover:underline" aria-expanded={showTable} onClick={() => setShowTable((x) => !x)}>
        {showTable ? 'Hide table' : 'Show as table'}
      </button>
      {showTable && (
        <table className="mt-2 w-full max-w-sm text-sm">
          <caption className="sr-only">CO₂ avoided per month, tonnes</caption>
          <thead>
            <tr className="border-b border-line text-left text-ink-3">
              <th scope="col" className="py-1 font-medium">Month</th>
              <th scope="col" className="py-1 text-right font-medium">Tonnes</th>
            </tr>
          </thead>
          <tbody>
            {data.map(([m, v]) => (
              <tr key={m} className="border-b border-line">
                <th scope="row" className="py-1 text-left font-normal text-ink-2">{m}</th>
                <td className="num py-1 text-right text-ink">{v}</td>
              </tr>
            ))}
            <tr>
              <th scope="row" className="py-1 text-left font-medium text-ink">Total</th>
              <td className="num py-1 text-right font-medium text-ink">{fmt(total)}</td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}
