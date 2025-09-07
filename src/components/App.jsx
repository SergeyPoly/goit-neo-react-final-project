import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './Header/Header.jsx';
import Loader from './shared/Loader/Loader.jsx';

function App() {
  const LazyHomePage = lazy(() => import('../pages/HomePage/HomePage'));
  const LazyCatalogPage = lazy(() => import('../pages/CatalogPage/CatalogPage.jsx'));
  const LazyCamperDetailsPage = lazy(() =>
    import('../pages/CamperDetailsPage/CamperDetailsPage'),
  );
  const LazyFeatures = lazy(() => import('./Features/Features'));
  const LazyReviews = lazy(() => import('./Reviews/Reviews'));
  const LazyNotFoundPage = lazy(() =>
    import('../pages/NotFoundPage/NotFoundPage'),
  );

  return (
    <div className="font-inter text-main text-base min-h-screen flex flex-col">
      <Header />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<LazyHomePage />} />
          <Route path="/catalog" element={<LazyCatalogPage />} />
          <Route path="/catalog/:camperId" element={<LazyCamperDetailsPage />}>
            <Route path="features" element={<LazyFeatures />} />
            <Route path="reviews" element={<LazyReviews />} />
          </Route>
          <Route path="*" element={<LazyNotFoundPage />} />
        </Routes>
      </Suspense>
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
}

export default App;
