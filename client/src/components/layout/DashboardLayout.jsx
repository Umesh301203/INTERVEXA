import { useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Crown,
  FileQuestion,
  FileText,
  FolderTree,
  History,
  Home,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  PlayCircle,
  ShieldCheck,
  UserCircle,
  X,
} from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import '../admin/AdminWorkspace.css';
import { FluidBackground } from '../ui/FluidBackground';
import { UserAvatar } from '../ui/UserAvatar';
import { BrandLogo } from './BrandLogo';
import './DashboardLayout.css';

export function DashboardLayout({
  title,
  subtitle,
  headerAction = null,
  forcedSidebarOpen,
  children,
}) {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [openKey, setOpenKey] = useState(null);

  const routeKey = location.pathname;
  const sidebarOpen =
    typeof forcedSidebarOpen === 'boolean'
      ? forcedSidebarOpen
      : openKey === routeKey;
  const showDashboardFluid =
    location.pathname === '/dashboard' || location.pathname === '/admin';

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenKey(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sidebarOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="dash-shell">
      {showDashboardFluid && <FluidBackground className="dash-fluid-canvas" />}
      {sidebarOpen && (
        <div
          className="dash-sidebar-backdrop"
          aria-hidden="true"
          onClick={() => setOpenKey(null)}
        />
      )}

      <aside
        className={`dash-sidebar ${sidebarOpen ? 'is-open' : ''}`.trim()}
        aria-label="Workspace Navigation"
      >
        <div className="dash-sidebar-top">
          <BrandLogo />
          <button
            type="button"
            className="dash-sidebar-close"
            aria-label="Close navigation sidebar"
            onClick={() => setOpenKey(null)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="dash-nav" onClick={() => setOpenKey(null)}>
          {isAdmin && (
            <>
              <div className="dash-nav-group-label">Admin Panel</div>

              <NavLink
                to="/admin"
                end
                className={({ isActive }) =>
                  `dash-nav-link ${isActive ? 'active' : ''}`.trim()
                }
              >
                <ShieldCheck size={18} aria-hidden="true" />
                <span>Overview</span>
              </NavLink>

              <NavLink
                to="/admin/streams"
                className={({ isActive }) =>
                  `dash-nav-link ${isActive ? 'active' : ''}`.trim()
                }
              >
                <Layers size={18} aria-hidden="true" />
                <span>Streams</span>
              </NavLink>

              <NavLink
                to="/admin/subjects"
                className={({ isActive }) =>
                  `dash-nav-link ${isActive ? 'active' : ''}`.trim()
                }
              >
                <BookOpen size={18} aria-hidden="true" />
                <span>Subjects</span>
              </NavLink>

              <NavLink
                to="/admin/topics"
                className={({ isActive }) =>
                  `dash-nav-link ${isActive ? 'active' : ''}`.trim()
                }
              >
                <FolderTree size={18} aria-hidden="true" />
                <span>Topics</span>
              </NavLink>

              <NavLink
                to="/admin/questions"
                className={({ isActive }) =>
                  `dash-nav-link ${isActive ? 'active' : ''}`.trim()
                }
              >
                <FileQuestion size={18} aria-hidden="true" />
                <span>Question Bank</span>
              </NavLink>
            </>
          )}

          <div
            className="dash-nav-group-label"
            style={{ paddingTop: isAdmin ? '14px' : '6px' }}
          >
            Student Workspace
          </div>

          <NavLink
            to="/dashboard"
            end
            data-tour="nav-overview"
            className={({ isActive }) =>
              `dash-nav-link ${isActive ? 'active' : ''}`.trim()
            }
          >
            <LayoutDashboard size={18} aria-hidden="true" />
            <span>Overview</span>
          </NavLink>

          <NavLink
            to="/interview/setup"
            data-tour="nav-interview"
            className={({ isActive }) =>
              `dash-nav-link ${isActive ? 'active' : ''}`.trim()
            }
          >
            <PlayCircle size={18} aria-hidden="true" />
            <span>Practice Interview</span>
          </NavLink>

          <NavLink
            to="/history"
            data-tour="nav-history"
            className={({ isActive }) =>
              `dash-nav-link ${isActive ? 'active' : ''}`.trim()
            }
          >
            <History size={18} aria-hidden="true" />
            <span>Interview History</span>
          </NavLink>

          <NavLink
            to="/analytics"
            data-tour="nav-analytics"
            className={({ isActive }) =>
              `dash-nav-link ${isActive ? 'active' : ''}`.trim()
            }
          >
            <BarChart3 size={18} aria-hidden="true" />
            <span>Performance Analytics</span>
          </NavLink>

          <NavLink
            to="/resume"
            data-tour="nav-resume"
            className={({ isActive }) =>
              `dash-nav-link ${isActive ? 'active' : ''}`.trim()
            }
          >
            <FileText size={18} aria-hidden="true" />
            <span>Resume</span>
          </NavLink>

          <NavLink
            to="/profile"
            data-tour="nav-profile"
            className={({ isActive }) =>
              `dash-nav-link ${isActive ? 'active' : ''}`.trim()
            }
          >
            <UserCircle size={18} aria-hidden="true" />
            <span>My Profile</span>
          </NavLink>

          <NavLink to="/" className="dash-nav-link" style={{ marginTop: 8 }}>
            <Home size={18} aria-hidden="true" />
            <span>Public Home</span>
          </NavLink>

          <NavLink
            to="/premium"
            className={({ isActive }) =>
              `dash-nav-link dash-ai-link ${isActive ? 'active' : ''}`.trim()
            }
            aria-label="INTERVEXA Premium"
          >
            <Crown
              size={18}
              strokeWidth={1.65}
              className="dash-ai-crown"
              aria-hidden="true"
            />
            <span className="dash-ai-text-group">
              <span className="dash-ai-title-wrap">
                <span className="dash-ai-title">INTERVEXA</span>
                <span className="dash-ai-stars" aria-hidden="true">
                  <svg
                    viewBox="0 0 16 16"
                    className="dash-ai-star dash-ai-star--top-left"
                  >
                    <path
                      d="M8 0.5L9.7 6.3L15.5 8L9.7 9.7L8 15.5L6.3 9.7L0.5 8L6.3 6.3Z"
                      fill="currentColor"
                    />
                  </svg>
                  <svg
                    viewBox="0 0 16 16"
                    className="dash-ai-star dash-ai-star--center"
                  >
                    <path
                      d="M8 0.5L9.7 6.3L15.5 8L9.7 9.7L8 15.5L6.3 9.7L0.5 8L6.3 6.3Z"
                      fill="currentColor"
                    />
                  </svg>
                  <svg
                    viewBox="0 0 16 16"
                    className="dash-ai-star dash-ai-star--bottom-right"
                  >
                    <path
                      d="M8 0.5L9.7 6.3L15.5 8L9.7 9.7L8 15.5L6.3 9.7L0.5 8L6.3 6.3Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </span>
              <span className="dash-ai-premium">PREMIUM</span>
            </span>
          </NavLink>
        </nav>

        <div className="dash-sidebar-footer">
          <div className="dash-user-meta">
            <UserAvatar
              name={user?.name}
              src={user?.profilePicture}
              size="sm"
            />
            <div className="dash-user-meta-text">
              <span className="dash-user-name">{user?.name}</span>
              <span className="dash-user-role">{user?.role}</span>
            </div>
          </div>

          <button
            type="button"
            className="dash-logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={16} aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="dash-main">
        <header className="dash-topbar">
          <div className="dash-topbar-title-wrap">
            <button
              type="button"
              className="dash-mobile-menu-btn"
              aria-label="Open workspace navigation"
              aria-expanded={sidebarOpen}
              onClick={() => setOpenKey(routeKey)}
            >
              <Menu size={20} />
            </button>
            <div style={{ minWidth: 0 }}>
              <h1>{title}</h1>
              {subtitle && <p className="dash-topbar-subtitle">{subtitle}</p>}
            </div>
          </div>
          {headerAction && (
            <div className="dash-topbar-actions">{headerAction}</div>
          )}
        </header>

        <main className="dash-content">{children}</main>
      </div>
    </div>
  );
}
