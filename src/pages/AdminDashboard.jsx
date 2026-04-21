import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import WorkloadDonut from '../components/WorkloadDonut';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import './Dashboard.css';
import './Dashboard.css';

/*
  Admin dashboard — same layout as the standard one but the stat
  cards include a "people" count. Updated to show "DASHBOARD 2026"
  and use a dynamic combined status bar across all 3 categories.
*/
export default function AdminDashboard() {
  const { user } = useAuth();
  const [workload, setWorkload] = useState({
    teaching: { people: 0, used: 0, total: 500 },
    research: { people: 0, used: 0, total: 500 },
    administration: { people: 0, used: 0, total: 500 }
  });
  const [donutParams, setDonutParams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.is_admin) {
      Promise.all([
        api.getRoles(),
        api.getAllAssignments()
      ]).then(([rolesRes, allAssignmentsRes]) => {
        const rolesList = rolesRes || [];
        const rolesMap = new Map();
        rolesList.forEach(r => rolesMap.set(r.role_id, r));

        let teachHrs = 0, resHrs = 0, admHrs = 0;
        let teachPpl = new Set(), resPpl = new Set(), admPpl = new Set();

        const allAssignments = allAssignmentsRes || [];
        
        allAssignments.forEach(a => {
          const role = rolesMap.get(a.role_id) || {};
          const hrs = a.allocated_hrs || 0;
          const categoryTitle = (role.category || '').toLowerCase();

          if (categoryTitle.includes('teach')) {
            teachHrs += hrs;
            teachPpl.add(a.user_id);
          } else if (categoryTitle.includes('research')) {
            resHrs += hrs;
            resPpl.add(a.user_id);
          } else {
            admHrs += hrs;
            admPpl.add(a.user_id);
          }
        });

        const newWorkload = {
          teaching: { people: teachPpl.size, used: teachHrs, total: 500, percentage: Math.round(teachHrs/5) },
          research: { people: resPpl.size, used: resHrs, total: 500, percentage: Math.round(resHrs/5) },
          administration: { people: admPpl.size, used: admHrs, total: 500, percentage: Math.round(admHrs/5) }
        };
        setWorkload(newWorkload);

        const total = teachHrs + resHrs + admHrs || 1;
        setDonutParams([
          { name: 'Teaching', value: (teachHrs / total) * 100, color: '#2a7f8f' },
          { name: 'Research', value: (resHrs / total) * 100, color: '#5b9bd5' },
          { name: 'Administration', value: (admHrs / total) * 100, color: '#1e3a5f' }
        ]);
        setLoading(false);
      }).catch(err => {
        console.error("Admin dashboard failed:", err);
        setLoading(false);
      });
    }
  }, [user]);

  const { teaching, research, administration } = workload;

  const progressData = [
    { label: 'Teaching',       value: teaching.used,       max: teaching.total,       color: '#2a7f8f' },
    { label: 'Research',       value: research.used,       max: research.total,       color: '#5b9bd5' },
    { label: 'Administration', value: administration.used, max: administration.total, color: '#1e3a5f' },
  ];

  // combined status bar — sum of all three categories
  const totalUsed = teaching.used + research.used + administration.used;
  const totalMax  = teaching.total + research.total + administration.total;
  const overallPct = totalMax === 0 ? 0 : Math.round((totalUsed / totalMax) * 100);

  // colour-code status: green < 50%, amber 50-74%, red >= 75%
  let statusColor = '#43a047';
  let statusLabel = 'Green';
  if (overallPct >= 75) {
    statusColor = '#e53935';
    statusLabel = 'Red';
  } else if (overallPct >= 50) {
    statusColor = '#ffc107';
    statusLabel = 'Amber';
  }

  if (loading) {
    return (
      <Layout userName={user?.full_name || user?.email} isAdmin navSubtitle={user?.full_name || user?.email}>
        <LoadingSpinner text="Loading dashboard..." />
      </Layout>
    );
  }

  return (
    <Layout userName={user?.full_name || user?.email} isAdmin navSubtitle={user?.full_name || user?.email}>
      <div className="dashboard" id="admin-dashboard">
        <div className="dashboard-header">
          <h2 className="dashboard-title">DASHBOARD 2026</h2>
          <button className="btn-print" id="btn-print-admin" onClick={() => window.print()}>
            Print
          </button>
        </div>

        <div className="stat-cards-row" id="admin-stat-cards">
          <StatCard
            title="Teaching"
            hours={teaching.used}
            total={teaching.total}
            percentage={teaching.percentage}
            people={teaching.people}
          />
          <StatCard
            title="Research"
            hours={research.used}
            total={research.total}
            percentage={research.percentage}
            people={research.people}
          />
          <StatCard
            title="Administration"
            hours={administration.used}
            total={administration.total}
            percentage={administration.percentage}
            people={administration.people}
          />
        </div>

        <div className="dashboard-charts" id="admin-charts">
          <div className="chart-section">
            <WorkloadDonut data={donutParams} />
          </div>

          <div className="progress-section">
            {progressData.map((item) => (
              <div className="progress-bar-row" key={item.label}>
                <span className="progress-label">{item.label}</span>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${(item.value / item.max) * 100}%`,
                      backgroundColor: item.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* combined status bar — all 3 categories rolled up */}
        <div className="status-bar-container" id="admin-status-bar">
          <div className="status-bar-info">
            <span className="status-bar-hours">{totalUsed}hr / {totalMax}hr</span>
          </div>
          <div className="status-bar">
            <div
              className="status-bar-fill"
              style={{ width: `${overallPct}%`, backgroundColor: statusColor }}
            />
          </div>
          <span className="status-label" style={{ color: statusColor }}>{statusLabel}</span>
        </div>
      </div>
    </Layout>
  );
}
