import React from 'react';
import { CERTIFICATIONS } from './data.js';

const nf = new Intl.NumberFormat('en-GB');
export const fmt = (n) => nf.format(n);
export const eur = (n) =>
  n >= 1e6 ? `€${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `€${nf.format(Math.round(n / 1e3))}K` : `€${nf.format(n)}`;
export const leadLabel = ([a, b]) => (a === b ? `${a} wk` : `${a}–${b} wk`);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const monthLabel = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};

export const cn = (...xs) => xs.filter(Boolean).join(' ');

/** Certifications as a row of care-label style code tiles. */
export function CertTiles({ certs, max = certs.length, className }) {
  const shown = certs.slice(0, max);
  const rest = certs.length - shown.length;
  return (
    <ul className={cn('flex flex-wrap gap-1', className)} aria-label="Certifications">
      {shown.map((c) => {
        const meta = CERTIFICATIONS[c] || { code: c, name: c };
        return (
          <li key={c} className="cert-tile" title={meta.name}>
            <span aria-hidden="true">{meta.code}</span>
            <span className="sr-only">{meta.name}</span>
          </li>
        );
      })}
      {rest > 0 && (
        <li className="text-xs text-ink-3 self-center pl-0.5" title={certs.slice(max).join(', ')}>
          +{rest}
          <span className="sr-only"> more</span>
        </li>
      )}
    </ul>
  );
}

/** Value on a fixed 0..max scale. Same scale wherever the metric appears. */
export function Bar({ value, max = 100, mark, width = 'w-12', tone = 'accent', label }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <span className={cn('relative inline-block h-1 rounded-full bg-line', width)} aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label}>
      <span
        className={cn('absolute inset-y-0 left-0 rounded-full', tone === 'accent' ? 'bg-accent' : 'bg-ink-3')}
        style={{ width: `${pct}%` }}
      />
      {mark != null && (
        <span
          className="absolute -top-1 -bottom-1 w-px bg-ink-2"
          style={{ left: `${Math.min(100, (mark / max) * 100)}%` }}
        />
      )}
    </span>
  );
}

export function Score({ value }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="num font-semibold text-ink w-6 text-right">{value}</span>
      <Bar value={value} />
    </span>
  );
}

const RISK = {
  low: { label: 'Low', dot: 'bg-ink-3', text: 'text-ink-2' },
  medium: { label: 'Medium', dot: 'bg-warn', text: 'text-warn' },
  high: { label: 'High', dot: 'bg-crit', text: 'text-crit' },
};
export function Risk({ level }) {
  const r = RISK[level] || RISK.low;
  return (
    <span className={cn('inline-flex items-center gap-1.5 font-medium', r.text)}>
      <span className={cn('dot', r.dot)} aria-hidden="true" />
      {r.label}
    </span>
  );
}

const STATUS = {
  active: { label: 'Active', dot: 'bg-accent', text: 'text-ink' },
  pending: { label: 'Pending', dot: 'bg-warn', text: 'text-ink' },
};
export function Status({ value }) {
  const s = STATUS[value] || STATUS.active;
  return (
    <span className={cn('inline-flex items-center gap-1.5', s.text)}>
      <span className={cn('dot', s.dot)} aria-hidden="true" />
      {s.label}
    </span>
  );
}

export function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className="flex flex-col items-center text-center px-6 py-14 md:py-20">
      {Icon && (
        <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong text-ink-3">
          <Icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.75} />
        </span>
      )}
      <h2 className="text-md font-semibold text-ink">{title}</h2>
      {children && <div className="mt-1.5 max-w-[46ch] text-base text-ink-2">{children}</div>}
      {action && <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  );
}

export function PageHeader({ title, meta, actions }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pb-4">
      <div className="min-w-0">
        <h1 className="text-xl font-semibold tracking-[-0.01em] text-ink">{title}</h1>
        {meta && <p className="mt-0.5 text-base text-ink-3">{meta}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

/** A row of figures separated by hairlines (not a grid of hero tiles). */
export function StatStrip({ items }) {
  return (
    <dl className="panel grid grid-cols-2 md:flex md:divide-x divide-line overflow-hidden">
      {items.map((it, i) => (
        <div
          key={it.label}
          className={cn(
            'flex-1 min-w-0 px-4 py-3',
            i % 2 === 1 && 'border-l border-line md:border-l-0',
            i >= 2 && 'border-t border-line md:border-t-0',
            items.length % 2 === 1 && i === items.length - 1 && 'col-span-2'
          )}
        >
          <dt className="label truncate">{it.label}</dt>
          <dd className="mt-1 flex items-baseline gap-1.5">
            <span className="num text-xl font-semibold tracking-[-0.01em] text-ink">{it.value}</span>
            {it.unit && <span className="text-sm text-ink-3">{it.unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
