import React, { useEffect, useRef } from 'react';
import { X, BadgeCheck, Star, MessageSquare, Columns3, Check } from 'lucide-react';
import { CATEGORY_AVG, CERTIFICATIONS } from '../data.js';
import { Bar, Risk, Status, fmt, leadLabel, monthLabel, cn } from '../ui.jsx';

/**
 * Supplier profile as a native modal <dialog>: the browser makes the page behind it
 * inert (focus stays inside) and Esc closes it. Focus returns to the opener on close.
 */
export default function SupplierSheet({
  supplier,
  onClose,
  inCompare,
  compareFull,
  toggleCompare,
  saved,
  toggleSaved,
  partnership,
  notify,
  goCompare,
  toastNode,
}) {
  const ref = useRef(null);
  const opener = useRef(null);
  const last = useRef(supplier);
  if (supplier) last.current = supplier;
  const s = supplier || last.current;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (supplier && !d.open) {
      opener.current = document.activeElement;
      d.showModal();
      d.querySelector('[data-autofocus]')?.focus();
      document.documentElement.style.overflow = 'hidden';
    } else if (!supplier && d.open) {
      d.close();
    }
  }, [supplier]);

  useEffect(() => {
    const d = ref.current;
    const onCloseEvt = () => {
      document.documentElement.style.overflow = '';
      onClose();
      const el = opener.current;
      if (el && document.contains(el)) el.focus();
    };
    d.addEventListener('close', onCloseEvt);
    return () => d.removeEventListener('close', onCloseEvt);
  }, [onClose]);

  const co2Delta = s ? Math.round((1 - s.co2 / CATEGORY_AVG.co2) * 100) : 0;
  const waterDelta = s ? Math.round((1 - s.water / CATEGORY_AVG.water) * 100) : 0;

  return (
    <dialog
      ref={ref}
      className="sheet fixed inset-0 h-dvh w-full"
      aria-labelledby="sheet-title"
      onClick={(e) => {
        // Click on the backdrop area (the dialog itself, outside the panel) closes it.
        if (e.target === e.currentTarget) ref.current.close();
      }}
    >
      {s && (
        <div className="sheet-body absolute inset-x-0 bottom-0 top-8 flex flex-col overflow-hidden rounded-t-xl border border-line bg-surface md:inset-y-0 md:left-auto md:right-0 md:top-0 md:w-[520px] md:rounded-none md:border-y-0 md:border-r-0">
          {/* Header */}
          <div className="flex items-start gap-3 border-b border-line px-5 pb-4 pt-4 md:px-6 md:pt-5">
            <div className="min-w-0 flex-1">
              <h2 id="sheet-title" className="text-lg font-semibold leading-snug tracking-[-0.01em] text-ink">
                {s.name}
              </h2>
              <p className="mt-0.5 text-base text-ink-2">
                {s.industry} · {s.city}, {s.country}
              </p>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                {s.verified ? (
                  <span className="inline-flex items-center gap-1 font-medium text-ink-2">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> Verified
                  </span>
                ) : (
                  <span className="text-ink-3">Not yet verified</span>
                )}
                <span className="text-ink-3">Founded {s.founded}</span>
                {partnership && (
                  <span className="text-ink-2">
                    Your partner: <Status value={partnership.status} />
                  </span>
                )}
              </p>
            </div>
            <button type="button" data-autofocus onClick={() => ref.current.close()} className="btn-icon btn btn-ghost -mr-2 -mt-1" aria-label="Close supplier profile">
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 md:px-6">
            <p className="max-w-[62ch] text-base text-ink-2">{s.description}</p>

            <Section title="Environmental figures">
              <dl className="divide-y divide-line rounded-lg border border-line">
                <Figure label="Sustainability score" value={s.score} unit="/ 100">
                  <Bar value={s.score} width="w-full" />
                </Figure>
                <Figure
                  label="CO₂ per unit"
                  value={s.co2.toFixed(1)}
                  unit="kg"
                  note={`${co2Delta}% below category average of ${CATEGORY_AVG.co2} kg`}
                >
                  <Bar value={s.co2} max={3} mark={CATEGORY_AVG.co2} width="w-full" tone="ink" />
                </Figure>
                <Figure
                  label="Water per unit"
                  value={s.water}
                  unit="L"
                  note={waterDelta > 0 ? `${waterDelta}% below category average of ${CATEGORY_AVG.water} L` : `At category average of ${CATEGORY_AVG.water} L`}
                >
                  <Bar value={s.water} max={30} mark={CATEGORY_AVG.water} width="w-full" tone="ink" />
                </Figure>
              </dl>
              <p className="mt-2 text-xs text-ink-3">Thin vertical line: category average. Shorter bar is better for CO₂ and water.</p>
            </Section>

            <Section title="Certifications">
              <ul className="space-y-1.5">
                {s.certifications.map((c) => {
                  const meta = CERTIFICATIONS[c] || { code: c, name: c };
                  return (
                    <li key={c} className="flex items-center gap-2.5 text-base text-ink">
                      <span className="cert-tile w-11" aria-hidden="true">
                        {meta.code}
                      </span>
                      {meta.name}
                    </li>
                  );
                })}
              </ul>
            </Section>

            <Section title="Risk">
              <dl className="grid grid-cols-3 gap-3">
                {Object.entries(s.risk).map(([k, v]) => (
                  <div key={k}>
                    <dt className="label capitalize">{k}</dt>
                    <dd className="mt-0.5 text-base">
                      <Risk level={v} />
                    </dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title="Commercial">
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
                <Fact label="Lead time" value={leadLabel(s.lead)} />
                <Fact label="Minimum order" value={s.minOrder} />
                <Fact label="Replies within" value={`${s.responseHours} h`} />
                <Fact label="Price index" value={`${s.priceIndex.toFixed(2)}×`} hint="Relative to conventional equivalent" />
                <Fact label="Employees" value={fmt(s.employees)} />
                <Fact label="Revenue" value={`€${fmt(s.revenueM)}M`} />
              </dl>
            </Section>

            <Section title="Specialties">
              <p className="text-base text-ink">{s.specialties.join(' · ')}</p>
            </Section>

            <Section title="Highlights">
              <ul className="space-y-1.5">
                {s.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-base text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </Section>

            <p className="mt-8 text-xs text-ink-3">
              Demo profile. {s.name} is a fictional company; all figures are illustrative.
              {partnership && ` Partnership since ${monthLabel(partnership.since)}.`}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 border-t border-line bg-surface px-5 py-3 pb-[max(12px,env(safe-area-inset-bottom))] md:px-6">
            <button
              type="button"
              className="btn btn-primary h-10 flex-1 md:h-9 md:flex-none"
              onClick={() => notify('Quote requests are not available in this demo.')}
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Request quote
            </button>
            <button
              type="button"
              className={cn('btn btn-secondary h-10 flex-1 md:h-9 md:flex-none', inCompare && 'border-accent/60 text-accent')}
              aria-pressed={inCompare}
              disabled={!inCompare && compareFull}
              title={!inCompare && compareFull ? 'Compare holds up to 3 suppliers' : undefined}
              onClick={() => toggleCompare(s.id)}
            >
              {inCompare ? <Check className="h-4 w-4" aria-hidden="true" /> : <Columns3 className="h-4 w-4" aria-hidden="true" />}
              {inCompare ? 'In compare' : 'Add to compare'}
            </button>
            {inCompare && (
              <button type="button" className="btn btn-ghost hidden h-9 sm:inline-flex" onClick={goCompare}>
                Open compare
              </button>
            )}
            <button
              type="button"
              className={cn('btn btn-secondary btn-icon ml-auto h-10 w-10 md:h-9 md:w-9', saved && 'text-accent border-accent/60')}
              aria-pressed={saved}
              aria-label={saved ? 'Saved. Remove from saved' : 'Save supplier'}
              onClick={() => toggleSaved(s.id)}
            >
              <Star className={cn('h-4 w-4', saved && 'fill-current')} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
      {supplier && toastNode}
    </dialog>
  );
}

function Section({ title, children }) {
  return (
    <section className="mt-7">
      <h3 className="mb-2.5 text-sm font-semibold text-ink">{title}</h3>
      {children}
    </section>
  );
}

function Figure({ label, value, unit, note, children }) {
  return (
    <div className="px-4 py-3">
      <div className="flex items-baseline justify-between gap-3">
        <dt className="text-base text-ink-2">{label}</dt>
        <dd className="num shrink-0 text-base font-semibold text-ink">
          {value} <span className="font-normal text-ink-3">{unit}</span>
        </dd>
      </div>
      <dd className="mt-2 flex" aria-hidden="true">{children}</dd>
      {note && <dd className="mt-1.5 text-sm text-ink-3">{note}</dd>}
    </div>
  );
}

function Fact({ label, value, hint }) {
  return (
    <div>
      <dt className="label">{label}</dt>
      <dd className="num mt-0.5 text-base text-ink" title={hint}>
        {value}
      </dd>
    </div>
  );
}
