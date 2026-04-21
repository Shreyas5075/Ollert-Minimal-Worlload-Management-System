import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import './AdminWorkload.css';
import './AdminWorkload.css';

/*
  Admin workload page — Sarah uses this to see each staff member's
  hours at a glance and drill into their individual task tables.

  Each staff card has:
    • avatar + name
    • category tabs (Teaching / Research / Admin)
    • a progress bar colour-coded by utilisation (red ≥75%, amber ≥50%, green below)
    • an expandable task table underneath

  Below the staff list there's a "People" grid showing avatars
  so Sarah can quickly see who's in her department.
*/
export default function AdminWorkload() {
  const { user } = useAuth();
  const [expandedUser, setExpandedUser] = useState(null);
  const [activeTabMap, setActiveTabMap]  = useState({});
  const [searchTerm, setSearchTerm]      = useState('');
  
  // Local persistence for mock added tasks & people
  const [localTasks, setLocalTasks] = useState(() => {
    const saved = localStorage.getItem('ollert_admin_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [localPeople, setLocalPeople] = useState(() => {
    const saved = localStorage.getItem('ollert_admin_people');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Save to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('ollert_admin_tasks', JSON.stringify(localTasks));
  }, [localTasks]);
  useEffect(() => {
    localStorage.setItem('ollert_admin_people', JSON.stringify(localPeople));
  }, [localPeople]);
  
  const [staffList, setStaffList] = useState([]);
  const [staffData, setStaffData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.is_admin) {
      Promise.all([
        api.getUsers(),
        api.getRoles()
      ]).then(async ([usersRes, rolesRes]) => {
        const users = usersRes || [];
        const rolesList = rolesRes || [];
        const rolesMap = new Map();
        rolesList.forEach(r => rolesMap.set(r.role_id, r));

        const formattedStaff = [];
        const taskMap = {};

        const allAssignments = await api.getAllAssignments() || [];
        
        // Group assignments by user
        const assignmentsByUser = {};
        allAssignments.forEach(a => {
           if (!assignmentsByUser[a.user_id]) assignmentsByUser[a.user_id] = [];
           assignmentsByUser[a.user_id].push(a);
        });

        for (const u of users) {
          const u_id = u.user_id || u.id;
          const assignments = assignmentsByUser[u_id] || [];
          
          let teachHrs = 0, resHrs = 0, admHrs = 0;
          const uTasks = { teaching: [], research: [], administration: [] };
          
          assignments.forEach(a => {
            const role = rolesMap.get(a.role_id) || {};
            const hrs = a.allocated_hrs || 0;
            const categoryTitle = (role.category || '').toLowerCase();
            let catKey = 'administration';
            if (categoryTitle.includes('teach')) catKey = 'teaching';
            else if (categoryTitle.includes('research')) catKey = 'research';

            if (catKey === 'teaching') teachHrs += hrs;
            else if (catKey === 'research') resHrs += hrs;
            else admHrs += hrs;

            uTasks[catKey].push({
              id: a.assign_id || Math.random().toString(),
              task: role.title || 'Unknown Task',
              totalHour: hrs + ' Hour',
              dueDate: a.due_date || 'No Date',
              status: a.status || 'Not started',
              notes: a.notes || ''
            });
          });

          // Mix in local mock tasks for this user
          localTasks.forEach(lt => {
            if (lt.userId === u_id) {
              const ltCat = lt.category.toLowerCase();
              if (uTasks[ltCat]) {
                uTasks[ltCat].push(lt.taskData);
                if (ltCat === 'teaching') teachHrs += parseInt(lt.taskData.totalHour) || 0;
                else if (ltCat === 'research') resHrs += parseInt(lt.taskData.totalHour) || 0;
                else admHrs += parseInt(lt.taskData.totalHour) || 0;
              }
            }
          });

          taskMap[u_id] = uTasks;
          formattedStaff.push({
            id: u_id,
            name: u.full_name || u.email,
            shortName: (u.full_name || u.email).split(' ')[0],
            teaching: { used: teachHrs, total: 100 },
            research: { used: resHrs, total: 100 },
            administration: { used: admHrs, total: 100 }
          });
        }
        
        // Mix in local mock people
        localPeople.forEach(lp => {
          formattedStaff.push(lp);
          taskMap[lp.id] = { teaching: [], research: [], administration: [] };
          // find their tasks if any
          localTasks.forEach(lt => {
            if (lt.userId === lp.id && taskMap[lp.id][lt.category]) {
              taskMap[lp.id][lt.category].push(lt.taskData);
            }
          });
        });

        setStaffList(formattedStaff);
        setStaffData(taskMap);
        if (formattedStaff.length > 0) setExpandedUser(formattedStaff[0].id);
        setLoading(false);
      });
    }
  }, [user, localTasks, localPeople]);

  function getBarColor(used, total) {
    if (total === 0) return '#43a047';
    const ratio = used / total;
    if (ratio >= 0.75) return '#e53935';  // red — overloaded
    if (ratio >= 0.50) return '#ffc107';  // amber — watch this
    return '#43a047';                     // green — fine
  }

  function toggleExpand(id) {
    setExpandedUser(expandedUser === id ? null : id);
  }

  function handleAddTask(staffId, activeTab) {
    const taskName = prompt(`Enter new ${activeTab} task name:`);
    if (!taskName) return;
    const hours = prompt('Enter allocated hours (e.g. 5):', '5') || '5';
    
    const newTask = {
      userId: staffId,
      category: activeTab,
      taskData: {
        id: `mock_t_${Date.now()}`,
        task: taskName,
        totalHour: `${hours} Hour`,
        dueDate: 'TBD',
        status: 'Not started',
        notes: ''
      }
    };
    setLocalTasks([...localTasks, newTask]);
  }

  function handleAddPerson() {
    const personName = prompt('Enter new staff member full name:');
    if (!personName) return;
    
    const newPerson = {
      id: `mock_p_${Date.now()}`,
      name: personName,
      shortName: personName.split(' ')[0],
      teaching: { used: 0, total: 100 },
      research: { used: 0, total: 100 },
      administration: { used: 0, total: 100 }
    };
    setLocalPeople([...localPeople, newPerson]);
  }

  function getActiveTab(staffId) {
    return activeTabMap[staffId] || 'teaching';
  }
  function setActiveTab(staffId, tab) {
    setActiveTabMap((prev) => ({ ...prev, [staffId]: tab }));
  }

  const filteredStaff = staffList.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Layout userName={user?.full_name || user?.email} isAdmin navSubtitle={user?.full_name || user?.email}>
        <LoadingSpinner text="Loading workload..." />
      </Layout>
    );
  }

  return (
    <Layout userName={user?.full_name || user?.email} isAdmin navSubtitle={user?.full_name || user?.email}>
      <div className="admin-workload" id="admin-workload-page">
        <div className="workload-header">
          <h2 className="page-title">Workload</h2>
          <button className="btn-print" id="btn-print-workload" onClick={() => window.print()}>
            Print
          </button>
        </div>

        {/* staff cards — one per team member */}
        <div className="staff-list" id="staff-list">
          {filteredStaff.map((staff) => {
            const isExpanded = expandedUser === staff.id;
            const tab = getActiveTab(staff.id);
            const tasks = staffData[staff.id]?.[tab] || [];

            // sum all three categories for the overall bar
            const totalUsed = staff.teaching.used + staff.research.used + staff.administration.used;
            const totalMax  = staff.teaching.total + staff.research.total + staff.administration.total;

            return (
              <div className={`staff-card ${isExpanded ? 'expanded' : ''}`} key={staff.id} id={`staff-${staff.id}`}>
                <div className="staff-card-main" onClick={() => toggleExpand(staff.id)}>
                  <div className="staff-info">
                    <div className="staff-avatar">
                      {staff.shortName.charAt(0)}
                    </div>
                    <div className="staff-name-area">
                      <span className="staff-name">{staff.name}</span>
                      <button
                        className="btn-task-tracker"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleExpand(staff.id);
                        }}
                      >
                        Task Tracker
                      </button>
                    </div>
                  </div>

                  {/* category tabs inline on the card */}
                  <div className="staff-category-tabs">
                    {['teaching', 'research', 'administration'].map((cat) => (
                      <span
                        key={cat}
                        className={`staff-tab ${tab === cat ? 'active' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveTab(staff.id, cat);
                        }}
                      >
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </span>
                    ))}
                  </div>

                  {/* utilisation bar */}
                  <div className="staff-progress">
                    <div className="staff-progress-track">
                      <div
                        className="staff-progress-fill"
                        style={{
                          width: `${(totalUsed / totalMax) * 100}%`,
                          backgroundColor: getBarColor(totalUsed, totalMax)
                        }}
                      />
                    </div>
                    <span className="staff-progress-text">
                      {totalUsed}hr / {totalMax}hr
                    </span>
                  </div>
                </div>

                {/* expanded task table */}
                {isExpanded && (
                  <div className="staff-expanded" id={`expanded-${staff.id}`}>
                    <table className="task-table admin-task-table">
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
                        {tasks.map((task) => (
                          <tr key={task.id}>
                            <td className="task-name">{task.task}</td>
                            <td>{task.totalHour}</td>
                            <td>
                              <span className="due-date-badge">{task.dueDate}</span>
                            </td>
                            <td><StatusBadge status={task.status} /></td>
                            <td className="task-notes">{task.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <button 
                      className="btn-add-task" 
                      id={`btn-add-task-${staff.id}`}
                      onClick={() => handleAddTask(staff.id, tab)}
                    >
                      + add task
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* people grid at the bottom */}
        <div className="people-section" id="people-section">
          <h3 className="section-heading">People</h3>
          <div className="people-search-row">
            <input
              type="text"
              placeholder="Search people..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
              id="search-people"
            />
          </div>
          <div className="people-grid">
            {filteredStaff.map((staff) => (
              <div className="people-card" key={staff.id}>
                <div className="people-avatar">
                  {staff.shortName.charAt(0)}
                </div>
                <span className="people-name">{staff.shortName}</span>
              </div>
            ))}
            <div className="people-card add-people" id="btn-add-people" onClick={handleAddPerson}>
              <div className="people-avatar add">+</div>
              <span className="people-name add-label">add new people</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
