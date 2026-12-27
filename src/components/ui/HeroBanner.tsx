import { IMAGES } from '@/lib/images';
import { getLocationById, getStoreStatus } from '@/data/locations';
import { NavLink } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui';

type HeroVariant = 'full' | 'narrow';

interface HeroBannerProps {
  variant?: HeroVariant;
  title?: React.ReactNode;
  subtitle?: string;
  icon?: React.ReactNode;
}

export default function HeroBanner({
  variant = 'full',
  title,
  icon,
}: HeroBannerProps) {
  const mainStatus = variant === 'full' ? getStoreStatus(getLocationById('main')!) : null;
  // Full-width variant (from PageHero.tsx)
  if (variant === 'full') {
    return (
      <div className="relative isolate flex min-h-[var(--height-hero-home)] w-full items-center justify-center bg-black pt-[var(--header-h)]">
        <picture className="absolute inset-0 w-full h-full">
          {IMAGES.HERO.srcSet && (
            <source srcSet={IMAGES.HERO.srcSet} sizes="100vw" type="image/webp" />
          )}
          <img
            src={IMAGES.HERO.default}
            alt="Freshly baked buko pies, one sliced, on a marble counter"
            className="w-full h-full object-cover object-[center_60%] dark-hero-image"
            loading="eager"
            fetchPriority="high"
          />
        </picture>

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-overlay-black),var(--color-overlay-heavy)_25%,var(--color-overlay-heavy)_85%,var(--color-overlay-medium))]" />

        <div className="relative mx-auto w-full max-w-3xl px-4 py-12 text-center text-fg-emphasis sm:px-8 sm:py-16">
          <h1 className="text-balance text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
            The <span className="whitespace-nowrap text-accent">Buko Pie</span> That Brings You Home
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-balance text-lg leading-snug sm:text-xl">
            The same homemade taste, baked fresh daily since 1976
          </p>

          <div className="mx-auto mt-6 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
            <Button href="/locations" variant="primary" className="border-2 border-transparent" leftIcon={<MapPin className="h-4 w-4" />}>
              Find a Branch
            </Button>
            <Button href="/products" variant="outline" rightIcon={<ArrowRight className="h-4 w-4" />} className="border-fg-emphasis/70 bg-black/20 text-fg-emphasis hover:bg-black/40">
              Browse All Products
            </Button>
          </div>

          {mainStatus && (
            <div className="mt-5 flex flex-col items-center gap-1">
              <NavLink
                to="/availability"
                className={`status-chip inline-flex items-center ${
                  mainStatus.isOpen
                    ? 'border-status-success-border bg-status-success-bg text-status-success-fg'
                    : 'border-status-error-border bg-status-error-bg-muted text-status-error-fg'
                }`}
              >
                {mainStatus.label}
                <span className="sr-only">, see today's availability</span>
              </NavLink>
              <NavLink
                to="/locations"
                className="py-1.5 text-sm font-semibold underline decoration-fg-emphasis/50 underline-offset-4 transition-colors hover:decoration-fg-emphasis"
              >
                4 branches across Laguna: hours &amp; directions
              </NavLink>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Narrow variant (from PageHeroNarrow.tsx)
  if (variant === 'narrow') {
    if (!title || !icon) {
      return null;
    }

    return (
      <div className="overflow-hidden relative w-full bg-surface-subtle h-[var(--height-hero-narrow)] sm:h-[var(--height-hero-narrow)] lg:h-[var(--height-hero-narrow)]">
        {/* Background Image */}
        <picture className="absolute inset-0 w-full h-full">
          {IMAGES.HERO_NARROW.srcSet && (
            <source srcSet={IMAGES.HERO_NARROW.srcSet} sizes="100vw" type="image/webp" />
          )}
          <img
            src={IMAGES.HERO_NARROW.default}
            alt=""
            className="object-cover w-full h-full dark-hero-image"
            loading="eager"
            fetchPriority="high"
          />
        </picture>

        {/* Overlay for Contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, var(--color-overlay-heavy), color-mix(in srgb, var(--color-overlay-medium) 55%, transparent))'
          }}
        ></div>

        {/* Content */}
        <div className="flex relative z-10 flex-col justify-center items-center px-4 h-full text-center container-width">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-surface-base/20 text-fg-emphasis">{icon}</div>
          </div>

          {/* Title */}
          <div className="drop-shadow-lg">
            <h1 className="text-3xl font-bold text-fg-emphasis sm:text-4xl lg:text-5xl">
              {title}
            </h1>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
