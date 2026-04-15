import './StatCard.css';

/*
  Small summary card used on both dashboards.
  Shows a workload category (Teaching / Research / Admin) with
  hours used vs total and a percentage underneath.
  Admin variant also shows the `people` count.
*/
export default function StatCard({ title, hours, total, percentage, people }) {
  return (
    <div className="stat-card" id={`stat-${title.toLowerCase()}`}>
      <h4 className="stat-title">{title}</h4>

      {/* only show people count on admin dashboard */}
      {people !== undefined && (
        <p className="stat-people">{people} people</p>
      )}

      <p className="stat-hours">
        <span className="stat-hours-value">{hours}Hr</span>
        <span className="stat-hours-divider">/</span>
        <span className="stat-hours-total">{total}Hr</span>
      </p>

      <p className="stat-percentage">{percentage}%</p>
    </div>
  );
}
