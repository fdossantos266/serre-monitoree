import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Serres from './pages/Serres';
import Alertes from './pages/Alertes';
import Stats from './pages/Stats';
import Admin from './pages/Admin';
import Parametres from './pages/Parametres';

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/serres" element={<Serres />} />
            <Route path="/alertes" element={<Alertes />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/parametres" element={<Parametres />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </UserProvider>
  );
}
