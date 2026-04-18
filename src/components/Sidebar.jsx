import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

/*
  Collapsible sidebar navigation.

  Standard users see:  Dashboard → Workload → Roles History → Notes → Logout
  Admin users see:     Dashboard → Workload → Roles (with people counts) → People → Notes → Logout

  Simplified per Figma — Teaching/Research/Administration tabs
  are now handled inside the Workload and Roles History pages
  themselves, not as nested sidebar sub-items.
*/
export default function Sidebar({ userName, isAdmin = false }) {
  const navigate = useNavigate();
  const location = useLocation();

  // accordion states — only admin needs the roles dropdown now
  const [rolesOpen, setRolesOpen] = useState(false);

  const basePath = isAdmin ? '/admin' : '/user';

  // helper to highlight the current page in the sidebar
  const isActive = (path) => location.pathname === path;

  // log the user out and send them back to login
  function handleLogout() {
    navigate('/login');
  }

  return (
    <aside className="sidebar" id="main-sidebar">
      {/* user avatar + name at the top */}
      <div className="sidebar-user">
        <div className="sidebar-avatar">
          {userName?.charAt(0)?.toUpperCase() || 'U'}
        </div>
        <span className="sidebar-user-name">{userName}</span>
      </div>

      <nav className="sidebar-nav">
        {/* ---- Dashboard link ---- */}
        <div
          className={`sidebar-item ${isActive(`${basePath}/dashboard`) ? 'active' : ''}`}
          onClick={() => navigate(`${basePath}/dashboard`)}
          id="nav-dashboard"
        >
          <span className="sidebar-item-text">Dashboard</span>
        </div>

        {/* ---- Workload — direct link for both roles ---- */}
        <div
          className={`sidebar-item ${isActive(`${basePath}/workload`) ? 'active' : ''}`}
          onClick={() => navigate(`${basePath}/workload`)}
          id="nav-workload"
        >
          <span className="sidebar-item-text">Workload</span>
        </div>

        {/* ---- Standard user: Roles History as its own top-level item ---- */}
        {!isAdmin && (
          <div
            className={`sidebar-item ${isActive(`${basePath}/roles-history`) ? 'active' : ''}`}
            onClick={() => navigate(`${basePath}/roles-history`)}
            id="nav-roles-history"
          >
            <span className="sidebar-item-text">Roles History</span>
          </div>
        )}

        {/* ---- Admin-only: Roles breakdown with people counts ---- */}
        {isAdmin && (
          <div className="sidebar-section">
            <div
              className={`sidebar-item has-children ${rolesOpen ? 'open' : ''}`}
              onClick={() => setRolesOpen(!rolesOpen)}
              id="nav-roles"
            >
              <span className="sidebar-item-text">Roles</span>
              <span className={`sidebar-arrow ${rolesOpen ? 'open' : ''}`}>›</span>
            </div>

            {rolesOpen && (
              <div className="sidebar-children">
                <div className="sidebar-item child role-count">
                  <span className="sidebar-item-text">Teacher</span>
                  <span className="role-badge">10 People</span>
                </div>
                <div className="sidebar-item child role-count">
                  <span className="sidebar-item-text">Researcher</span>
                  <span className="role-badge">15 People</span>
                </div>
                <div className="sidebar-item child role-count">
                  <span className="sidebar-item-text">Administrator</span>
                  <span className="role-badge">5 People</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ---- Admin-only: People shortcut ---- */}
        {isAdmin && (
          <div
            className={`sidebar-item ${isActive(`${basePath}/people`) ? 'active' : ''}`}
            onClick={() => navigate(`${basePath}/workload`)}
            id="nav-people"
          >
            <span className="sidebar-item-text">People</span>
          </div>
        )}

        {/* ---- Notes — visible to everyone ---- */}
        <div
          className={`sidebar-item ${isActive(`${basePath}/notes`) ? 'active' : ''}`}
          onClick={() => navigate(`${basePath}/notes`)}
          id="nav-notes"
        >
          <span className="sidebar-item-text">📝 Notes</span>
        </div>
      </nav>

      {/* ---- Logout button pinned to the bottom ---- */}
      <div className="sidebar-logout-area">
        <button
          className="sidebar-logout-btn"
          onClick={handleLogout}
          id="btn-logout"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
