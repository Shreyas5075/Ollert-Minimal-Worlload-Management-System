import { useState } from 'react';
import Layout from '../components/Layout';
import StatusBadge from '../components/StatusBadge';
import { staffMembers, staffTasks } from '../data/mockData';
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
  // Joel is expanded by default since he's the one Sarah usually checks
  const [expandedUser, setExpandedUser] = useState('staff-003');
  const [activeTabMap, setActiveTabMap]  = useState({});
  const [searchTerm, setSearchTerm]      = useState('');

  // pick a bar colour based on how close someone is to capacity
  function getBarColor(used, total) {
    const ratio = used / total;
    if (ratio >= 0.75) return '#e53935';  // red — overloaded
    if (ratio >= 0.50) return '#ffc107';  // amber — watch this
    return '#43a047';                     // green — fine
  }

  function toggleExpand(id) {
    setExpandedUser(expandedUser === id ? null : id);
  }

  // each staff card tracks its own selected tab independently
  function getActiveTab(staffId) {
    return activeTabMap[staffId] || 'teaching';
  }
  function setActiveTab(staffId, tab) {
    setActiveTabMap((prev) => ({ ...prev, [staffId]: tab }));
  }

  // filter staff list by the search box at the bottom
  const filteredStaff = staffMembers.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout userName="Dr. Sarah Thompson" isAdmin navSubtitle="Dr. Sarah Thompson">
      <div className="admin-workload" id="admin-workload-page">
        <div className="workload-header">
          <h2 className="page-title">Workload</h2>
          <button className="btn-print" id="btn-print-workload" onClick={() => window.print()}>
            Print
          </button>
        </div>

        {/* staff cards — one per team member */}
        <div className="staff-list" id="staff-list">
          {staffMembers.map((staff) => {
            const isExpanded = expandedUser === staff.id;
            const tab = getActiveTab(staff.id);
            const tasks = staffTasks[staff.id]?.[tab] || [];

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
                    <button className="btn-add-task" id={`btn-add-task-${staff.id}`}>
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
            <div className="people-card add-people" id="btn-add-people">
              <div className="people-avatar add">+</div>
              <span className="people-name add-label">add new people</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
