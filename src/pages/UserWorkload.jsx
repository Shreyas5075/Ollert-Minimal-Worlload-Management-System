import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import './UserWorkload.css';
import './UserWorkload.css';

const TABS = ['Teaching', 'Research', 'Administration'];

/*
  Standard user workload page — shows the user's own tasks
  filtered to 2026 only, with a combined status bar at the top
  and tabbed navigation between Teaching / Research / Admin.

  This replaces the old nested sidebar approach where categories
  were sub-items under Workload. Now they live as tabs on this page.
*/
export default function UserWorkload() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('Teaching');
  const [workload, setWorkload] = useState({
    teaching: { used: 0, total: 100 },
    research: { used: 0, total: 100 },
    administration: { used: 0, total: 100 }
  });
  const [tasks, setTasks] = useState({
    teaching: [],
    research: [],
    administration: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      api.getMeAssignments().then(async (assignments) => {
        const uniqueRoleIds = [...new Set(assignments.map(a => a.role_id))];
        const rolePromises = uniqueRoleIds.map(id => api.getRole(id).catch(() => null));
        const rolesList = await Promise.all(rolePromises);
        
        const rolesMap = new Map();
        rolesList.forEach(r => { if (r && r.role_id) rolesMap.set(r.role_id, r); });

        let teachingHrs = 0;
        let researchHrs = 0;
        let adminHrs = 0;
        
        const newTasks = { teaching: [], research: [], administration: [] };
        
        assignments.forEach(a => {
          const dueDateStr = a.due_date || '';
          // Filter to only include tasks due in 2026
          if (!dueDateStr.includes('2026')) return;

          const role = rolesMap.get(a.role_id) || {};
          const hrs = a.allocated_hrs || 0;
          const categoryTitle = (role.category || '').toLowerCase();

          let catKey = 'administration';
          if (categoryTitle.includes('teach')) catKey = 'teaching';
          else if (categoryTitle.includes('research')) catKey = 'research';

          if (catKey === 'teaching') teachingHrs += hrs;
          else if (catKey === 'research') researchHrs += hrs;
          else adminHrs += hrs;

          newTasks[catKey].push({
            id: a.assign_id || Math.random().toString(),
            task: role.title || 'Unknown Task',
            totalHour: hrs + ' Hour',
            dueDate: a.due_date || 'No Date',
            status: a.status || 'Not started',
            notes: a.notes || ''
          });
        });

        // Add local mock tasks assigned by the admin
        const saved = localStorage.getItem('ollert_admin_tasks');
        const localTasks = saved ? JSON.parse(saved) : [];
        const myId = user.user_id || user.id;

        localTasks.forEach(lt => {
          // ensure loose equality to match both string "id" and integer id
          if (String(lt.userId) === String(myId)) {
            const ltCat = lt.category.toLowerCase();
            const hrs = parseInt(lt.taskData.totalHour) || 0;
            
            if (ltCat === 'teaching') teachingHrs += hrs;
            else if (ltCat === 'research') researchHrs += hrs;
            else adminHrs += hrs;
            
            if (newTasks[ltCat]) {
              newTasks[ltCat].push(lt.taskData);
            }
          }
        });

        setWorkload({
          teaching: { used: teachingHrs, total: 100 },
          research: { used: researchHrs, total: 100 },
          administration: { used: adminHrs, total: 100 }
        });
        setTasks(newTasks);
        setLoading(false);
      });
    }
  }, [user]);

  const { teaching, research, administration } = workload;

  // combined status bar — all three categories rolled up
  const totalUsed = teaching.used + research.used + administration.used;
  const totalMax  = teaching.total + research.total + administration.total;
  const overallPct = totalMax === 0 ? 0 : Math.round((totalUsed / totalMax) * 100);

  // colour-code: green < 50%, amber 50-74%, red >= 75%
  let statusColor = '#43a047';
  let statusLabel = 'Green';
  if (overallPct >= 75) {
    statusColor = '#e53935';
    statusLabel = 'Red';
  } else if (overallPct >= 50) {
    statusColor = '#ffc107';
    statusLabel = 'Amber';
  }

  // grab 2026 tasks for the selected category
  const tasks2026 = tasks[activeTab.toLowerCase()] || [];

  if (loading) {
    return (
      <Layout userName={user?.full_name || user?.email} navSubtitle={user?.full_name || user?.email}>
        <LoadingSpinner text="Loading workload..." />
      </Layout>
    );
  }

  return (
    <Layout userName={user?.full_name || user?.email} navSubtitle={user?.full_name || user?.email}>
      <div className="user-workload" id="user-workload-page">
        <div className="workload-header">
          <h2 className="page-title">Workload 2026</h2>
          <button className="btn-print" id="btn-print-workload" onClick={() => window.print()}>
            Print
          </button>
        </div>

        {/* combined status bar showing total hours across all categories */}
        <div className="workload-status-bar" id="user-workload-status">
          <div className="workload-status-info">
            <span className="workload-status-label">Overall</span>
            <span className="workload-status-hours">{totalUsed}hr / {totalMax}hr</span>
          </div>
          <div className="workload-status-track">
            <div
              className="workload-status-fill"
              style={{ width: `${overallPct}%`, backgroundColor: statusColor }}
            />
          </div>
          <span className="workload-status-text" style={{ color: statusColor }}>{statusLabel}</span>
        </div>

        {/* category tabs */}
        <div className="workload-tabs" id="workload-tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`workload-tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
              id={`workload-tab-${tab.toLowerCase()}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* task table for 2026 */}
        <div className="workload-table-section">
          <div className="table-tab-bar">
            {TABS.map((tab) => (
              <span
                key={tab}
                className={`table-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </span>
            ))}
          </div>

          <table className="task-table" id="workload-task-table-2026">
            <thead>
              <tr>
                <th>Task</th>
                <th>Total Hour</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {tasks2026.length > 0 ? (
                tasks2026.map((task) => (
                  <tr key={task.id} className="task-row">
                    <td className="task-name">{task.task}</td>
                    <td>{task.totalHour}</td>
                    <td>
                      <span className="due-date-badge">{task.dueDate}</span>
                    </td>
                    <td><StatusBadge status={task.status} /></td>
                    <td className="task-notes">{task.notes}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-tasks">No tasks for 2026 in this category.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
