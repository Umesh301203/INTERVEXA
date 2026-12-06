import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

function FullscreenSessionLoader() {
  return (
    <div
      style={{
        minHeight: 'calc(100svh - var(--nav-height))',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '14px',
        color: 'var(--text-secondary)',
      }}
      role="status"
      aria-live="polite"
    >
      <span
        className="btn-spinner"
        style={{ width: 28, height: 28, borderWidth: 3 }}
        aria-hidden="true"
      />
      <span style={{ fontSize: '0.95rem' }}>Verifying session...</span>
    </div>
  );
}

const getDefaultRouteForRole = (role) =>
  role === 'admin' ? '/admin' : '/dashboard';

export function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <FullscreenSessionLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to={getDefaultRouteForRole(user?.role)} replace />;
  }

  return children;
}

export function GuestRoute({ children }) {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <FullscreenSessionLoader />;
  }

  if (isAuthenticated) {
    return <Navigate to={getDefaultRouteForRole(user?.role)} replace />;
  }

  return children;
}
