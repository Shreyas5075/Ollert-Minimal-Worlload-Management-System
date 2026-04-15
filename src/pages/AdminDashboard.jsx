import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import WorkloadDonut from '../components/WorkloadDonut';
import { adminWorkload, donutData } from '../data/mockData';
import './Dashboard.css';

/*
  Admin dashboard — same layout as the standard one but the stat
  cards include a "people" count, and Sarah's overall workload
  bar is lower (45%) because not all staff have logged hours yet.
*/
export default function AdminDashboard() {
  const { teaching, research, administration } = adminWorkload;

  const progressData = [
    { label: 'Teaching',       value: teaching.used,       max: teaching.total,       color: '#2a7f8f' },
    { label: 'Research',       value: research.used,       max: research.total,       color: '#5b9bd5' },
    { label: 'Administration', value: administration.used, max: administration.total, color: '#1e3a5f' },
  ];

  return (
    <Layout userName="Dr. Sarah Thompson" isAdmin navSubtitle="Dr. Sarah Thompson">
      <div className="dashboard" id="admin-dashboard">
        <div className="dashboard-header">
          <h2 className="dashboard-title">DASHBOARD</h2>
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

        {/* 45% — lower than standard dash because data entry is still ongoing */}
        <div className="status-bar-container" id="admin-status-bar">
          <div className="status-bar">
            <div className="status-bar-fill" style={{ width: '45%' }} />
          </div>
          <span className="status-label">Green</span>
        </div>
      </div>
    </Layout>
  );
}
