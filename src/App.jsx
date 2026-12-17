import { Route, Routes } from 'react-router-dom';
import PublicLayout from './components/public/PublicLayout';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        {/* routes */}
      </Route>
    </Routes>
  );
}
