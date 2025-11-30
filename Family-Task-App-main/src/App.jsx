import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import ResponsiveShell from './components/ResponsiveShell';
import Dashboard from './pages/Dashboard';
import TasksAssign from './pages/TasksAssign';
import Reminders from './pages/Reminders';
import Finance from './pages/Finance';
import Meals from './pages/Meals';
import Auth from './pages/Auth';
import Settings from './pages/Settings';
import Landing from './pages/Landing';
import { useAuth } from './context/AuthContext';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (!user) {
    // Redirect them to the /login page, but save the current location they were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  return children;
}

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth />} />
      
      {/* Protected routes */}
      <Route element={
        <ProtectedRoute>
          <ResponsiveShell />
        </ProtectedRoute>
      }>
        <Route path="/app" element={<Dashboard />} />
        <Route path="/app/tasks/assign" element={<TasksAssign />} />
        <Route path="/app/reminders" element={<Reminders />} />
        <Route path="/app/finance" element={<Finance />} />
        <Route path="/app/meals" element={<Meals />} />
        <Route path="/app/settings" element={<Settings />} />
      </Route>

      {/* Catch all route */}
      <Route path="*" element={<Navigate to={user ? "/app" : "/"} replace />} />
    </Routes>
  );
}
