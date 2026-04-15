import './StatusBadge.css';

/*
  Pill-shaped badge that shows task status with an emoji icon.
  Used in the roles-history table and admin workload table.
  The switch cases match the three statuses we store in the DB:
  "Completed", "In progress", "Not started".
*/

export default function StatusBadge({ status }) {

  // map status text to a css class for colouring
  function getClass() {
    switch (status?.toLowerCase()) {
      case 'completed':   return 'badge-completed';
      case 'in progress': return 'badge-in-progress';
      case 'not started': return 'badge-not-started';
      default:            return 'badge-default';
    }
  }

  // quick emoji so the status is scannable at a glance
  function getIcon() {
    switch (status?.toLowerCase()) {
      case 'completed':   return '✅';
      case 'in progress': return '✏️';
      case 'not started': return '⏳';
      default:            return '';
    }
  }

  return (
    <span
      className={`status-badge ${getClass()}`}
      id={`badge-${status?.toLowerCase().replace(/\s/g, '-')}`}
    >
      <span className="badge-icon">{getIcon()}</span>
      <span className="badge-label">{status}</span>
    </span>
  );
}
