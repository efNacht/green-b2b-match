import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUp, ArrowDown, ChevronsUpDown, SlidersHorizontal, SearchX, Star, BadgeCheck } from 'lucide-react';
import { SUPPLIERS, CERTIFICATIONS } from '../data.js';
import { CertTiles, Score, EmptyState, PageHeader, leadLabel, cn } from '../ui.jsx';

const INDUSTRIES = [...new Set(SUPPLIERS.map((s) => s.industry))].sort();
const COUNTRIES = [...new Set(SUPPLIERS.map((s) => s.country))].sort();
const CERTS = Object.keys(CERTIFICATIONS).filter((c) => SUPPLIERS.some((s) => s.certifications.includes(c)));
const SUGGESTIONS = ['recycled cotton', 'packaging', 'wool'];

const SORTERS = {
  name: (s) => s.name.toLowerCase(),
  score: (s) => s.score,
  co2: (s) => s.co2,
  water: (s) => s.water,
  lead: (s) => s.lead[0] + s.lead[1] / 100,
};
const SORT_OPTIONS = [
  { value: 'score:desc', label: 'Score, high to low' },
  { value: 'co2:asc', label: 'CO₂ per unit, low to high' },
  { value: 'water:asc', label: 'Water per unit, low to high' },
  { value: 'lead:asc', label: 'Lead time, shortest first' },
  { value: 'name:asc', label: 'Name, A to Z' },
];

const norm = (t) => t.toLowerCase().replace(/₂/g, '2');

export function filterSuppliers(query, filters) {
  const q = norm(query.trim());
  return SUPPLIERS.filter((s) => {
    if (filters.industry && s.industry !== filters.industry) return false;
    if (filters.country && s.country !== filters.country) return false;
    if (filters.cert && !s.certifications.includes(filters.cert)) return false;
    if (!q) return true;
    const hay = norm(
      [s.name, s.city, s.country, s.industry, s.description, ...s.specialties, ...s.certifications].join(' ')
    );
    return q.split(/\s+/).every((w) => hay.includes(w));
  });
}

export default function SuppliersView({ query, setQuery, filters, setFilters, sort, setSort, openSupplier, compareIds, toggleCompare, savedIds }) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const rows = useMemo(() => {
    const list = filterSuppliers(query, filters);
    const get = SORTERS[sort.key];
    const dir = sort.dir === 'asc' ? 1 : -1;
    return [...list].sort((a, b) => (get(a) > get(b) ? dir : get(a) < get(b) ? -dir : a.id - b.id));
  }, [query, filters, sort]);

  const activeFilters = Object.values(filters).filter(Boolean).length;
  const anyActive = activeFilters > 0 || query.trim() !== '';
  const clearAll = () => {
    setQuery('');
    setFilters({ industry: '', cert: '', country: '' });
  };
  const setFilter = (k) => (e) => setFilters((f) => ({ ...f, [k]: e.target.value }));

  const toggleSort = (key) =>
    setSort((s) =>
      s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: key === 'score' ? 'desc' : 'asc' }
    );

  const compareFull = compareIds.length >= 3;

  const selects = (
    <>
      <FilterSelect label="Industry" value={filters.industry} onChange={setFilter('industry')} all="All industries" options={INDUSTRIES} />
      <FilterSelect
        label="Certification"
        value={filters.cert}
        onChange={setFilter('cert')}
        all="Any certification"
        options={CERTS}
        optionLabel={(c) => `${CERTIFICATIONS[c].code} · ${CERTIFICATIONS[c].name}`}
        className="md:w-48"
      />
      <FilterSelect label="Country" value={filters.country} onChange={setFilter('country')} all="All countries" options={COUNTRIES} />
    </>
  );

  return (
    <>
      <PageHeader
        title="Suppliers"
        meta={
          <span className="num" aria-live="polite">
            {rows.length === SUPPLIERS.length ? `${SUPPLIERS.length} suppliers` : `${rows.length} of ${SUPPLIERS.length} suppliers`}
            {compareIds.length > 0 && ` · ${compareIds.length} selected to compare`}
          </span>
        }
      />

      {/* Toolbar */}
      <div className="mb-3 flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center" role="search">
        <div className="flex gap-2 md:contents">
          <label className="relative flex-1 md:flex-none md:w-56 xl:w-72">
            <span className="sr-only">Search suppliers</span>
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search suppliers"
              className="field w-full pl-8 pr-8 h-10 md:h-8"
              autoComplete="off"
              spellCheck="false"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-1 top-1/2 -translate-y-1/2 rounded p-1.5 text-ink-3 hover:bg-ink/[0.06] hover:text-ink"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </label>
          <button
            type="button"
            className="btn btn-secondary h-10 md:hidden"
            aria-expanded={filtersOpen}
            aria-controls="mobile-filters"
            onClick={() => setFiltersOpen((o) => !o)}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters
            {activeFilters > 0 && <span className="num rounded-full bg-accent px-1.5 text-xs leading-[18px] text-accent-ink">{activeFilters}</span>}
          </button>
        </div>

        <div className="hidden md:contents">{selects}</div>
        {anyActive && (
          <button type="button" className="btn btn-ghost hidden md:inline-flex" onClick={clearAll}>
            Clear all
          </button>
        )}

        {filtersOpen && (
          <div id="mobile-filters" className="panel grid grid-cols-1 gap-3 p-3 md:hidden">
            {selects}
            <label className="flex flex-col gap-1">
              <span className="label">Sort by</span>
              <select
                className="field h-10"
                value={`${sort.key}:${sort.dir}`}
                onChange={(e) => {
                  const [key, dir] = e.target.value.split(':');
                  setSort({ key, dir });
                }}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
            {anyActive && (
              <button type="button" className="btn btn-secondary h-10" onClick={clearAll}>
                Clear search and filters
              </button>
            )}
          </div>
        )}
      </div>

      {rows.length === 0 ? (
        <div className="panel">
          <EmptyState
            icon={SearchX}
            title={query.trim() ? `No suppliers match “${query.trim()}”` : 'No suppliers match these filters'}
            action={
              <>
                <button type="button" className="btn btn-primary" onClick={clearAll}>
                  Clear search and filters
                </button>
              </>
            }
          >
            <p>Search looks at names, places, materials and certifications. Try fewer words, or one of these:</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-1.5">
              {SUGGESTIONS.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    className="rounded-full border border-line-strong px-2.5 py-1 text-sm text-ink-2 hover:border-ink-3 hover:text-ink"
                    onClick={() => {
                      setFilters({ industry: '', cert: '', country: '' });
                      setQuery(s);
                    }}
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </EmptyState>
        </div>
      ) : (
        <>
          {/* Desktop and tablet: table */}
          <div className="panel relative hidden md:block overflow-hidden">
            <table className="w-full table-fixed border-collapse text-base">
              <caption className="sr-only">Suppliers. Column headers sort the list. Select a supplier name to open its profile.</caption>
              <thead>
                <tr className="border-b border-line bg-sunken text-left">
                  <th scope="col" className="w-11 py-2 pl-4 pr-0">
                    <span className="sr-only">Compare</span>
                  </th>
                  <SortTh label="Supplier" k="name" sort={sort} onSort={toggleSort} />
                  <SortTh label="Score" k="score" sort={sort} onSort={toggleSort} className="w-[124px]" />
                  <SortTh label="CO₂ / unit" k="co2" sort={sort} onSort={toggleSort} align="right" className="w-[104px]" />
                  <SortTh label="Water / unit" k="water" sort={sort} onSort={toggleSort} align="right" className="hidden lg:table-cell w-[104px]" />
                  <SortTh label="Lead time" k="lead" sort={sort} onSort={toggleSort} align="right" className="w-[96px]" />
                  <th scope="col" className="hidden xl:table-cell w-[212px] py-2 pl-6 pr-4 text-xs font-medium text-ink-3">
                    Certifications
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => {
                  const selected = compareIds.includes(s.id);
                  return (
                    <tr
                      key={s.id}
                      onClick={() => openSupplier(s.id)}
                      className={cn(
                        'group cursor-pointer border-b border-line last:border-b-0 transition-colors',
                        selected ? 'bg-accent-soft/70 hover:bg-accent-soft' : 'hover:bg-sunken'
                      )}
                    >
                      <td className="py-0 pl-4 pr-0" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          className="h-4 w-4 cursor-pointer align-middle disabled:cursor-not-allowed"
                          checked={selected}
                          disabled={!selected && compareFull}
                          onChange={() => toggleCompare(s.id)}
                          aria-label={`Compare ${s.name}`}
                          title={!selected && compareFull ? 'Compare holds up to 3 suppliers' : undefined}
                        />
                      </td>
                      <td className="min-w-0 py-2.5 pl-2 pr-3">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openSupplier(s.id);
                            }}
                            className="truncate text-left font-medium text-ink hover:underline decoration-ink-3/60"
                          >
                            {s.name}
                          </button>
                          {s.verified && (
                            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-ink-3" aria-label="Verified" role="img" />
                          )}
                          {savedIds.includes(s.id) && <Star className="h-3.5 w-3.5 shrink-0 fill-current text-ink-3" aria-label="Saved" role="img" />}
                        </div>
                        <div className="truncate text-sm text-ink-3">
                          {s.city}, {s.country} · {s.industry}
                        </div>
                      </td>
                      <td className="py-2.5 pr-3">
                        <Score value={s.score} />
                      </td>
                      <td className="num py-2.5 pr-3 text-right text-ink">
                        {s.co2.toFixed(1)} <span className="text-ink-3">kg</span>
                      </td>
                      <td className="num hidden lg:table-cell py-2.5 pr-3 text-right text-ink">
                        {s.water} <span className="text-ink-3">L</span>
                      </td>
                      <td className="num py-2.5 pr-3 text-right text-ink-2">{leadLabel(s.lead)}</td>
                      <td className="hidden xl:table-cell py-2.5 pl-6 pr-4">
                        <CertTiles certs={s.certifications} max={4} className="flex-nowrap" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Phones: stacked list */}
          <ul className="panel divide-y divide-line md:hidden">
            {rows.map((s) => {
              const selected = compareIds.includes(s.id);
              return (
                <li key={s.id} className={cn('flex items-stretch', selected && 'bg-accent-soft/70')}>
                  <button type="button" onClick={() => openSupplier(s.id)} className="min-w-0 flex-1 py-3 pl-4 pr-2 text-left">
                    <span className="flex items-center gap-1.5">
                      <span className="truncate font-medium text-ink">{s.name}</span>
                      {s.verified && <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-ink-3" aria-label="Verified" role="img" />}
                    </span>
                    <span className="block truncate text-sm text-ink-3">
                      {s.city}, {s.country} · {s.industry}
                    </span>
                    <span className="num mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-2">
                      <Score value={s.score} />
                      <span>
                        {s.co2.toFixed(1)} <span className="text-ink-3">kg CO₂</span>
                      </span>
                      <span>
                        {s.water} <span className="text-ink-3">L water</span>
                      </span>
                      <span>
                        {leadLabel(s.lead)} <span className="text-ink-3">lead</span>
                      </span>
                    </span>
                  </button>
                  <label className="flex w-12 shrink-0 cursor-pointer items-center justify-center">
                    <input
                      type="checkbox"
                      className="h-5 w-5"
                      checked={selected}
                      disabled={!selected && compareFull}
                      onChange={() => toggleCompare(s.id)}
                      aria-label={`Compare ${s.name}`}
                    />
                  </label>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-sm text-ink-3">
            Tick up to three suppliers to compare them side by side. CO₂ and water are per unit of output, as reported by the supplier (demo values).
          </p>
        </>
      )}
    </>
  );
}

function FilterSelect({ label, value, onChange, all, options, optionLabel = (o) => o, className }) {
  return (
    <label className="flex flex-col gap-1 md:block">
      <span className="label md:sr-only">{label}</span>
      <select className={cn('field h-10 md:h-8', className || 'md:w-auto', value && 'md:border-accent/60 md:text-ink')} value={value} onChange={onChange}>
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {optionLabel(o)}
          </option>
        ))}
      </select>
    </label>
  );
}

function SortTh({ label, k, sort, onSort, align = 'left', className }) {
  const active = sort.key === k;
  const Icon = !active ? ChevronsUpDown : sort.dir === 'asc' ? ArrowUp : ArrowDown;
  return (
    <th
      scope="col"
      aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}
      className={cn('py-1.5 pr-3', k === 'name' && 'pl-2', align === 'right' && 'text-right', className)}
    >
      <button
        type="button"
        onClick={() => onSort(k)}
        className={cn(
          'inline-flex items-center gap-1 rounded px-1 -mx-1 py-0.5 text-xs font-medium transition-colors hover:text-ink',
          active ? 'text-ink' : 'text-ink-3',
          align === 'right' && 'flex-row-reverse'
        )}
      >
        {label}
        <Icon className={cn('h-3.5 w-3.5', active ? 'text-ink-2' : 'text-ink-3/70')} aria-hidden="true" />
      </button>
    </th>
  );
}
