import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

import { useAuth } from '../context/AuthContext';
import { api } from '../api';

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
  const { logout } = useAuth();

  // accordion states — only admin needs the roles dropdown now
  const [rolesOpen, setRolesOpen] = useState(false);
  const [roleCounts, setRoleCounts] = useState({ teaching: 0, research: 0, administration: 0 });

  useEffect(() => {
    if (isAdmin) {
      api.getAllAssignments()
      .then(async (assignments) => {
        if (!assignments) return;
        const rolesMap = new Map();
        const roles = await api.getRoles();
        (roles || []).forEach(r => rolesMap.set(r.role_id, r));
        
        const userCategories = {};
        assignments.forEach(a => {
          const u_id = a.user_id;
          if (!userCategories[u_id]) userCategories[u_id] = new Set();
          const role = rolesMap.get(a.role_id) || {};
          const cat = (role.category || '').toLowerCase();
          if (cat.includes('teach')) userCategories[u_id].add('teaching');
          else if (cat.includes('research')) userCategories[u_id].add('research');
          else userCategories[u_id].add('administration');
        });

        // Mix in local mock people/tasks
        try {
          const localTasksRaw = localStorage.getItem('ollert_admin_tasks');
          const localTasks = localTasksRaw ? JSON.parse(localTasksRaw) : [];
          const localPeopleRaw = localStorage.getItem('ollert_admin_people');
          const localPeople = localPeopleRaw ? JSON.parse(localPeopleRaw) : [];

          localPeople.forEach(lp => {
             let hasTeaching = false, hasResearch = false, hasAdmin = false;
             localTasks.forEach(t => {
                 if(t.userId === lp.id) {
                     const c = t.category.toLowerCase();
                     if(c === 'teaching') hasTeaching = true;
                     if(c === 'research') hasResearch = true;
                     if(c === 'administration') hasAdmin = true;
                 }
             });
             // We just merge generic people if they have tasks directly
          });
          
          Object.values(localTasks).forEach(lt => {
            const lp_id = lt.userId;
            if (!userCategories[lp_id]) userCategories[lp_id] = new Set();
            const c = lt.category.toLowerCase();
            if (c === 'teaching' || c === 'research' || c === 'administration') {
              userCategories[lp_id].add(c);
            }
          });
        } catch(e) {
          console.error(e);
        }

        let tCount = 0, rCount = 0, aCount = 0;
        Object.values(userCategories).forEach(cats => {
          if (cats.has('teaching')) tCount++;
          if (cats.has('research')) rCount++;
          if (cats.has('administration')) aCount++;
        });
        setRoleCounts({ teaching: tCount, research: rCount, administration: aCount });
      })
      .catch(console.error);
    }
  }, [isAdmin]);

  const basePath = isAdmin ? '/admin' : '/user';

  // helper to highlight the current page in the sidebar
  const isActive = (path) => location.pathname === path;

  // log the user out and send them back to login
  function handleLogout() {
    logout();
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

        {/* ---- Workload History ---- */}
        <div
          className={`sidebar-item ${isActive(`${basePath}/workload-history`) ? 'active' : ''}`}
          onClick={() => navigate(`${basePath}/workload-history`)}
          id="nav-workload-history"
        >
          <span className="sidebar-item-text">Workload History</span>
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
                <div 
                  className={`sidebar-item child role-count ${location.search.includes('tab=teaching') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); navigate('/admin/roles?tab=teaching'); }}
                >
                  <span className="sidebar-item-text">Teacher</span>
                  <span className="role-badge">{roleCounts.teaching} People</span>
                </div>
                <div 
                  className={`sidebar-item child role-count ${location.search.includes('tab=research') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); navigate('/admin/roles?tab=research'); }}
                >
                  <span className="sidebar-item-text">Researcher</span>
                  <span className="role-badge">{roleCounts.research} People</span>
                </div>
                <div 
                  className={`sidebar-item child role-count ${location.search.includes('tab=administration') ? 'active' : ''}`}
                  onClick={(e) => { e.stopPropagation(); navigate('/admin/roles?tab=administration'); }}
                >
                  <span className="sidebar-item-text">Administrator</span>
                  <span className="role-badge">{roleCounts.administration} People</span>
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
