import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// page-level components
import LoginPage from './pages/LoginPage';
import StandardDashboard from './pages/StandardDashboard';
import UserWorkload from './pages/UserWorkload';
import RolesHistory from './pages/RolesHistory';
import RoleDetail from './pages/RoleDetail';
import AdminDashboard from './pages/AdminDashboard';
import AdminWorkload from './pages/AdminWorkload';
import NotesPage from './pages/NotesPage';

/*
  Route layout for Ollert MWMS.
  Standard users get /user/* and admins get /admin/*.
  Both share the same Notes component — we pass isAdmin
  so the sidebar highlights correctly.
*/
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* standard user pages */}
        <Route path="/user/dashboard" element={<StandardDashboard />} />
        <Route path="/user/workload" element={<UserWorkload />} />
        <Route path="/user/roles-history" element={<RolesHistory />} />
        <Route path="/user/role-detail" element={<RoleDetail />} />
        <Route path="/user/notes" element={<NotesPage />} />

        {/* admin-only pages */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/workload" element={<AdminWorkload />} />
        <Route path="/admin/notes" element={<NotesPage isAdmin />} />

        {/* anything else → kick back to login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
