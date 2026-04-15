import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

/*
  Collapsible sidebar navigation.

  Standard users see:  Dashboard → Workload (Teaching/Research/Admin) → Notes
  Admin users see:     Dashboard → Workload → Roles (with people counts) → People → Notes

  The nested Teaching section has year sub-items (2025 / 2026) which
  link to the roles-history page. Research and Administration are flat
  links with a ?tab= query param so RolesHistory knows which tab to open.
*/
export default function Sidebar({ userName, isAdmin = false }) {
  const navigate = useNavigate();
  const location = useLocation();

  // accordion states — workload starts open so user can see their tasks
  const [workloadOpen, setWorkloadOpen] = useState(true);
  const [teachingOpen, setTeachingOpen] = useState(true);
  const [rolesOpen, setRolesOpen]       = useState(false);

  const basePath = isAdmin ? '/admin' : '/user';

  // helper to highlight the current page in the sidebar
  const isActive = (path) => location.pathname === path;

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

        {/* ---- Workload accordion ---- */}
        <div className="sidebar-section">
          <div
            className={`sidebar-item has-children ${workloadOpen ? 'open' : ''}`}
            onClick={() => {
              setWorkloadOpen(!workloadOpen);
              // for admins, clicking Workload itself navigates to the workload page
              if (isAdmin) navigate(`${basePath}/workload`);
            }}
            id="nav-workload"
          >
            <span className="sidebar-item-text">Workload</span>
            <span className={`sidebar-arrow ${workloadOpen ? 'open' : ''}`}>›</span>
          </div>

          {/* standard user gets nested Teaching / Research / Admin sub-items */}
          {workloadOpen && !isAdmin && (
            <div className="sidebar-children">
              {/* Teaching with year sub-items */}
              <div className="sidebar-section">
                <div
                  className={`sidebar-item child has-children ${teachingOpen ? 'open' : ''}`}
                  onClick={() => setTeachingOpen(!teachingOpen)}
                >
                  <span className="sidebar-item-text">Teaching</span>
                  <span className={`sidebar-arrow ${teachingOpen ? 'open' : ''}`}>›</span>
                </div>

                {teachingOpen && (
                  <div className="sidebar-children">
                    <div
                      className={`sidebar-item grandchild ${isActive(`${basePath}/roles-history`) && location.search === '' ? 'active' : ''}`}
                      onClick={() => navigate(`${basePath}/roles-history`)}
                    >
                      <span className="sidebar-item-text">2025</span>
                    </div>
                    <div
                      className={`sidebar-item grandchild ${isActive(`${basePath}/role-detail`) ? 'active' : ''}`}
                      onClick={() => navigate(`${basePath}/roles-history`)}
                    >
                      <span className="sidebar-item-text">2026</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Research — flat link, passes tab param */}
              <div
                className="sidebar-item child"
                onClick={() => navigate(`${basePath}/roles-history?tab=research`)}
              >
                <span className="sidebar-item-text">Research</span>
              </div>

              {/* Administration */}
              <div
                className="sidebar-item child"
                onClick={() => navigate(`${basePath}/roles-history?tab=administration`)}
              >
                <span className="sidebar-item-text">Administration</span>
              </div>
            </div>
          )}
        </div>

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
    </aside>
  );
}
