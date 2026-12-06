import './Badge.css';

export function Badge({ children, icon = null, showDot = false, className = '' }) {
  return (
    <span className={`badge ${className}`.trim()}>
      {showDot && <span className="badge-dot" aria-hidden="true" />}
      {icon}
      <span>{children}</span>
    </span>
  );
}
