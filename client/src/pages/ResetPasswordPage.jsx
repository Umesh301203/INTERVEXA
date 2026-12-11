import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lock,
} from 'lucide-react';
import { AmbientBackground } from '../components/ui/AmbientBackground';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Reveal } from '../components/ui/Reveal';
import { authApi, getApiErrorMessage } from '../services/api';
import './AuthPages.css';

export function ResetPasswordPage() {
  const { token } = useParams();

  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (
      !form.password ||
      !form.password.trim() ||
      form.password.length < 6 ||
      form.password.length > 128
    ) {
      nextErrors.password =
        'New password must be between 6 and 128 characters long (not blank spaces).';
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (apiError) setApiError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setApiError('');

    if (!token) {
      setApiError('Password reset token is missing.');
      return;
    }

    if (!validate()) return;
    setSuccessMessage('');

    setIsSubmitting(true);
    try {
      const { data } = await authApi.resetPassword(token, {
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      setSuccessMessage(
        data?.message ||
          'Your password has been reset successfully. You can now log in.'
      );
      setForm({ password: '', confirmPassword: '' });
    } catch (error) {
      setApiError(
        getApiErrorMessage(
          error,
          'Password reset link is invalid or has expired.'
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-section">
      <AmbientBackground />

      <div className="container auth-layout">
        <Reveal className="auth-intro">
          <Badge icon={<KeyRound size={14} />}>Choose New Password</Badge>
          <h1>
            Secure Your{' '}
            <span className="gradient-text">INTERVEXA</span> Account
          </h1>
          <p>
            Set a strong new password of at least 6 characters. Reset links are
            single-use and expire automatically after 15 minutes.
          </p>
        </Reveal>

        <Reveal delay={90}>
          <Card padding="lg" highlight className="auth-card">
            <div className="auth-card-header">
              <h2>Reset Password</h2>
              <p>Enter and confirm your new password below.</p>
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

              {successMessage && (
                <div
                  className="form-status-banner form-status-success"
                  role="status"
                >
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{successMessage}</span>
                </div>
              )}

              <Input
                label="New Password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={handleChange('password')}
                error={errors.password}
                icon={<Lock size={17} />}
                required
              />

              <Input
                label="Confirm New Password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Re-enter new password"
                value={form.confirmPassword}
                onChange={handleChange('confirmPassword')}
                error={errors.confirmPassword}
                icon={<Lock size={17} />}
                required
              />

              {successMessage ? (
                <Button
                  to="/login"
                  variant="primary"
                  size="lg"
                  fullWidth
                  rightIcon={<ArrowRight size={17} />}
                >
                  Proceed to Login
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  isLoading={isSubmitting}
                  rightIcon={<ArrowRight size={17} />}
                >
                  Update Password
                </Button>
              )}
            </form>

            <div className="auth-card-footer">
              Need a new reset link?{' '}
              <Link to="/forgot-password">Request another</Link>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
