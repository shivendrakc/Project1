import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import WorkoutLogger from './pages/WorkoutLogger';
import History from './pages/History';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="log" element={<WorkoutLogger />} />
        <Route path="history" element={<History />} />
      </Route>
      {/* Redirect old routes or handle 404 if needed, for now just these */}
    </Routes>
  );
}

export default App;
