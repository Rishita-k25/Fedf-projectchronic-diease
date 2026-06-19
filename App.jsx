import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HealthProvider } from './context/HealthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

// CO5: Evaluate routing strategies and front-end architectures.
// React Router DOM implements client-side routing, preventing full-page reloads and maintaining application state.
// We configure conditional route guarding based on the user's authentication context to protect dashboards.

// Pages
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import VitalsLog from './pages/VitalsLog';
import TrendCharts from './pages/TrendCharts';
import Alerts from './pages/Alerts';
import MedicationTracker from './pages/MedicationTracker';
import DoctorNotes from './pages/DoctorNotes';
import History from './pages/History';
import Notifications from './pages/Notifications';
import ExportPDF from './pages/ExportPDF';
import AdminPanel from './pages/AdminPanel';
import Settings from './pages/Settings';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DoctorLogin from './pages/DoctorLogin';
import { useHealth } from './context/HealthContext';

function AppContent() {
  const { isAuthenticated } = useHealth();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/doctor-login" element={<DoctorLogin />} />
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/vitals" element={<VitalsLog />} />
            <Route path="/trends" element={<TrendCharts />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/medication" element={<MedicationTracker />} />
            <Route path="/notes" element={<DoctorNotes />} />
            <Route path="/history" element={<History />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/export" element={<ExportPDF />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <HealthProvider>
      <Router>
        <AppContent />
      </Router>
    </HealthProvider>
  );
}

export default App;
