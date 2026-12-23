// src/App.tsx - UPDATED WITH ERROR BOUNDARY AND LAZY LOADING
import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PageHeader from './components/layout/PageHeader';
import PageFooter from './components/layout/PageFooter';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingSpinner } from './components/ui';
import ScrollToTop from './components/ui/ScrollToTop';
import { GoogleAnalytics, SEOHead, LocalBusinessSchema } from './components/seo';
import { SkipLinks } from './components/accessibility/SkipLinks';

// Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ProductsAvailabilityPage = lazy(() => import('./pages/ProductsAvailabilityPage'));
const LocationsPage = lazy(() => import('./pages/LocationsPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));

function App() {
  return (
    <ErrorBoundary>
      <div className="flex flex-col min-h-dvh bg-surface-base">
        <Router>
          <ScrollToTop />
          <GoogleAnalytics />
          <SEOHead pageKey="home" />
          <LocalBusinessSchema />
          <SkipLinks />
          <PageHeader />

          <main id="main-content" className="grow" tabIndex={-1}>
            <Suspense
              fallback={
                <div className="flex justify-center items-center min-h-[60vh]">
                  <LoadingSpinner label="Loading page…" />
                </div>
              }
            >
              <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/products' element={<ProductsPage />} />
                <Route path='/availability' element={<ProductsAvailabilityPage />} />
                <Route path='/locations' element={<LocationsPage />} />
                <Route path='/faq' element={<FaqPage />} />
                <Route path='*' element={<Navigate to='/' replace />} />
              </Routes>
            </Suspense>
          </main>

          <PageFooter id="footer" />
        </Router>
      </div>
    </ErrorBoundary>
  );
}

export default App;
