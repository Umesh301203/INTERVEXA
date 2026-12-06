import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Mail,
} from 'lucide-react';
import { AmbientBackground } from '../components/ui/AmbientBackground';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Reveal } from '../components/ui/Reveal';
import { authApi, getApiErrorMessage } from '../services/api';
import './AuthPages.css';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setApiError('');
    setSuccessMessage('');

    const trimmed = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const { data } = await authApi.forgotPassword(trimmed);
      setSuccessMessage(
        data?.message ||
          'If an account with that email exists, a password reset link has been sent.'
      );
    } catch (error) {
      setApiError(
        getApiErrorMessage(
          error,
          'Unable to process password reset request right now.'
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
          <Badge icon={<KeyRound size={14} />}>Account Recovery</Badge>
          <h1>
            Reset Your{' '}
            <span className="gradient-text">INTERVEXA</span> Password
          </h1>
          <p>
            Enter the email address linked to your account. When SMTP email
            delivery is configured, we will send a secure single-use reset link
            valid for 15 minutes.
          </p>
          <Button
            to="/login"
            variant="secondary"
            leftIcon={<ArrowLeft size={17} />}
          >
            Back to Login
          </Button>
        </Reveal>

        <Reveal delay={90}>
          <Card padding="lg" highlight className="auth-card">
            <div className="auth-card-header">
              <h2>Forgot Password</h2>
              <p>Request a password reset link via email.</p>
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
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                  if (apiError) setApiError('');
                }}
                error={emailError}
                icon={<Mail size={17} />}
                required
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={isSubmitting}
                rightIcon={<ArrowRight size={17} />}
              >
                Send Reset Link
              </Button>
            </form>

            <div className="auth-card-footer">
              Remembered your password? <Link to="/login">Sign in</Link>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
