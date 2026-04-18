import { useState } from 'react';
import Layout from '../components/Layout';
import StatusBadge from '../components/StatusBadge';
import { rolesHistory, standardUserWorkload } from '../data/mockData';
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
  const [activeTab, setActiveTab] = useState('Teaching');

  const { teaching, research, administration } = standardUserWorkload;

  // combined status bar — all three categories rolled up
  const totalUsed = teaching.used + research.used + administration.used;
  const totalMax  = teaching.total + research.total + administration.total;
  const overallPct = Math.round((totalUsed / totalMax) * 100);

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
  const categoryData = rolesHistory[activeTab.toLowerCase()] || {};
  const tasks2026 = categoryData['2026'] || [];

  return (
    <Layout userName="Zulikram Zainuddin" navSubtitle="Zulikram Zainuddin">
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
