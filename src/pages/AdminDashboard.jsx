import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import WorkloadDonut from '../components/WorkloadDonut';
import { adminWorkload, donutData } from '../data/mockData';
import './Dashboard.css';

/*
  Admin dashboard — same layout as the standard one but the stat
  cards include a "people" count. Updated to show "DASHBOARD 2026"
  and use a dynamic combined status bar across all 3 categories.
*/
export default function AdminDashboard() {
  const { teaching, research, administration } = adminWorkload;

  const progressData = [
    { label: 'Teaching',       value: teaching.used,       max: teaching.total,       color: '#2a7f8f' },
    { label: 'Research',       value: research.used,       max: research.total,       color: '#5b9bd5' },
    { label: 'Administration', value: administration.used, max: administration.total, color: '#1e3a5f' },
  ];

  // combined status bar — sum of all three categories
  const totalUsed = teaching.used + research.used + administration.used;
  const totalMax  = teaching.total + research.total + administration.total;
  const overallPct = Math.round((totalUsed / totalMax) * 100);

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

  return (
    <Layout userName="Dr. Sarah Thompson" isAdmin navSubtitle="Dr. Sarah Thompson">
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
            <WorkloadDonut data={donutData.admin} />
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
