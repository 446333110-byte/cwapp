import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useCatCareStore } from './store/catCareStore';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Records from './pages/Records';
import Cats from './pages/Cats';
import History from './pages/History';
import Navigation from './components/Navigation';

function AppContent() {
  const { isLoggedIn } = useCatCareStore();

  if (!isLoggedIn) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/records" element={<Records />} />
          <Route path="/cats" element={<Cats />} />
          <Route path="/history" element={<History />} />
          <Route path="/login" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
