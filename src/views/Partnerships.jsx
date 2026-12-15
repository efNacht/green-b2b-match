import React, { useState } from 'react';
import { Handshake, Download, Trash2 } from 'lucide-react';
import { SUPPLIERS } from '../data.js';
import { EmptyState, PageHeader, Status, eur, fmt, monthLabel, cn } from '../ui.jsx';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'pending', label: 'Pending' },
];

function exportCsv(rows) {
  const head = ['Supplier', 'Country', 'Status', 'Since', 'CO2 avoided (t)', 'Spend (EUR)', 'Risk score'];
  const lines = rows.map(({ p, s }) => [s.name, s.country, p.status, p.since, p.co2SavedT, p.spendEur, p.riskScore]);
  const csv = ['# Demo data: fictional companies and figures', head, ...lines]
    .map((r) => (Array.isArray(r) ? r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',') : r))
    .join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: 'partnerships-demo.csv' });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function PartnershipsView({ partnerships, removePartnership, openSupplier, go, notify }) {
  const [filter, setFilter] = useState('all');
  const all = partnerships.map((p) => ({ p, s: SUPPLIERS.find((x) => x.id === p.supplierId) }));
  const rows = filter === 'all' ? all : all.filter(({ p }) => p.status === filter);

  const active = partnerships.filter((p) => p.status === 'active');
  const totals = {
    co2: rows.reduce((a, { p }) => a + p.co2SavedT, 0),
    spend: rows.reduce((a, { p }) => a + p.spendEur, 0),
  };
  const avgRisk = active.length ? Math.round(active.reduce((a, p) => a + p.riskScore, 0) / active.length) : 0;

  if (partnerships.length === 0) {
    return (
      <>
        <PageHeader title="Partnerships" />
        <div className="panel">
          <EmptyState
            icon={Handshake}
            title="No partnerships"
            action={
              <button type="button" className="btn btn-primary" onClick={() => go('suppliers')}>
                Find suppliers
              </button>
            }
          >
            Suppliers you work with appear here with their CO₂ savings, spend and risk score. Start from the supplier list.
          </EmptyState>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Partnerships"
        meta={`${active.length} active · ${partnerships.length - active.length} pending · year to date`}
        actions={
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              exportCsv(all);
              notify('Downloaded partnerships-demo.csv');
            }}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Export CSV
          </button>
        }
      />



      <div className="mb-3 flex items-center justify-between gap-3">
        <div role="group" aria-label="Filter by status" className="inline-flex rounded-md border border-line-strong bg-surface p-0.5">
          {FILTERS.map((f) => {
            const count = f.id === 'all' ? all.length : all.filter(({ p }) => p.status === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  'h-7 rounded px-2.5 text-sm font-medium transition-colors',
                  filter === f.id ? 'bg-ink text-surface' : 'text-ink-2 hover:bg-ink/[0.05] hover:text-ink'
                )}
              >
                {f.label} <span className={cn('num', filter === f.id ? 'text-surface/70' : 'text-ink-3')}>{count}</span>
              </button>
            );
          })}
        </div>
        <p className="hidden text-sm text-ink-3 sm:block">Risk score: 0 is lowest risk.</p>
      </div>

      {rows.length === 0 ? (
        <div className="panel">
          <EmptyState title={`No ${filter} partnerships`}>
            <button type="button" className="font-medium text-accent hover:underline" onClick={() => setFilter('all')}>
              Show all partnerships
            </button>
          </EmptyState>
        </div>
      ) : (
        <>
        <div className="panel relative hidden overflow-x-auto md:block">
          <table className="w-full min-w-[640px] border-collapse text-base">
            <caption className="sr-only">Partnerships with CO₂ avoided, spend and risk score</caption>
            <thead>
              <tr className="border-b border-line bg-sunken text-left text-xs font-medium text-ink-3">
                <th scope="col" className="py-2 pl-4 pr-3 font-medium">Supplier</th>
                <th scope="col" className="py-2 pr-3 font-medium">Status</th>
                <th scope="col" className="py-2 pr-3 font-medium">Since</th>
                <th scope="col" className="py-2 pr-3 text-right font-medium">CO₂ avoided</th>
                <th scope="col" className="py-2 pr-3 text-right font-medium">Spend</th>
                <th scope="col" className="py-2 pr-3 text-right font-medium">Risk score</th>
                <th scope="col" className="w-12 py-2 pr-2">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ p, s }) => (
                <tr key={p.id} className="border-b border-line last:border-b-0 hover:bg-sunken">
                  <td className="py-2.5 pl-4 pr-3">
                    <button type="button" onClick={() => openSupplier(s.id)} className="text-left font-medium text-ink hover:underline decoration-ink-3/60">
                      {s.name}
                    </button>
                    <div className="text-sm text-ink-3">{s.country}</div>
                  </td>
                  <td className="py-2.5 pr-3">
                    <Status value={p.status} />
                  </td>
                  <td className="num py-2.5 pr-3 text-ink-2">{monthLabel(p.since)}</td>
                  <td className="num py-2.5 pr-3 text-right text-ink">
                    {p.status === 'pending' ? <span className="text-ink-3">—</span> : <>{fmt(p.co2SavedT)} <span className="text-ink-3">t</span></>}
                  </td>
                  <td className="num py-2.5 pr-3 text-right text-ink">{p.status === 'pending' ? <span className="text-ink-3">—</span> : eur(p.spendEur)}</td>
                  <td className="num py-2.5 pr-3 text-right text-ink">{p.riskScore}</td>
                  <td className="py-2.5 pr-2 text-right">
                    <button
                      type="button"
                      onClick={() => removePartnership(p.id)}
                      className="btn btn-ghost btn-icon text-ink-3 hover:text-crit"
                      aria-label={`Remove ${s.name} from partnerships`}
                      title="Remove"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            {filter !== 'pending' && (
              <tfoot>
                <tr className="border-t border-line-strong bg-sunken font-medium">
                  <th scope="row" colSpan={3} className="py-2.5 pl-4 pr-3 text-left text-sm font-medium text-ink-2">
                    Total, {rows.length} {rows.length === 1 ? 'partnership' : 'partnerships'}
                  </th>
                  <td className="num py-2.5 pr-3 text-right text-ink">
                    {fmt(totals.co2)} <span className="font-normal text-ink-3">t</span>
                  </td>
                  <td className="num py-2.5 pr-3 text-right text-ink">{eur(totals.spend)}</td>
                  <td className="num py-2.5 pr-3 text-right text-ink" title="Average risk score of active partners">
                    <span className="font-normal text-ink-3">avg </span>
                    {avgRisk}
                  </td>
                  <td />
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* Phones: stacked list */}
        <ul className="panel divide-y divide-line md:hidden">
          {rows.map(({ p, s }) => (
            <li key={p.id} className="flex items-start gap-2 py-3 pl-4 pr-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <button type="button" onClick={() => openSupplier(s.id)} className="min-w-0 truncate text-left font-medium text-ink">
                    {s.name}
                  </button>
                  <span className="shrink-0 text-sm">
                    <Status value={p.status} />
                  </span>
                </div>
                <dl className="num mt-1.5 grid grid-cols-4 gap-2 text-sm">
                  <div>
                    <dt className="text-xs text-ink-3">Since</dt>
                    <dd className="text-ink-2">{monthLabel(p.since)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-3">CO₂</dt>
                    <dd className="text-ink">{p.status === 'pending' ? '—' : `${fmt(p.co2SavedT)} t`}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-3">Spend</dt>
                    <dd className="text-ink">{p.status === 'pending' ? '—' : eur(p.spendEur)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-3">Risk</dt>
                    <dd className="text-ink">{p.riskScore}</dd>
                  </div>
                </dl>
              </div>
              <button
                type="button"
                onClick={() => removePartnership(p.id)}
                className="btn btn-ghost btn-icon h-10 w-10 shrink-0 text-ink-3 hover:text-crit"
                aria-label={`Remove ${s.name} from partnerships`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
          {filter !== 'pending' && (
            <li className="num flex justify-between gap-3 bg-sunken px-4 py-2.5 text-sm">
              <span className="font-medium text-ink-2">Total</span>
              <span className="text-ink">
                {fmt(totals.co2)} t · {eur(totals.spend)} · avg risk {avgRisk}
              </span>
            </li>
          )}
        </ul>
        </>
      )}
    </>
  );
}
