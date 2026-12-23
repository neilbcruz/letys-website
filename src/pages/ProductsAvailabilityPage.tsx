// src/pages/ProductsAvailabilityPage.tsx - Store Availability Comparison
import { useState } from 'react';
import { useStoreItems } from '@/hooks/useStoreItems';
import StockBadge from '@/components/ui/StockBadge';
import { formatPrice, type StoreItem } from '@/services/inventory';
import { getInventoryLocations, getStoreStatus, type Location } from '@/data/locations';
import { TrendingUp, Package } from 'lucide-react';
import HeroBanner from '@/components/ui/HeroBanner';
import { LoadingSpinner } from '@/components/ui/';
import { SEOHead, useGoogleAnalytics } from '@/components/seo';
import { InlineErrorState, EmptyState } from '@/components/layout';
import { getLocationIcon } from '@/lib/locationIcons';
import { cn } from '@/lib/utils';

/**
 * Open/closed status chip for a store, including the next opening or closing
 * time so visitors know when the listed stock becomes available.
 *
 * The schedule suffix always comes from the static schedule (getStoreStatus);
 * the open/closed truth (chip color and leading word) prefers the feed's live
 * `isOpen` when the backend provides one. When live truth disagrees with the
 * schedule (closed early, opened early), the schedule's transition time is by
 * definition wrong, so the chip renders the state word alone.
 */
function StoreStatusChip({
  location,
  liveOpen,
}: {
  location: Location;
  /** Live open/closed state from the availability feed; null when unknown. */
  liveOpen: boolean | null;
}) {
  const scheduled = getStoreStatus(location);
  const isOpen = liveOpen ?? scheduled.isOpen;
  const label =
    liveOpen === null || liveOpen === scheduled.isOpen
      ? scheduled.label
      : isOpen
        ? 'Open Now'
        : 'Closed';

  return (
    <span
      className={cn(
        'status-chip whitespace-nowrap',
        isOpen
          ? 'border-status-success-border bg-status-success-bg text-status-success-fg'
          : 'border-stroke-default bg-surface-muted text-fg-muted'
      )}
    >
      {label}
    </span>
  );
}

export default function ProductsAvailabilityPage() {
  const STORES = getInventoryLocations();
  void useGoogleAnalytics(); // Initialize analytics

  // DEFAULT TO MAIN PRODUCTS
  const [selectedCategory, setSelectedCategory] = useState('Main Products');

  // Fetch items from all stores - call hooks at top level, not in callbacks
  const store1Data = useStoreItems({
    storeName: STORES[0]?.storeId || '',
    pageNumber: 1,
    pageSize: 100,
    category: selectedCategory,
  });
  const store2Data = useStoreItems({
    storeName: STORES[1]?.storeId || '',
    pageNumber: 1,
    pageSize: 100,
    category: selectedCategory,
  });
  const store3Data = useStoreItems({
    storeName: STORES[2]?.storeId || '',
    pageNumber: 1,
    pageSize: 100,
    category: selectedCategory,
  });

  // Combine store data
  const storesData = STORES.map((location, index) => {
    const dataMap = [store1Data, store2Data, store3Data];
    return {
      id: location.storeId,
      name: location.name,
      icon: location.icon,
      location,
      data: dataMap[index] || store1Data,
    };
  });

  // Check if all stores are loading
  const allLoading = storesData.every(s => s.data.loading);

  // Check if any store has errors
  const hasErrors = storesData.some(s => s.data.error);

  // Get all unique product names across all stores
  const allProductNames = new Set<string>();
  storesData.forEach(store => {
    store.data.items.forEach(item => allProductNames.add(item.name));
  });

  const productNames = Array.from(allProductNames).sort();

  // Get all categories from all stores
  const allCategories = new Set<string>();
  storesData.forEach(store => {
    store.data.items.forEach(item => allCategories.add(item.category));
  });
  const categories = Array.from(allCategories).sort();

  // Helper function to find item in store
  const findItemInStore = (storeName: string, productName: string): StoreItem | undefined => {
    const store = storesData.find(s => s.id === storeName);
    return store?.data.items.find(item => item.name === productName);
  };

  // Calculate total stock across all stores for a product
  const getTotalStock = (productName: string): number => {
    return storesData.reduce((total, store) => {
      const item = findItemInStore(store.id, productName);
      return total + (item?.stockDetails.qty || 0);
    }, 0);
  };

  return (
    <div className="w-full min-h-dvh bg-surface-subtle">
      <SEOHead pageKey="availability" />
      {/* ProductsSchema commented out - component not found */}

      {/* Header */}
      <HeroBanner
        variant="narrow"
        title={<>Compare <span className="underline decoration-accent decoration-4 underline-offset-8">Stock</span> Across Our Stores</>}
        icon={<TrendingUp size={32} aria-hidden="true" />}
      />

      {/* Subheading */}
      <section className="bg-surface-base border-b border-stroke-default">
        <div className="container-width px-4 py-6 sm:px-8 text-center">
          <p className="text-lg text-fg-muted">
            See what's available before you visit
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="lg:sticky lg:top-[var(--header-h)] z-30 bg-surface-base border-b border-stroke-default shadow-md">
        <div className="py-6 container-width">
          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-4 py-2 text-sm font-medium whitespace-nowrap ${
                selectedCategory === ''
                  ? 'ui-chip-selected'
                  : 'ui-chip'
              }`}
              aria-pressed={selectedCategory === ''}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-sm font-medium whitespace-nowrap ${
                  selectedCategory === category
                    ? 'ui-chip-selected'
                    : 'ui-chip'
                }`}
                aria-label={`Filter by ${category}`}
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
          {selectedCategory === 'Main Products' && (
            <p className="mt-3 text-sm text-fg-muted">
              <span className="font-medium">Note:</span> Showing main products only. Select “All” to see everything.
            </p>
          )}
        </div>
      </section>

      {/* Content */}
      <div>
        <section className="section-padding">
          <div className="container-width">
            {/* Loading State */}
            {allLoading && (
              <div role="status" aria-live="polite" aria-busy="true">
                <LoadingSpinner label="Loading inventory from all stores…" />
              </div>
            )}

            {/* Error State */}
            {hasErrors && !allLoading && (
              <InlineErrorState
                message="Some stores failed to load. Displaying available data. Some information may be incomplete."
                variant="warning"
              />
            )}

            {/* Availability Table */}
            {!allLoading && productNames.length > 0 && (
              <div className="overflow-hidden bg-surface-base rounded-lg border border-stroke-default shadow-sm">
                {/* Desktop Table */}
                <div className="hidden overflow-x-auto lg:block">
                  <table className="w-full">
                    <thead className="text-fg-on-brand bg-brand-fill">
                      <tr>
                        <th scope="col" className="px-5 py-3 w-1/4 text-base font-bold text-left">
                          Product
                        </th>
                        {storesData.map(store => {
                          const StoreIcon = getLocationIcon(store.icon);

                          return (
                            <th key={store.id} scope="col" className="px-5 py-3 text-base font-bold text-center">
                              <div className="flex flex-col gap-2 items-center">
                                <StoreIcon size={24} aria-hidden="true" />
                                <span>{store.name}</span>
                                <StoreStatusChip location={store.location} liveOpen={store.data.storeOpen} />
                              </div>
                            </th>
                          );
                        })}
                        <th scope="col" className="px-5 py-3 text-base font-bold text-center">
                          Total Stock
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stroke-default">
                      {productNames.map((productName, idx) => {
                        const totalStock = getTotalStock(productName);
                        const anyItem = storesData.map(s => findItemInStore(s.id, productName)).find(item => item);

                        return (
                          <tr key={productName} className={idx % 2 === 0 ? 'bg-surface-subtle' : 'bg-surface-base'}>
                            {/* Product Name */}
                            <th scope="row" className="px-5 py-3 text-left">
                              <div>
                                <h3 className="mb-1 font-bold text-brand">{productName}</h3>
                                {anyItem && (
                                  <>
                                    <p className="text-sm text-fg-muted">{anyItem.category}</p>
                                    <p className="mt-1 text-base font-bold text-brand">
                                      {formatPrice(anyItem.price)}
                                    </p>
                                  </>
                                )}
                              </div>
                            </th>

                            {/* Store Columns */}
                            {storesData.map(store => {
                              const item = findItemInStore(store.id, productName);

                              return (
                                <td key={store.id} className="px-5 py-3 text-center">
                                  {item ? (
                                    <div className="flex flex-col gap-2 items-center">
                                      <StockBadge stockDetails={item.stockDetails} />
                                    </div>
                                  ) : (
                                    <span className="text-sm text-fg-subtle">Not Available</span>
                                  )}
                                </td>
                              );
                            })}

                            {/* Total Stock */}
                            <td className="px-5 py-3 text-center">
                              <div className="flex gap-2 justify-center items-center">
                                <Package size={20} className="text-brand" aria-hidden="true" />
                                <span className="text-xl font-bold text-brand">
                                  {totalStock}
                                </span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="divide-y divide-stroke-default lg:hidden">
                  {productNames.map((productName) => {
                    const totalStock = getTotalStock(productName);
                    const anyItem = storesData.map(s => findItemInStore(s.id, productName)).find(item => item);

                    return (
                      <article key={productName} className="p-6">
                        {/* Product Header */}
                        <div className="mb-4">
                          <h3 className="mb-1 text-lg font-bold text-brand">{productName}</h3>
                          {anyItem && (
                            <>
                              <p className="text-sm text-fg-muted">{anyItem.category}</p>
                              <p className="mt-2 text-xl font-bold text-brand">
                                {formatPrice(anyItem.price)}
                              </p>
                            </>
                          )}
                        </div>

                        {/* Store Availability */}
                        <div className="mb-4 space-y-3">
                          {storesData.map(store => {
                            const item = findItemInStore(store.id, productName);
                            const StoreIcon = getLocationIcon(store.icon);

                            return (
                              <div key={store.id} className="flex justify-between items-center">
                                <div className="flex flex-col gap-1.5 items-start">
                                  <div className="flex gap-2 items-center">
                                    <StoreIcon size={20} aria-hidden="true" />
                                    <span className="font-medium text-fg-base">{store.name}</span>
                                  </div>
                                  <StoreStatusChip location={store.location} liveOpen={store.data.storeOpen} />
                                </div>
                                {item ? (
                                  <StockBadge stockDetails={item.stockDetails} />
                                ) : (
                                  <span className="text-sm text-fg-subtle">Not Available</span>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Total */}
                        <div className="flex justify-between items-center pt-3 border-t border-stroke-default">
                          <span className="font-bold text-fg-base">Total Stock:</span>
                          <div className="flex gap-2 items-center">
                            <Package size={20} className="text-brand" aria-hidden="true" />
                            <span className="text-xl font-bold text-brand">{totalStock}</span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Empty State */}
            {!allLoading && productNames.length === 0 && (
              <EmptyState
                icon={Package}
                title="No Products Found"
                description={
                  selectedCategory
                    ? 'Try selecting a different category.'
                    : 'No inventory data available.'
                }
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
