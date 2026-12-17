import { Route, Routes } from 'react-router-dom';
import PublicLayout from './components/public/PublicLayout';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="shop" element={<ShopPage />} />
        {/* routes */}
      </Route>
    </Routes>
  );
}
