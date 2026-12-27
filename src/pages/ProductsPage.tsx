import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useStoreItems } from '@/hooks/useStoreItems';
import ProductCardWithStock from '@/components/products/ProductCardWithStock';
import { SearchInput, SegmentedControl } from '@/components/ui';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { getInventoryLocations, formatHours } from '@/data/locations';
import { LoadingGrid } from '@/components/ui/LoadingStates';
import { SEOHead, ProductsSchema, useGoogleAnalytics } from '@/components/seo';
import { ErrorState, EmptyState } from '@/components/layout';

const STORES = getInventoryLocations();

export default function ProductsPage() {
  const navigate = useNavigate();
  const { search, hash } = useLocation();
  const params = new URLSearchParams(search);
  const store = STORES.find(({ storeId }) => storeId === params.get('branch')) ?? STORES[0];

  return (
    <div className="min-h-dvh bg-surface-subtle pt-[var(--header-h)]">
      <SEOHead pageKey="products" />
      <ProductsSchema />

      <div className="border-b border-stroke-default bg-surface-base">
        <div className="container-width flex flex-col items-start gap-2 py-3 sm:py-4">
          <h1 className="text-2xl font-bold text-brand sm:text-3xl">Browse products</h1>
          <SegmentedControl
            ariaLabel="Choose inventory location"
            value={store.storeId}
            onChange={(storeId) => {
              if (storeId === store.storeId) return;
              params.set('branch', storeId);
              navigate({ search: params.toString(), hash });
            }}
            options={STORES.map(({ name, storeId }) => ({
              label: name.replace(/ Branch$/, ''),
              value: storeId,
              ariaLabel: `View ${name} inventory`,
            }))}
          />
          <div className="flex flex-wrap items-center gap-x-3 text-sm text-fg-muted">
            <span>{formatHours(store.hours)}</span>
            <a
              href={store.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center gap-1 rounded font-medium text-brand underline hover:text-brand-muted"
            >
              Hours and directions
              <ArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only"> for {store.name} (opens in new tab)</span>
            </a>
          </div>
          {store.specialNotes?.length ? (
            <p className="text-sm text-status-warning-fg-strong">{store.specialNotes.join('; ')}</p>
          ) : null}
        </div>
      </div>

      <Inventory key={`${store.storeId}${hash}`} storeId={store.storeId} storeName={store.name} hash={hash} />
    </div>
  );
}

function Inventory({ storeId, storeName, hash }: { storeId: string; storeName: string; hash: string }) {
  const navigate = useNavigate();
  const { trackProductClick, trackSearch } = useGoogleAnalytics();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryOverride, setCategoryOverride] = useState<string>();
  const { items: allItems, loading, error, refetch, storeReported } = useStoreItems({
    storeName: storeId,
    pageNumber: 1,
    pageSize: 50,
  });

  const categories = [...new Set(allItems.map(({ category }) => category).filter(Boolean))].sort();
  const selectedCategory = categoryOverride ?? categories.find(
    (category) => category.toLowerCase().replace(/[\s-]+/g, '') === hash.slice(1).toLowerCase(),
  ) ?? '';
  const term = searchTerm.trim().toLowerCase();
  const items = allItems.filter((item) =>
    (!selectedCategory || item.category === selectedCategory) && item.name.toLowerCase().includes(term),
  );

  const clearFilters = () => {
    setSearchTerm('');
    setCategoryOverride('');
  };

  return (
    <section className="container-width space-y-2 py-3 sm:space-y-3 sm:py-4" aria-label="Inventory">
      <SearchInput
        placeholder="Search products…"
        value={searchTerm}
        onValueChange={setSearchTerm}
        onSearch={() => { if (term) trackSearch(searchTerm.trim(), items.length); }}
        ariaLabel="Search for products"
      />
      {loading ? (
        <div role="status" aria-busy="true">
          <p className="mb-3 text-center text-fg-muted">Loading inventory for {storeName}…</p>
          <LoadingGrid count={8} />
        </div>
      ) : error || !storeReported ? (
        <ErrorState
          title="Inventory unavailable"
          message={error
            ? "We couldn't load inventory. Try again in a moment."
            : `The inventory service did not report stock for ${storeName}. Try again in a moment.`}
          onRetry={refetch}
          retryLabel="Try again"
        />
      ) : (
        <>
          {categories.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide" role="group" aria-label="Product categories">
              {['', ...categories].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setCategoryOverride(category)}
                  className={`min-h-8 whitespace-nowrap px-3 text-sm font-medium ${
                    selectedCategory === category ? 'ui-chip-selected' : 'ui-chip'
                  }`}
                  aria-pressed={selectedCategory === category}
                >
                  {category || 'All'}
                </button>
              ))}
            </div>
          )}
          <div className="flex flex-wrap items-center gap-x-3 text-sm text-fg-muted">
            <p className="mr-auto" role="status">{items.length} {items.length === 1 ? 'product' : 'products'} shown</p>
            {(selectedCategory || term) && (
              <button type="button" onClick={clearFilters} className="min-h-8 rounded text-brand underline hover:text-brand-muted">
                Clear filters
              </button>
            )}
            <button
              type="button"
              onClick={refetch}
              className="inline-flex min-h-8 items-center gap-1 rounded hover:text-brand"
              aria-label="Refresh inventory"
            >
              <RefreshCw size={14} aria-hidden="true" /> Refresh
            </button>
          </div>
          {items.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item) => (
                <div
                  key={item.itemId || JSON.stringify([item.category, item.name])}
                  onClick={() => trackProductClick(item.name, item.category, 'Store Inventory')}
                  className="rounded-lg"
                >
                  <ProductCardWithStock item={item} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title={allItems.length ? 'No matching products' : 'No products listed'}
              description={allItems.length
                ? 'Try a different search or category.'
                : `${storeName} has no products listed in the inventory feed.`}
              secondaryAction={allItems.length ? undefined : {
                label: 'Check other branches',
                onClick: () => navigate('/availability'),
              }}
            />
          )}
        </>
      )}
    </section>
  );
}
