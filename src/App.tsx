import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { MallProvider } from './hooks/useMallStore';
import { ToastViewport } from './components/ui/ToastViewport';
import { PublicLayout } from './components/layout/PublicLayout';
import { SeoHead } from './components/seo/SeoHead';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const CategoriesPage = lazy(() =>
  import('./pages/CategoriesPage').then((m) => ({ default: m.CategoriesPage }))
);
const CategoryDetailPage = lazy(() =>
  import('./pages/CategoryDetailPage').then((m) => ({ default: m.CategoryDetailPage }))
);
const OffersPage = lazy(() =>
  import('./pages/OffersPage').then((m) => ({ default: m.OffersPage }))
);
const OfferDetailPage = lazy(() =>
  import('./pages/OfferDetailPage').then((m) => ({ default: m.OfferDetailPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const LocationPage = lazy(() =>
  import('./pages/LocationPage').then((m) => ({ default: m.LocationPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.TermsPage }))
);

const PageFallback: React.FC = () => (
  <div className="min-h-[55vh] flex flex-col items-center justify-center gap-3 bg-[#F7F9F6] text-[#063B2C]">
    <div
      aria-hidden="true"
      className="w-9 h-9 rounded-full border-3 border-[#063B2C]/15 border-t-[#087A49] animate-spin"
    />
    <span className="text-sm font-bold text-[#063B2C]/75">جاري التحميل...</span>
  </div>
);

const ROUTER_BASENAME =
  import.meta.env.BASE_URL && import.meta.env.BASE_URL !== '/'
    ? import.meta.env.BASE_URL.replace(/\/+$/, '')
    : undefined;

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MallProvider>
        <BrowserRouter basename={ROUTER_BASENAME}>
          <SeoHead />
          <PublicLayout>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/categories/:slug" element={<CategoryDetailPage />} />
                <Route path="/offers" element={<OffersPage />} />
                <Route path="/offers/:id" element={<OfferDetailPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/location" element={<LocationPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </PublicLayout>
          <ToastViewport />
        </BrowserRouter>
      </MallProvider>
    </MotionConfig>
  );
}
