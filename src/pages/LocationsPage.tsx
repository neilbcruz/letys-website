import { lazy, Suspense, useRef, useState } from 'react';
import { Clock, ExternalLink, Info, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStoreItems } from '@/hooks/useStoreItems';
import { LOCATIONS, isStoreOpen, formatHours, getBranchClock, type Location } from '@/data/locations';
import { IMAGE_MAP } from '@/lib/images';
import { getLocationIcon } from '@/lib/locationIcons';
import StockBadge from '@/components/ui/StockBadge';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { SEOHead, LocationSchema, useGoogleAnalytics } from '@/components/seo';
import { PageSection, PageSectionContent, InventoryCTA } from '@/components/layout';

const LocationsMap = lazy(() => import('@/components/ui/LocationsMap'));
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_KEYS: (keyof Location['hours'])[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

function LocationInventoryPreview({ storeId }: { storeId: Location['storeId'] }) {
  const { items, loading, error, storeReported } = useStoreItems({
    storeName: storeId,
    pageNumber: 1,
    pageSize: 5,
    category: 'Main Products',
  });

  if (loading) return <p role="status">Loading inventory…</p>;
  if (error) return <p role="status">Could not load inventory. Try again later.</p>;
  if (!storeReported) return <p>Live inventory is not reported for this branch.</p>;
  if (!items.length) return <p>No main products are listed for this branch.</p>;

  return (
    <ul className="space-y-2">
      {items.slice(0, 5).map(item => (
        <li key={item.name} className="flex items-center justify-between gap-2">
          <span className="font-medium text-fg-base">{item.name}</span>
          <StockBadge stockDetails={item.stockDetails} className="shrink-0" showQuantity={false} />
        </li>
      ))}
    </ul>
  );
}

function BranchInventory({ location }: { location: Location }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-3 space-y-2 border-t border-stroke-default pt-2 text-sm text-fg-muted">
      {location.hasInventoryAPI ? (
        <details onToggle={event => setOpen(event.currentTarget.open)}>
          <summary className="min-h-10 cursor-pointer py-2 font-semibold text-brand">Main products</summary>
          {open && <LocationInventoryPreview storeId={location.storeId} />}
          <Link
            to={`/products?branch=${encodeURIComponent(location.storeId)}`}
            className="inline-flex min-h-10 items-center font-semibold text-brand underline underline-offset-4"
          >
            See all products
          </Link>
        </details>
      ) : (
        <p>Live inventory is not available for this branch.</p>
      )}
      {location.specialNotes?.map(note => (
        <p key={note} className="flex items-start gap-2 rounded-lg bg-status-warning-bg p-2 text-status-warning-fg-strong">
          <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          {note}
        </p>
      ))}
    </div>
  );
}

export default function LocationsPage() {
  const [mapVisible, setMapVisible] = useState(false);
  const [activeLocation, setActiveLocation] = useState<string | null>(null);
  const mapHeading = useRef<HTMLHeadingElement>(null);
  const { trackLocationClick, trackLocationDirections } = useGoogleAnalytics();
  const { day } = getBranchClock();

  return (
    <div className="w-full min-h-dvh bg-surface-subtle">
      <SEOHead pageKey="locations" />
      {LOCATIONS.map(loc => <LocationSchema key={loc.id} locationId={loc.id} />)}

      <PageSection variant="gradient-alt" className="pt-[calc(var(--header-h)+1.25rem)] sm:pt-[calc(var(--header-h)+2rem)]">
        <PageSectionContent>
          <h1 className="heading-secondary">Visit our stores</h1>
          <p className="mt-2 mb-5 text-fg-muted">Find hours and directions for all {LOCATIONS.length} branches.</p>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {LOCATIONS.map(loc => {
              const isOpen = isStoreOpen(loc);
              const image = IMAGE_MAP[loc.image];
              const LocationIcon = getLocationIcon(loc.icon);

              return (
                <article key={loc.id} className="overflow-hidden rounded-2xl border border-stroke-default bg-surface-base">
                  {image && (
                    <img
                      src={image.default}
                      srcSet={image.srcSet}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 0px"
                      alt=""
                      className="hidden h-36 w-full object-cover sm:block"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <div className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="flex items-center gap-2 text-lg font-bold text-brand">
                        <LocationIcon size={20} aria-hidden="true" />
                        {loc.name}
                      </h2>
                      <span className={`status-chip ${isOpen ? 'border-status-success-border bg-status-success-bg text-status-success-fg' : 'border-stroke-default bg-surface-muted text-fg-muted'}`}>
                        {isOpen ? 'Open now' : 'Closed'}
                      </span>
                    </div>
                    <address className="mt-2 text-sm not-italic text-fg-base">
                      {loc.address.map(line => <span key={line} className="block">{line}</span>)}
                    </address>
                    <details className="mt-1 text-sm text-fg-base">
                      <summary className="min-h-10 cursor-pointer py-2 font-semibold text-fg-default">
                        <Clock size={16} className="mx-1 inline align-text-bottom text-brand" aria-hidden="true" />
                        Today ({DAYS[day]}): {formatHours(loc.hours, DAY_KEYS[day])}
                      </summary>
                      <dl className="mb-2 space-y-1 text-fg-muted">
                        {DAY_KEYS.map((key, i) => (
                          <div key={key} className="flex justify-between gap-2">
                            <dt>{DAYS[i]}</dt><dd>{formatHours(loc.hours, key)}</dd>
                          </div>
                        ))}
                      </dl>
                    </details>
                    <div className="flex flex-wrap items-center gap-x-3 text-sm font-semibold text-brand">
                      <a
                        href={loc.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Get directions to ${loc.name} (opens in a new tab)`}
                        onClick={() => trackLocationDirections(loc.name)}
                        className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-stroke-default px-2 hover:bg-brand-surface"
                      >
                        Get directions <ExternalLink size={14} aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        aria-label={`Show ${loc.name} on map`}
                        onClick={() => {
                          trackLocationClick(loc.name, loc.id);
                          setActiveLocation(loc.id);
                          setMapVisible(true);
                          mapHeading.current?.focus();
                        }}
                        className="min-h-11 cursor-pointer underline underline-offset-4 hover:text-brand-muted"
                      >
                        Show on map
                      </button>
                    </div>
                    <BranchInventory location={loc} />
                  </div>
                </article>
              );
            })}
          </div>
        </PageSectionContent>
      </PageSection>

      <PageSection variant="white" role="region" ariaLabel="Store locations map">
        <PageSectionContent>
          <h2 ref={mapHeading} tabIndex={-1} className="heading-secondary mb-4 scroll-mt-[calc(var(--header-h)+1rem)]">Find us on the map</h2>
          {mapVisible ? (
            <div className="overflow-hidden rounded-2xl border border-stroke-default">
              <ErrorBoundary fallback={<p role="status" className="p-4 text-fg-muted">Could not load the map. Use Get directions above.</p>}>
                <Suspense fallback={<p role="status" className="p-4 text-fg-muted">Loading map…</p>}>
                  <LocationsMap locations={LOCATIONS} activeLocation={activeLocation} setActiveLocation={setActiveLocation} />
                </Suspense>
              </ErrorBoundary>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMapVisible(true);
                mapHeading.current?.focus();
              }}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-stroke-default px-4 font-semibold text-brand hover:bg-brand-surface"
            >
              <MapPin size={18} aria-hidden="true" /> Show map
            </button>
          )}
        </PageSectionContent>
      </PageSection>

      <PageSection variant="gradient">
        <InventoryCTA />
      </PageSection>
    </div>
  );
}
