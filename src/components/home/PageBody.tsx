import { NavLink } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { getLocationById } from '@/data/locations';
import { IMAGES, getResponsiveImage } from '@/lib/images';
import { Button } from '@/components/ui';

export default function PageBody() {
  const mainStore = getLocationById('main');
  return (
    <div className="w-full">

      {/* FEATURED PRODUCT INTRO */}
      <section aria-labelledby="featured-heading" className="py-16 bg-surface-base lg:py-20">
        <div className="px-4 mx-auto max-w-7xl sm:px-8">
          <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">
            <div className="order-1 text-left">
              <h2 id="featured-heading" className="mb-4 text-3xl font-bold text-brand lg:text-4xl">Our Signature <span className="text-accent-fg">Buko Pie</span></h2>
              <p className="text-lg leading-relaxed text-fg-base lg:text-xl">
                We make our signature pie with fresh young coconuts and Lety's family recipe.
              </p>
            </div>
            <div className="order-2 lg:order-2">
              <img
                src={IMAGES.BUKO_PIE.default}
                srcSet={IMAGES.BUKO_PIE.srcSet}
                sizes="(max-width: 640px) 16rem, (max-width: 1024px) 20rem, 24rem"
                alt="Lety's signature Buko Pie"
                loading="lazy"
                decoding="async"
                className="dark-content-image object-cover w-64 h-64 mx-auto rounded-2xl shadow-xl lg:w-80 lg:h-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT LETY - with Buko Facts merged */}
      <section aria-labelledby="about-lety-heading" className="py-16 bg-surface-subtle lg:py-24">
        <div className="px-4 mx-auto max-w-7xl sm:px-8">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <h2 id="about-lety-heading" className="mb-6 text-3xl font-bold text-brand lg:text-4xl">About <span className="text-accent-fg">Lety</span></h2>
          </div>

          {/* Timeline */}
          <div className="mb-16 max-w-4xl mx-auto">
            <div className="relative border-l-2 border-brand-muted/30 pl-8 space-y-12">
              <div className="relative">
                <div className="absolute -left-[45px] top-0 w-6 h-6 rounded-full bg-brand-fill text-fg-on-brand flex items-center justify-center text-sm font-bold">1</div>
                <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-accent-fg">1976</p>
                <h3 className="mb-2 text-2xl font-bold text-brand">Humble Beginnings</h3>
                <p className="text-lg text-fg-base max-w-[38rem]">Leticia "Lety" Ocampo Belarmino started with one oven in Los Baños. She baked to help pay for her kids' schooling, and her buko pie became a neighborhood favorite.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[45px] top-0 w-6 h-6 rounded-full bg-brand-fill text-fg-on-brand flex items-center justify-center text-sm font-bold">2</div>
                <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-accent-fg">The early years</p>
                <h3 className="mb-2 text-2xl font-bold text-brand">The Recipe That Worked</h3>
                <p className="text-lg text-fg-base max-w-[38rem]">Lety used tender young coconut and fresh coconut water to make a lighter, sweeter pie. Customers kept coming back.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[45px] top-0 w-6 h-6 rounded-full bg-brand-fill text-fg-on-brand flex items-center justify-center text-sm font-bold">3</div>
                <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-accent-fg">Today</p>
                <h3 className="mb-2 text-2xl font-bold text-brand">Growing Together</h3>
                <p className="text-lg text-fg-base max-w-[38rem]">Lety and her family manage four branches across Laguna. Three generations have baked the same family recipe.</p>
              </div>
            </div>
          </div>

          {/* Lety's photo */}
          <div className="flex justify-center">
            <img
              src={IMAGES.LETY.default}
              srcSet={IMAGES.LETY.srcSet}
              sizes="(max-width: 1024px) 100vw, 50vw"
              alt="Leticia Belarmino - founder of Lety's Buko Pie"
              loading="lazy"
              decoding="async"
              className="object-cover w-full max-w-md h-auto rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section aria-labelledby="our-products-heading" className="py-16 lg:py-24 bg-surface-base">
        <div className="px-4 mx-auto max-w-7xl sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <h2 id="our-products-heading" className="mb-4 text-3xl font-bold text-brand lg:text-4xl">Our <span className="text-accent-fg">Products</span></h2>
              <p className="text-lg text-fg-muted">Specialty pies, baked goods, and pasalubong favorites</p>
            </div>
            <NavLink to="/products" className="flex items-center gap-2 text-brand font-semibold hover:text-accent-fg transition-colors whitespace-nowrap">
              Browse All Products <ArrowRight size={18} />
            </NavLink>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'Buko Pie', img: getResponsiveImage('buko_pie-1'), link: '/products#specialty', desc: 'Baked by three generations', alt: "Whole Lety's buko pie with golden-brown crust" },
              { name: 'Baked Goods', img: IMAGES.CASSAVA, link: '/products#bakedgoods', desc: 'Cassava cake, broas, and more', alt: 'Cassava cake, broas, and other freshly baked goods' },
              { name: 'Pasalubong', img: IMAGES.PASALUBONG, link: '/products#pasalubong', desc: 'Perfect gift for your loved ones back home', alt: "Boxes of Lety's baked goods ready for gifting" },
            ].map((item, idx) => (
              <div key={idx} className="overflow-hidden bg-surface-subtle rounded-2xl border border-stroke-default shadow-lg transition-[border-color,box-shadow] duration-300 hover:border-brand hover:shadow-xl group">
                <div className="overflow-hidden">
                  <img
                    src={item.img.default}
                    srcSet={item.img.srcSet}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="object-cover w-full h-56"
                  />
                </div>
                <div className="p-6 text-left">
                  <h3 className="mb-2 text-2xl font-bold text-brand">{item.name}</h3>
                  <p className="mb-4 text-fg-muted">{item.desc}</p>
                  <Button href={item.link} size="md" variant="secondary">View {item.name}</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section aria-labelledby="visit-branch-heading" className="py-16 bg-surface-subtle lg:py-24">
        <div className="px-4 mx-auto max-w-7xl sm:px-8">
          <div className="mb-12 text-center">
            <h2 id="visit-branch-heading" className="mb-4 text-3xl font-bold text-brand lg:text-4xl">Visit Our <span className="text-accent-fg">Main Store</span></h2>
          </div>
          <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">
            {mainStore && (
              <div className="p-8 rounded-2xl bg-surface-base shadow-md">
                <address className="mb-4 not-italic">
                  {mainStore.address.map(line => <div key={line}>{line}</div>)}
                </address>
                <NavLink to="/locations" className="inline-flex items-center gap-2 text-accent-fg font-semibold hover:text-brand transition-colors">
                  See all branch hours and directions <MapPin size={16} aria-hidden="true" />
                </NavLink>
              </div>
            )}

            <div>
              <img
                src={IMAGES.MAIN_STORE.default}
                srcSet={IMAGES.MAIN_STORE.srcSet}
                sizes="(max-width: 1024px) 100vw, 50vw"
                alt="Lety's Buko Pie Main Store storefront"
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
