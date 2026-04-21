import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';

const TABS = ['Teaching', 'Research', 'Administration'];

export default function AdminRoles() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'teaching';
  
  const [activeTab, setActiveTab] = useState(
    TABS.find((t) => t.toLowerCase() === initialTab.toLowerCase()) || 'Teaching'
  );
  const [loading, setLoading] = useState(true);
  const [roleData, setRoleData] = useState({
    teaching: [],
    research: [],
    administration: []
  });

  useEffect(() => {
    setActiveTab(TABS.find((t) => t.toLowerCase() === initialTab.toLowerCase()) || 'Teaching');
  }, [initialTab]);

  useEffect(() => {
    if (user && user.is_admin) {
      Promise.all([
        api.getAllAssignments(),
        api.getRoles(),
        api.getUsers()
      ]).then(async ([assignments, roles, users]) => {
        const rolesMap = new Map();
        (roles || []).forEach(r => rolesMap.set(r.role_id, r));

        const usersMap = new Map();
        (users || []).forEach(u => usersMap.set(u.user_id || u.id, u));

        // Group by user & categories based on assignments
        const userCategories = {};
        
        (assignments || []).forEach(a => {
          const u_id = a.user_id;
          if (!userCategories[u_id]) {
            userCategories[u_id] = new Set();
          }
          const role = rolesMap.get(a.role_id) || {};
          const cat = (role.category || '').toLowerCase();
          if (cat.includes('teach')) userCategories[u_id].add('teaching');
          else if (cat.includes('research')) userCategories[u_id].add('research');
          else userCategories[u_id].add('administration');
        });

        const newRoleData = { teaching: [], research: [], administration: [] };
        
        Object.keys(userCategories).forEach(u_id => {
          const uInfo = usersMap.get(u_id) || { full_name: 'Unknown User', email: '' };
          const name = uInfo.full_name || uInfo.email;
          
          userCategories[u_id].forEach(cat => {
            if (newRoleData[cat]) {
              newRoleData[cat].push({ id: u_id, name: name });
            }
          });
        });

        // Pull from local mock tasks/people if provided by "Add Person/Add Task" logic earlier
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
             if(hasTeaching) newRoleData.teaching.push({ id: lp.id, name: lp.name });
             if(hasResearch) newRoleData.research.push({ id: lp.id, name: lp.name });
             if(hasAdmin) newRoleData.administration.push({ id: lp.id, name: lp.name });
          });
        } catch(e) {
          console.error("Local mock parsing error", e);
        }

        // Deduplicate people in arrays properly (using their ID)
        const uniqueData = { teaching: [], research: [], administration: [] };
        ['teaching', 'research', 'administration'].forEach(cat => {
            const seen = new Set();
            newRoleData[cat].forEach(p => {
                if(!seen.has(p.id)) {
                    seen.add(p.id);
                    uniqueData[cat].push(p);
                }
            });
            // Sort alphabetically by name
            uniqueData[cat].sort((a,b) => a.name.localeCompare(b.name));
        });

        setRoleData(uniqueData);
        setLoading(false);
      }).catch(err => {
        console.error("Failed to load generic roles matrix", err);
        setLoading(false);
      });
    }
  }, [user]);

  const activeCategoryCode = activeTab.toLowerCase();
  const currentPeople = roleData[activeCategoryCode] || [];

  return (
    <Layout userName={user?.full_name || user?.email} isAdmin={true} navSubtitle={user?.full_name || user?.email}>
      <div className="admin-roles" id="admin-roles-page" style={{ padding: '2rem' }}>
        <h2 className="page-title" style={{ marginBottom: '20px' }}>Roles: {activeTab}</h2>

        {/* top-level category tabs */}
        <div className="tab-row" id="category-tabs" style={{ marginBottom: '20px', display: 'flex', gap: '15px' }}>
          {TABS.map((tab) => (
            <button
              key={tab}
              style={{
                padding: '10px 20px',
                border: 'none',
                background: activeTab === tab ? '#2a7f8f' : '#e0e0e0',
                color: activeTab === tab ? 'white' : '#333',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'background 0.2s'
              }}
              onClick={() => {
                  setActiveTab(tab);
                  setSearchParams({ tab: tab.toLowerCase() });
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
            <LoadingSpinner text="Loading staff role directory..." />
        ) : (
            <div className="roles-list-container" style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', maxWidth: '600px' }}>
                {currentPeople.length > 0 ? (
                    <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {currentPeople.map(p => (
                            <li key={p.id} style={{ 
                              padding: '15px 20px', 
                              background: '#f8f9fa', 
                              borderRadius: '8px', 
                              borderLeft: '5px solid #2a7f8f', 
                              fontSize: '1.1rem', 
                              fontWeight: '600',
                              color: '#2c3e50',
                              display: 'flex',
                              alignItems: 'center',
                              boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
                            }}>
                                <span style={{ marginRight: '15px', fontSize: '1.3rem' }}>👤</span>
                                {p.name}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div style={{ padding: '30px', textAlign: 'center', color: '#666', fontSize: '1.2rem', background: '#f8f9fa', borderRadius: '8px' }}>
                      No staff members currently have assignments for {activeTab}.
                    </div>
                )}
            </div>
        )}
      </div>
    </Layout>
  );
}
