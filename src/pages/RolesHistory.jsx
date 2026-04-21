import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { rolesHistory } from '../data/mockData';
import './RolesHistory.css';

const TABS = ['Teaching', 'Research', 'Administration'];

/*
  Roles history page — tabbed view that shows task tables
  grouped by year under each workload category.

  Updated per Figma: now filtered to show BOTH 2025 and 2026
  data so users can review their full academic history across years.

  If the user arrives via sidebar links for Research or
  Administration, the URL will have ?tab=research etc.
  so we read that on mount and pre-select the right tab.
*/
export default function RolesHistory() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // figure out which tab to start on from the URL query param
  const initialTab = searchParams.get('tab') || 'teaching';
  const [activeTab, setActiveTab] = useState(
    TABS.find((t) => t.toLowerCase() === initialTab.toLowerCase()) || 'Teaching'
  );

  // grab the data for whatever category is selected
  const categoryData = rolesHistory[activeTab.toLowerCase()] || {};

  // show both 2025 and 2026 for historical context
  const years = Object.keys(categoryData).sort();

  return (
    <Layout userName={user?.full_name || user?.email} isAdmin={user?.is_admin} navSubtitle={user?.full_name || user?.email}>
      <div className="roles-history" id="roles-history-page">
        <h2 className="page-title">Roles History</h2>

        {/* top-level category tabs */}
        <div className="tab-row" id="category-tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
              id={`tab-${tab.toLowerCase()}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* one table per year (e.g. 2025, 2026) */}
        {years.map((year) => (
          <div className="year-section" key={year}>
            <h3 className="year-heading">{year}</h3>

            {/* teal bar repeats the tabs above the table for context */}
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

            <table className="task-table" id={`task-table-${year}`}>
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
                {categoryData[year]?.map((task) => (
                  <tr
                    key={task.id}
                    className="task-row"
                    onClick={() => navigate(user?.is_admin ? '/admin/role-detail' : '/user/role-detail')}
                  >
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
          </div>
        ))}
      </div>
    </Layout>
  );
}
