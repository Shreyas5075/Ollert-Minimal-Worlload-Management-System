import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import WorkloadDonut from '../components/WorkloadDonut';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import './Dashboard.css';

/*
  Dashboard for a regular staff member (e.g. Zulikram).
  Three stat cards across the top, then a donut chart on the left
  and progress bars on the right, and finally a combined status bar
  at the bottom showing overall workload health across all 3 categories.

  Updated to show "DASHBOARD 2026" per Figma spec, and the status
  bar now dynamically computes from teaching + research + admin hours.
*/
export default function StandardDashboard() {
  const { user } = useAuth();
  const [workload, setWorkload] = useState({
    teaching: { used: 0, total: 100, percentage: 0 },
    research: { used: 0, total: 100, percentage: 0 },
    administration: { used: 0, total: 100, percentage: 0 }
  });
  const [donutParams, setDonutParams] = useState([]);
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
        
        assignments.forEach(a => {
          const role = rolesMap.get(a.role_id) || {};
          const hrs = a.allocated_hrs || 0;
          const categoryTitle = (role.category || '').toLowerCase();

          if (categoryTitle.includes('teach')) teachingHrs += hrs;
          else if (categoryTitle.includes('research')) researchHrs += hrs;
          else adminHrs += hrs;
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
          }
        });

        const newWorkload = {
          teaching: { used: teachingHrs, total: 100, percentage: Math.round(teachingHrs/100*100) },
          research: { used: researchHrs, total: 100, percentage: Math.round(researchHrs/100*100) },
          administration: { used: adminHrs, total: 100, percentage: Math.round(adminHrs/100*100) }
        };
        setWorkload(newWorkload);

        const total = teachingHrs + researchHrs + adminHrs || 1; // avoid divide by zero
        setDonutParams([
          { name: 'Teaching', value: (teachingHrs / total) * 100, color: '#2a7f8f' },
          { name: 'Research', value: (researchHrs / total) * 100, color: '#5b9bd5' },
          { name: 'Administration', value: (adminHrs / total) * 100, color: '#1e3a5f' }
        ]);
        setLoading(false);
      }).catch(err => {
        console.error("Dashboard failed to load tasks:", err);
        setLoading(false);
      });
    }
  }, [user]);

  const { teaching, research, administration } = workload;

  // build the progress bar data — colour must match the donut segments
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
      <Layout userName={user?.full_name || user?.email} navSubtitle={user?.full_name || user?.email}>
        <LoadingSpinner text="Loading dashboard..." />
      </Layout>
    );
  }

  return (
    <Layout userName={user?.full_name || user?.email} navSubtitle={user?.full_name || user?.email}>
      <div className="dashboard" id="standard-dashboard">
        <div className="dashboard-header">
          <h2 className="dashboard-title">DASHBOARD 2026</h2>
          <button className="btn-print" id="btn-print-dashboard" onClick={() => window.print()}>
            Print
          </button>
        </div>

        {/* stat summary cards */}
        <div className="stat-cards-row" id="stat-cards">
          <StatCard title="Teaching"       hours={teaching.used}       total={teaching.total}       percentage={teaching.percentage} />
          <StatCard title="Research"       hours={research.used}       total={research.total}       percentage={research.percentage} />
          <StatCard title="Administration" hours={administration.used} total={administration.total} percentage={administration.percentage} />
        </div>

        {/* donut chart beside progress bars */}
        <div className="dashboard-charts" id="dashboard-charts">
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
        <div className="status-bar-container" id="status-bar">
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
