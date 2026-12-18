import { Route, Routes } from 'react-router-dom';
import PublicLayout from './components/public/PublicLayout';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import OrderPage from './pages/OrderPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import AdminLoginPage from './admin/pages/AdminLoginPage';
import AdminGate from './admin/AdminGate';
import AdminLayout from './admin/AdminLayout';
import DashboardPage from './admin/pages/DashboardPage';
import ProductsPage from './admin/pages/ProductsPage';
import ProductFormPage from './admin/pages/ProductFormPage';
import SalesPage from './admin/pages/SalesPage';
import OrdersPage from './admin/pages/OrdersPage';
import RestockPage from './admin/pages/RestockPage';
import HistoryPage from './admin/pages/HistoryPage';
import ReportsPage from './admin/pages/ReportsPage';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="product/:id" element={<ProductDetailPage />} />
        <Route path="order/:id" element={<OrderPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <AdminGate>
            <AdminLayout />
          </AdminGate>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/new" element={<ProductFormPage mode="new" />} />
        <Route path="products/:id/edit" element={<ProductFormPage mode="edit" />} />
        <Route path="sales" element={<SalesPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="restock" element={<RestockPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="reports" element={<ReportsPage />} />
      </Route>
      </Routes>
    </>
  );
}
