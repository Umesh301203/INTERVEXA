import { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, Menu, ShieldCheck, X } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { Button } from '../ui/Button';
import { BrandLogo } from './BrandLogo';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'How It Works', to: '/#how-it-works', isHash: true },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openRouteKey, setOpenRouteKey] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, logout } = useAuth();

  const currentRouteKey = `${location.pathname}${location.hash}`;
  const isHomePage = location.pathname === '/';
  const mobileOpen = openRouteKey === currentRouteKey;
  const workspacePath = isAdmin ? '/admin' : '/dashboard';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobileMenu = () => setOpenRouteKey(null);
  const toggleMobileMenu = () =>
    setOpenRouteKey((prev) =>
      prev === currentRouteKey ? null : currentRouteKey
    );

  const handleHowItWorksClick = (event) => {
    event.preventDefault();
    closeMobileMenu();
    if (location.pathname === '/') {
      const target = document.getElementById('how-it-works');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/#how-it-works');
  };

  const handleLogout = () => {
    closeMobileMenu();
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <>
      <header
        className={`navbar ${isHomePage ? 'navbar-home' : ''} ${
          scrolled ? 'is-scrolled' : ''
        }`.trim()}
      >
        <div className="container navbar-inner">
          <BrandLogo />

          <nav className="navbar-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) =>
              item.isHash ? (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={handleHowItWorksClick}
                  className={`nav-link ${
                    location.pathname === '/' &&
                    location.hash === '#how-it-works'
                      ? 'active'
                      : ''
                  }`.trim()}
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `nav-link ${isActive && !location.hash ? 'active' : ''}`.trim()
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="navbar-actions">
            {isAuthenticated ? (
              <>
                <Button
                  to={workspacePath}
                  variant="secondary"
                  size="sm"
                  leftIcon={
                    isAdmin ? (
                      <ShieldCheck size={16} />
                    ) : (
                      <LayoutDashboard size={16} />
                    )
                  }
                >
                  {isAdmin ? 'Admin Panel' : 'Dashboard'}
                </Button>
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  size="sm"
                  leftIcon={<LogOut size={16} />}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button to="/login" variant="ghost" size="sm">
                  Login
                </Button>
                <Button to="/register" variant="primary" size="sm">
                  Get Started
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            onClick={toggleMobileMenu}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) =>
            item.isHash ? (
              <a
                key={item.label}
                href={item.to}
                onClick={handleHowItWorksClick}
                className="nav-link"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`.trim()
                }
              >
                {item.label}
              </NavLink>
            )
          )}

          <div className="mobile-drawer-actions">
            {isAuthenticated ? (
              <>
                <Button
                  to={workspacePath}
                  variant="primary"
                  fullWidth
                  onClick={closeMobileMenu}
                >
                  {isAdmin ? 'Admin Panel' : 'Dashboard'}
                </Button>
                <Button onClick={handleLogout} variant="secondary" fullWidth>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  to="/login"
                  variant="secondary"
                  fullWidth
                  onClick={closeMobileMenu}
                >
                  Login
                </Button>
                <Button
                  to="/register"
                  variant="primary"
                  fullWidth
                  onClick={closeMobileMenu}
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
