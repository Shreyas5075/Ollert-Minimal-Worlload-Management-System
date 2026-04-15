import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import WorkloadDonut from '../components/WorkloadDonut';
import { standardUserWorkload, donutData } from '../data/mockData';
import './Dashboard.css';

/*
  Dashboard for a regular staff member (e.g. Zulikram).
  Three stat cards across the top, then a donut chart on the left
  and progress bars on the right, and finally a status bar at the
  bottom that shows overall workload health (green/amber/red).
*/
export default function StandardDashboard() {
  const { teaching, research, administration } = standardUserWorkload;

  // build the progress bar data — colour must match the donut segments
  const progressData = [
    { label: 'Teaching',       value: teaching.used,       max: teaching.total,       color: '#2a7f8f' },
    { label: 'Research',       value: research.used,       max: research.total,       color: '#5b9bd5' },
    { label: 'Administration', value: administration.used, max: administration.total, color: '#1e3a5f' },
  ];

  return (
    <Layout userName="Zulikram Zainuddin" navSubtitle="Zulikram Zainuddin">
      <div className="dashboard" id="standard-dashboard">
        <div className="dashboard-header">
          <h2 className="dashboard-title">DASHBOARD</h2>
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
            <WorkloadDonut data={donutData.standard} />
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

        {/* overall status indicator — 65% is comfortably green */}
        <div className="status-bar-container" id="status-bar">
          <div className="status-bar">
            <div className="status-bar-fill" style={{ width: '65%' }} />
          </div>
          <span className="status-label">Green</span>
        </div>
      </div>
    </Layout>
  );
}
