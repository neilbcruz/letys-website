import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Package, TrendingUp } from 'lucide-react';
import { useInventorySnapshot } from '@/hooks/useStoreItems';
import { formatPrice, type StoreItem } from '@/services/inventory';
import { UNAVAILABLE_BY_STORE } from '@/data/products';
import { getInventoryLocations, getLocationByStoreId, getStoreStatus, type Location } from '@/data/locations';
import StockBadge from '@/components/ui/StockBadge';
import HeroBanner from '@/components/ui/HeroBanner';
import { LoadingSpinner } from '@/components/ui';
import { SEOHead, useGoogleAnalytics } from '@/components/seo';
import { ErrorState, EmptyState } from '@/components/layout';
import { getLocationIcon } from '@/lib/locationIcons';
import { cn } from '@/lib/utils';

const BRANCHES = getInventoryLocations();
const AGAPITA = getLocationByStoreId('agapita');

type BranchStock = { kind: 'reported'; item: StoreItem } | {
  kind: 'branch-missing' | 'not-carried' | 'item-missing';
};

function StoreStatusChip({ location, liveOpen }: { location: Location; liveOpen: boolean | null }) {
  const scheduled = getStoreStatus(location);
  const isOpen = liveOpen ?? scheduled.isOpen;
  const label = liveOpen === null || liveOpen === scheduled.isOpen
    ? scheduled.label
    : isOpen ? 'Open Now' : 'Closed';

  return (
    <span className={cn(
      'status-chip whitespace-nowrap',
      isOpen
        ? 'border-status-success-border bg-status-success-bg text-status-success-fg'
        : 'border-stroke-default bg-surface-muted text-fg-muted',
    )}>
      {label}
    </span>
  );
}

function BranchStockLabel({ stock }: { stock: BranchStock }) {
  if (stock.kind === 'reported') return <StockBadge stockDetails={stock.item.stockDetails} />;

  const labels = {
    'branch-missing': 'Branch stock not reported',
    'not-carried': 'Not carried',
    'item-missing': 'Item stock not reported',
  };
  return <span className="text-sm text-fg-muted">{labels[stock.kind]}</span>;
}

function DirectionsLink({ location }: { location: Location }) {
  return (
    <a href={location.mapLink} className="text-sm font-medium text-brand underline">
      Directions<span className="sr-only"> to {location.name}</span>
    </a>
  );
}

export default function ProductsAvailabilityPage() {
  useGoogleAnalytics();
  const [searchParams, setSearchParams] = useSearchParams();
  const exactProduct = searchParams.get('product');
  const [selectedCategory, setSelectedCategory] = useState('Main Products');
  const { data, dataUpdatedAt, isFetching, isPaused, isStale, error, refresh } = useInventorySnapshot();

  const branches = BRANCHES.map(location => ({
    location,
    store: data?.stores.find(store => store.id === location.storeId),
  }));
  const missingBranches = branches.filter(({ store }) => !store).map(({ location }) => location.name);
  const products = new Map<string, StoreItem>();
  const categorySet = new Set<string>();
  for (const { store } of branches) {
    for (const item of store?.items ?? []) {
      categorySet.add(item.category);
      if (!products.has(item.name)) products.set(item.name, item);
    }
  }
  const categories = [...categorySet].sort();
  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : '';
  const ready = data !== undefined && !isFetching && !isPaused && !error;
  const rows = ready ? [...products].sort(([a], [b]) => a.localeCompare(b)).flatMap(([name, product]) => {
    if (exactProduct !== null ? name !== exactProduct : activeCategory && product.category !== activeCategory) return [];

    const stock = branches.map(({ location, store }) => {
      let entry: BranchStock;
      const item = store?.items.find(item => item.name === name);
      if (UNAVAILABLE_BY_STORE[location.storeId]?.includes(name)) entry = { kind: 'not-carried' };
      else if (item) entry = { kind: 'reported', item };
      else entry = { kind: store ? 'item-missing' : 'branch-missing' };
      return { location, storeOpen: store?.storeOpen ?? null, entry };
    });
    const complete = stock.every(({ entry }) => entry.kind === 'reported' || entry.kind === 'not-carried');
    const total = stock.reduce((sum, { entry }) => sum + (entry.kind === 'reported' ? Math.max(0, entry.item.stockDetails.qty) : 0), 0);
    return [{ product, stock, total: complete ? total : null }];
  }) : [];

  function clearProduct() {
    if (exactProduct === null) return;
    const next = new URLSearchParams(searchParams);
    next.delete('product');
    setSearchParams(next);
  }

  return (
    <div className="w-full min-h-dvh bg-surface-subtle">
      <SEOHead pageKey="availability" />
      <HeroBanner
        variant="narrow"
        title={<>Compare <span className="underline decoration-accent decoration-4 underline-offset-8">Stock</span> Across Our Stores</>}
        icon={<TrendingUp size={32} aria-hidden="true" />}
      />

      <section className="bg-surface-base border-b border-stroke-default">
        <div className="container-width px-4 py-6 sm:px-8 text-center">
          <p className="text-lg text-fg-muted">See what's available before you visit. Stock can change before you arrive.</p>
          <p className="mt-2 text-sm text-fg-muted">
            Agapita Branch does not report live stock. {AGAPITA && <DirectionsLink location={AGAPITA} />}
          </p>
        </div>
      </section>

      <section aria-label="Inventory filters" className="lg:sticky lg:top-[var(--header-h)] z-30 bg-surface-base border-b border-stroke-default shadow-md">
        <div className="py-6 container-width">
          {exactProduct !== null && (
            <p className="mb-3 text-sm text-fg-muted">
              Product: <strong>{exactProduct}</strong>{' '}
              <button className="text-brand underline" onClick={clearProduct}>Clear product filter</button>
            </p>
          )}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['', ...categories].map(category => {
              const selected = exactProduct === null && category === activeCategory;
              return (
                <button
                  key={category}
                  onClick={() => { setSelectedCategory(category); clearProduct(); }}
                  className={cn('px-4 py-2 text-sm font-medium whitespace-nowrap', selected ? 'ui-chip-selected' : 'ui-chip')}
                  aria-pressed={selected}
                >
                  {category || 'All'}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button onClick={() => void refresh()} disabled={isFetching || isPaused} className="ui-chip px-4 py-2 disabled:opacity-50">
              Refresh stock
            </button>
            {ready && (
              <p className="text-sm text-fg-muted">
                Last checked at {new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', second: '2-digit' }).format(dataUpdatedAt)}.
                {isStale && ' Refresh for current stock.'}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-width">
          {isFetching && <LoadingSpinner label="Checking stock at all branches…" />}
          {isPaused && (
            <ErrorState title="Stock check paused" message="Check your connection. The stock check will resume when you're back online." />
          )}
          {!isFetching && !isPaused && error && (
            <ErrorState title="Could not check stock" message="We couldn't load current stock. Previous results are hidden." onRetry={() => void refresh()} />
          )}
          {ready && missingBranches.length > 0 && (
            <p role="status" className="mb-4 text-fg-muted">Branch stock not reported for {missingBranches.join(', ')}.</p>
          )}
          {ready && rows.length === 0 && (
            <EmptyState
              title="No matching products"
              description={exactProduct !== null ? 'No branch reported that exact product.' : 'No matching products were reported in this stock check.'}
              action={exactProduct !== null
                ? { label: 'Show all products', onClick: () => { setSelectedCategory(''); clearProduct(); } }
                : activeCategory ? { label: 'Show all products', onClick: () => setSelectedCategory('') } : undefined}
            />
          )}
          {rows.length > 0 && (
            <div className="overflow-hidden bg-surface-base rounded-lg border border-stroke-default shadow-sm">
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full">
                  <thead className="text-fg-on-brand bg-brand-fill">
                    <tr>
                      <th scope="col" className="px-5 py-3 w-1/4 text-left">Product</th>
                      {branches.map(({ location, store }) => {
                        const Icon = getLocationIcon(location.icon);
                        return (
                          <th key={location.storeId} scope="col" className="px-5 py-3 text-center">
                            <div className="flex flex-col gap-2 items-center">
                              <Icon size={24} aria-hidden="true" />
                              <span>{location.name}</span>
                              <StoreStatusChip location={location} liveOpen={store?.storeOpen ?? null} />
                            </div>
                          </th>
                        );
                      })}
                      <th scope="col" className="px-5 py-3 text-center">Total Stock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stroke-default">
                    {rows.map(({ product, stock, total }) => (
                      <tr key={product.name} className="odd:bg-surface-subtle">
                        <th scope="row" className="px-5 py-3 text-left">
                          <span className="block font-bold text-brand">{product.name}</span>
                          <span className="block text-sm font-normal text-fg-muted">{product.category}</span>
                          <span className="block text-brand">{formatPrice(product.price)}</span>
                        </th>
                        {stock.map(({ location, entry }) => (
                          <td key={location.storeId} className="px-5 py-3 text-center">
                            <BranchStockLabel stock={entry} />
                          </td>
                        ))}
                        <td className="px-5 py-3 text-center">
                          {total === null ? <span className="text-sm text-fg-muted">Incomplete</span> : (
                            <span className="flex justify-center items-center gap-2 text-xl font-bold text-brand">
                              <Package size={20} aria-hidden="true" />{total}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-stroke-default lg:hidden">
                {rows.map(({ product, stock }) => (
                  <article key={product.name} className="p-6">
                    <h2 className="mb-1 text-lg font-bold text-brand">{product.name}</h2>
                    <p className="text-sm text-fg-muted">{product.category}</p>
                    <p className="mt-2 text-xl font-bold text-brand">{formatPrice(product.price)}</p>
                    <ul className="mt-4 space-y-3">
                      {stock.map(({ location, storeOpen, entry }) => {
                        const Icon = getLocationIcon(location.icon);
                        return (
                          <li key={location.storeId} className="flex flex-wrap justify-between items-center gap-2">
                            <div className="flex flex-col gap-1.5 items-start">
                              <span className="flex gap-2 items-center font-medium text-fg-base">
                                <Icon size={20} aria-hidden="true" />{location.name}
                              </span>
                              <StoreStatusChip location={location} liveOpen={storeOpen} />
                              <DirectionsLink location={location} />
                            </div>
                            <BranchStockLabel stock={entry} />
                          </li>
                        );
                      })}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
