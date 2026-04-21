import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// page-level components
import LoginPage from './pages/LoginPage';
import StandardDashboard from './pages/StandardDashboard';
import UserWorkload from './pages/UserWorkload';
import WorkloadHistory from './pages/WorkloadHistory';
import RolesHistory from './pages/RolesHistory';
import RoleDetail from './pages/RoleDetail';
import AdminDashboard from './pages/AdminDashboard';
import AdminWorkload from './pages/AdminWorkload';
import AdminRoles from './pages/AdminRoles';
import NotesPage from './pages/NotesPage';

// Simple Route Protection components
function PrivateRoute({ children, adminOnly }) {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/" replace />;
  }
  
  if (adminOnly && !user.is_admin) {
    return <Navigate to="/user/dashboard" replace />;
  }

  return children;
}

/*
  Route layout for Ollert MWMS.
  Standard users get /user/* and admins get /admin/*.
  Both share the same Notes component — we pass isAdmin
  so the sidebar highlights correctly.
*/
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* standard user pages */}
          <Route path="/user/dashboard" element={<PrivateRoute><StandardDashboard /></PrivateRoute>} />
          <Route path="/user/workload" element={<PrivateRoute><UserWorkload /></PrivateRoute>} />
          <Route path="/user/workload-history" element={<PrivateRoute><WorkloadHistory /></PrivateRoute>} />
          <Route path="/user/roles-history" element={<PrivateRoute><RolesHistory /></PrivateRoute>} />
          <Route path="/user/role-detail" element={<PrivateRoute><RoleDetail /></PrivateRoute>} />
          <Route path="/user/notes" element={<PrivateRoute><NotesPage /></PrivateRoute>} />

          {/* admin-only pages */}
          <Route path="/admin/dashboard" element={<PrivateRoute adminOnly><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/workload" element={<PrivateRoute adminOnly><AdminWorkload /></PrivateRoute>} />
          <Route path="/admin/workload-history" element={<PrivateRoute adminOnly><WorkloadHistory isAdmin /></PrivateRoute>} />
          <Route path="/admin/roles" element={<PrivateRoute adminOnly><AdminRoles /></PrivateRoute>} />
          <Route path="/admin/roles-history" element={<PrivateRoute adminOnly><RolesHistory /></PrivateRoute>} />
          <Route path="/admin/role-detail" element={<PrivateRoute adminOnly><RoleDetail /></PrivateRoute>} />
          <Route path="/admin/notes" element={<PrivateRoute adminOnly><NotesPage isAdmin /></PrivateRoute>} />

          {/* anything else → kick back to login */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
