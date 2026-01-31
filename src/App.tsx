import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Onboarding from './pages/Onboarding';
import AgencyDashboard from './pages/AgencyDashboard';
import Studio from './pages/Studio';
import ModelsPage from './pages/ModelsPage';
import NotFound from './pages/NotFound';
import { AuthProvider } from './context/AuthContext';
import { ProtectedLayout } from './components/layout/ProtectedLayout';



function App() {
  return (
    <AuthProvider>
      <Router>
        {/* DevNav removed */}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/onboarding" element={<Onboarding />} />

          {/* Protected Routes */}
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<AgencyDashboard />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/models" element={<ModelsPage />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
