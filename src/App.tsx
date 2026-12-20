import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { BrandLoader } from '@/components/BrandLoader';
import Home from '@/pages/Home';

const About = lazy(() => import('@/pages/About'));
const Products = lazy(() => import('@/pages/Products'));
const ProductDetails = lazy(() => import('@/pages/ProductDetails'));
const Quality = lazy(() => import('@/pages/Quality'));
const WhyVitanex = lazy(() => import('@/pages/WhyVitanex'));
const Industries = lazy(() => import('@/pages/Industries'));
const Contact = lazy(() => import('@/pages/Contact'));
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const Terms = lazy(() => import('@/pages/Terms'));
const ThankYou = lazy(() => import('@/pages/ThankYou'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<BrandLoader variant="page" />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<ProductDetails />} />
            <Route path="/quality-supply" element={<Quality />} />
            <Route path="/why-vitanex" element={<WhyVitanex />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<Terms />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
