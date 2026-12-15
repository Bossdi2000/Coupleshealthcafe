import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import AdminLayout from './pages/admin/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminBooks from './pages/admin/AdminBooks';
import AdminPayments from './pages/admin/AdminPayments';

const About = lazy(() => import('./pages/About'));
const WhatWeDoPage = lazy(() => import('./pages/WhatWeDoPage'));
const BooksGallery = lazy(() => import('./pages/BooksGallery'));
const BookDetails = lazy(() => import('./pages/BookDetails'));
const Resources = lazy(() => import('./pages/Resources'));
const ArticleDetails = lazy(() => import('./pages/ArticleDetails'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteLoader() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center pt-28">
      <div className="flex items-center gap-3 rounded-full glass-panel px-5 py-2.5 text-sm font-semibold text-[#780247]">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E90078] animate-pulse" />
        <span>Loading page...</span>
      </div>
    </div>
  );
}

function RequireAdmin({ children }) {
  let authed = false;
  try {
    authed = localStorage.getItem('chc_admin_authed') === '1';
  } catch {
    authed = false;
  }
  if (!authed) return <Navigate to="/admin/login" replace />;
  return children;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteLoader />}>
      <AnimatePresence initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/what-we-do" element={<WhatWeDoPage />} />
          <Route path="/books" element={<BooksGallery />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:id" element={<ArticleDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminLayout />
              </RequireAdmin>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="books" element={<AdminBooks />} />
            <Route path="payments" element={<AdminPayments />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <MainLayout>
            <AnimatedRoutes />
          </MainLayout>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}
