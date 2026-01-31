
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Onboarding from './pages/Onboarding';
import AgencyDashboard from './pages/AgencyDashboard';
import Studio from './pages/Studio';

const DevNav = () => (
  <nav className="fixed bottom-0 right-0 z-[100] bg-black/80 text-white text-xs p-2 m-2 rounded">
    <ul className="flex gap-4">
      <li><Link to="/">Home</Link></li>
      <li><Link to="/onboarding">Onboarding</Link></li>
      <li><Link to="/dashboard">Dashboard</Link></li>
      <li><Link to="/studio">Studio</Link></li>
    </ul>
  </nav>
);

function App() {
  return (
    <Router>
      <DevNav />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/dashboard" element={<AgencyDashboard />} />
        <Route path="/studio" element={<Studio />} />
      </Routes>
    </Router>
  );
}

export default App;
