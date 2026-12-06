import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { AmbientBackground } from '../components/ui/AmbientBackground';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { FluidBackground } from '../components/ui/FluidBackground';
import { Input } from '../components/ui/Input';
import { Reveal } from '../components/ui/Reveal';
import { useAuth } from '../context/useAuth';
import { getApiErrorMessage } from '../services/api';
import './AuthPages.css';

const LOGIN_HIGHLIGHTS = [
  'Resume subject, technical, and HR mock sessions',
  'Review past interview transcripts and MCQ scores',
  'Track skill readiness across preparation rounds',
];

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.password) {
      nextErrors.password = 'Please enter your password.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (apiError) {
      setApiError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setApiError('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const authenticatedUser = await login({
        email: form.email.trim(),
        password: form.password,
      });

      const fromPath = location.state?.from?.pathname;
      const defaultRoute =
        authenticatedUser?.role === 'admin' ? '/admin' : '/dashboard';

      const targetPath =
        fromPath &&
        !(authenticatedUser?.role !== 'admin' && fromPath.startsWith('/admin'))
          ? fromPath
          : defaultRoute;

      navigate(targetPath, { replace: true });
    } catch (error) {
      setApiError(
        getApiErrorMessage(error, 'Unable to sign in. Please try again.')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-section">
      <FluidBackground className="auth-fluid-canvas" />
      <AmbientBackground />

      <div className="container auth-layout">
        <Reveal className="auth-intro">
          <Badge icon={<ShieldCheck size={14} />}>Welcome Back</Badge>
          <h1>
            Sign In to Your{' '}
            <span className="gradient-text">INTERVEXA</span> Workspace
          </h1>
          <p>
            Access your structured interview preparation tracks, review previous
            practice sessions, and continue building confidence.
          </p>
          <ul className="auth-checklist">
            {LOGIN_HIGHLIGHTS.map((item) => (
              <li key={item}>
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={90}>
          <Card padding="lg" highlight className="auth-card">
            <div className="auth-card-header">
              <h2>Login</h2>
              <p>Enter your registered email and password to continue.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              {apiError && (
                <div
                  className="form-status-banner form-status-error"
                  role="alert"
                >
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{apiError}</span>
                </div>
              )}

              <Input
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange('email')}
                error={errors.email}
                icon={<Mail size={17} />}
                required
              />

              <Input
                label="Password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange('password')}
                error={errors.password}
                icon={<Lock size={17} />}
                required
              />

              <div className="auth-forgot-row">
                <Link to="/forgot-password" className="auth-forgot-link">
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={isSubmitting}
                rightIcon={<ArrowRight size={17} />}
              >
                Login
              </Button>
            </form>

            <div className="auth-card-footer">
              Don&apos;t have an account yet?{' '}
              <Link to="/register">Create one now</Link>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
