import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, Columns3, Handshake, ChartColumn, Info, X } from 'lucide-react';
import { SUPPLIERS, INITIAL_PARTNERSHIPS } from './data.js';
import { cn } from './ui.jsx';
import SuppliersView from './views/Suppliers.jsx';
import SupplierSheet from './views/SupplierSheet.jsx';
import CompareView from './views/Compare.jsx';
import PartnershipsView from './views/Partnerships.jsx';
import ImpactView from './views/Impact.jsx';

export const COMPARE_MAX = 3;

const ROUTES = ['suppliers', 'compare', 'partnerships', 'impact'];
const TITLES = {
  suppliers: 'Suppliers',
  compare: 'Compare',
  partnerships: 'Partnerships',
  impact: 'Impact',
};
const readRoute = () => {
  const r = window.location.hash.replace(/^#\/?/, '');
  return ROUTES.includes(r) ? r : 'suppliers';
};

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [compareIds, setCompareIds] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [partnerships, setPartnerships] = useState(INITIAL_PARTNERSHIPS);
  const [openId, setOpenId] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  // Search state lives here so it survives switching tabs.
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ industry: '', cert: '', country: '' });
  const [sort, setSort] = useState({ key: 'score', dir: 'desc' });

  useEffect(() => {
    const on = () => setRoute(readRoute());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  useEffect(() => {
    document.title = `${TITLES[route]} · Green B2B Match (demo)`;
  }, [route]);

  const go = useCallback((r) => {
    if (window.location.hash !== `#/${r}`) window.location.hash = `/${r}`;
    setRoute(r);
    window.scrollTo({ top: 0 });
  }, []);

  const notify = useCallback((message, action) => {
    clearTimeout(toastTimer.current);
    setToast({ message, action, key: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), action ? 6000 : 4000);
  }, []);

  const toggleCompare = useCallback(
    (id) => {
      setCompareIds((prev) => {
        if (prev.includes(id)) return prev.filter((x) => x !== id);
        if (prev.length >= COMPARE_MAX) {
          notify(`Compare holds up to ${COMPARE_MAX} suppliers. Remove one first.`);
          return prev;
        }
        return [...prev, id];
      });
    },
    [notify]
  );

  const toggleSaved = useCallback((id) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const removePartnership = useCallback(
    (pid) => {
      const idx = partnerships.findIndex((p) => p.id === pid);
      if (idx < 0) return;
      const removed = partnerships[idx];
      const name = SUPPLIERS.find((s) => s.id === removed.supplierId)?.name;
      setPartnerships((prev) => prev.filter((p) => p.id !== pid));
      notify(`Removed ${name} from partnerships.`, {
        label: 'Undo',
        run: () =>
          setPartnerships((prev) => {
            if (prev.some((p) => p.id === pid)) return prev;
            const next = [...prev];
            next.splice(Math.min(idx, next.length), 0, removed);
            return next;
          }),
      });
    },
    [partnerships, notify]
  );

  const openSupplier = useMemo(() => SUPPLIERS.find((s) => s.id === openId) || null, [openId]);
  const activeCount = partnerships.filter((p) => p.status === 'active').length;

  const nav = [
    { id: 'suppliers', label: 'Suppliers', icon: Search, count: SUPPLIERS.length },
    { id: 'compare', label: 'Compare', icon: Columns3, count: compareIds.length || null },
    { id: 'partnerships', label: 'Partnerships', icon: Handshake, count: partnerships.length || null },
    { id: 'impact', label: 'Impact', icon: ChartColumn },
  ];

  const shared = {
    go,
    notify,
    openSupplier: setOpenId,
    compareIds,
    toggleCompare,
    savedIds,
  };

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[232px_minmax(0,1fr)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-ink focus:shadow"
      >
        Skip to content
      </a>

      <Sidebar nav={nav} route={route} go={go} />
      <MobileHeader nav={nav} route={route} go={go} />

      <div className="min-w-0 flex flex-col">
        <DemoStrip />
        <main id="main" tabIndex={-1} className="flex-1 w-full max-w-[1200px] px-4 pt-5 pb-28 md:px-6 md:pt-6 md:pb-12 lg:px-8 focus:outline-none">
          {route === 'suppliers' && (
            <SuppliersView
              {...shared}
              query={query}
              setQuery={setQuery}
              filters={filters}
              setFilters={setFilters}
              sort={sort}
              setSort={setSort}
            />
          )}
          {route === 'compare' && <CompareView {...shared} />}
          {route === 'partnerships' && (
            <PartnershipsView {...shared} partnerships={partnerships} removePartnership={removePartnership} activeCount={activeCount} />
          )}
          {route === 'impact' && <ImpactView {...shared} partnerships={partnerships} />}
        </main>
      </div>

      <BottomNav nav={nav} route={route} go={go} />

      <SupplierSheet
        supplier={openSupplier}
        onClose={() => setOpenId(null)}
        inCompare={openSupplier ? compareIds.includes(openSupplier.id) : false}
        compareFull={compareIds.length >= COMPARE_MAX}
        toggleCompare={toggleCompare}
        saved={openSupplier ? savedIds.includes(openSupplier.id) : false}
        toggleSaved={toggleSaved}
        partnership={openSupplier ? partnerships.find((p) => p.supplierId === openSupplier.id) : null}
        notify={notify}
        goCompare={() => {
          setOpenId(null);
          go('compare');
        }}
        toastNode={<Toast toast={toast} onClose={() => setToast(null)} inSheet />}
      />

      {/* While the sheet is open it renders the toast inside the dialog (top layer). */}
      {!openSupplier && <Toast toast={toast} onClose={() => setToast(null)} />}
    </div>
  );
}

function Mark({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" className="fill-accent" />
      <path d="M9 9.5h14v13H9z" fill="none" stroke="rgb(var(--accent-ink))" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12.5 19c0-4 2.6-6.5 7-6.8-.2 4.3-2.8 6.8-7 6.8Zm0 0 3.3-3.3" fill="none" stroke="rgb(var(--accent-ink))" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Brand() {
  return (
    <span className="flex items-center gap-2.5 min-w-0">
      <Mark className="h-7 w-7 shrink-0" />
      <span className="truncate text-md font-semibold tracking-[-0.01em] text-ink">Green B2B Match</span>
    </span>
  );
}

function Sidebar({ nav, route, go }) {
  return (
    <aside className="hidden lg:block border-r border-line bg-rail">
      <div className="sticky top-0 flex h-dvh flex-col px-3 py-4">
      <div className="px-2 pb-5">
        <Brand />
      </div>
      <nav aria-label="Main">
        <ul className="space-y-0.5">
          {nav.map((n) => {
            const active = route === n.id;
            return (
              <li key={n.id}>
                <a
                  href={`#/${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(n.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'group flex h-8 items-center gap-2.5 rounded-md px-2 text-base transition-colors',
                    active ? 'bg-surface text-ink font-medium shadow-[0_0_0_1px_rgb(var(--line))]' : 'text-ink-2 hover:bg-ink/[0.05] hover:text-ink'
                  )}
                >
                  <n.icon className={cn('h-4 w-4 shrink-0', active ? 'text-accent' : 'text-ink-3 group-hover:text-ink-2')} aria-hidden="true" />
                  <span className="flex-1">{n.label}</span>
                  {n.count != null && <span className="num text-sm text-ink-3">{n.count}</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto space-y-3 px-2">
        <div className="flex items-center gap-2.5 border-t border-line pt-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/[0.07] text-xs font-semibold text-ink-2" aria-hidden="true">
            AF
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-ink">Acme Fashion Co.</span>
            <span className="block truncate text-xs text-ink-3">Demo workspace</span>
          </span>
        </div>
      </div>
      </div>
    </aside>
  );
}

function MobileHeader({ nav, route, go }) {
  return (
    <header className="lg:hidden sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="flex h-12 items-center gap-6 px-4 md:px-6">
        <Brand />
        <nav aria-label="Main" className="hidden md:block ml-auto">
          <ul className="flex gap-1">
            {nav.map((n) => {
              const active = route === n.id;
              return (
                <li key={n.id}>
                  <a
                    href={`#/${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(n.id);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex h-8 items-center gap-1.5 rounded-md px-2.5 text-base transition-colors',
                      active ? 'bg-accent-soft text-ink font-medium' : 'text-ink-2 hover:bg-ink/[0.05] hover:text-ink'
                    )}
                  >
                    {n.label}
                    {n.count != null && n.id !== 'suppliers' && <span className="num text-sm text-ink-3">{n.count}</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function BottomNav({ nav, route, go }) {
  return (
    <nav aria-label="Main" className="md:hidden fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur-sm pb-safe">
      <ul className="grid grid-cols-4">
        {nav.map((n) => {
          const active = route === n.id;
          return (
            <li key={n.id}>
              <a
                href={`#/${n.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(n.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={cn('relative flex h-14 flex-col items-center justify-center gap-1 text-xs font-medium', active ? 'text-accent' : 'text-ink-3')}
              >
                <n.icon className="h-5 w-5" aria-hidden="true" strokeWidth={active ? 2.2 : 1.8} />
                {n.label}
                {n.count != null && n.id !== 'suppliers' && (
                  <span className="num absolute top-1 left-[calc(50%+5px)] min-w-[18px] rounded-full bg-ink px-1 ring-2 ring-surface text-center text-xs leading-[18px] text-surface">
                    {n.count}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function DemoStrip() {
  return (
    <div className="border-b border-line bg-sunken">
      <p className="mx-0 flex max-w-[1200px] items-center gap-2 px-4 py-2 text-sm text-ink-2 md:px-6 lg:px-8">
        <span className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-warn-soft px-1.5 py-0.5 text-xs font-semibold text-warn">
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          Demo data
        </span>
        <span className="min-w-0">
          Companies, figures and partnerships are fictional<span className="hidden sm:inline"> and shown for illustration only</span>.
        </span>
      </p>
    </div>
  );
}

function Toast({ toast, onClose, inSheet }) {
  return (
    <div
      className={cn(
        'pointer-events-none fixed inset-x-0 z-50 flex justify-center px-4 md:justify-end md:px-6',
        inSheet ? 'bottom-[84px] md:bottom-[76px]' : 'bottom-20 md:bottom-6'
      )}
      role="status"
      aria-live="polite"
    >
      {toast && (
        <div key={toast.key} className="toast-in pointer-events-auto flex max-w-md items-center gap-3 rounded-lg bg-ink py-2.5 pl-4 pr-2 text-base text-surface shadow-[0_8px_24px_-8px_rgb(0_0_0/0.35)]">
          <span className="min-w-0">{toast.message}</span>
          {toast.action && (
            <button
              type="button"
              className="shrink-0 rounded px-2 py-1 font-semibold text-surface underline underline-offset-2 hover:bg-surface/10"
              onClick={() => {
                toast.action.run();
                onClose();
              }}
            >
              {toast.action.label}
            </button>
          )}
          <button type="button" onClick={onClose} className="shrink-0 rounded p-1.5 text-surface/70 hover:bg-surface/10 hover:text-surface" aria-label="Dismiss notification">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
