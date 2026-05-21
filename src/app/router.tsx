import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { ROUTES } from '@/config/routes';
import { HomePage } from '@/pages/Home';
import { CatalogPage } from '@/pages/Catalog';
import { ProductDetailsPage } from '@/pages/ProductDetails';
import { CartPage } from '@/pages/Cart';
import { CheckoutPage } from '@/pages/Checkout';
import { CheckoutSuccessPage } from '@/pages/CheckoutSuccess';
import { HowItWorksPage } from '@/pages/HowItWorks';
import { AboutPage } from '@/pages/About';
import { FAQPage } from '@/pages/FAQ';
import { NotFoundPage } from '@/pages/NotFound';

export const AppRouter = () => (
  <Routes>
    <Route element={<MainLayout />}>
      <Route path={ROUTES.home} element={<HomePage />} />
      <Route path={ROUTES.catalog} element={<CatalogPage />} />
      <Route path={ROUTES.productDetails} element={<ProductDetailsPage />} />
      <Route path={ROUTES.cart} element={<CartPage />} />
      <Route path={ROUTES.checkout} element={<CheckoutPage />} />
      <Route path={ROUTES.checkoutSuccess} element={<CheckoutSuccessPage />} />
      <Route path={ROUTES.howItWorks} element={<HowItWorksPage />} />
      <Route path={ROUTES.about} element={<AboutPage />} />
      <Route path={ROUTES.faq} element={<FAQPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
