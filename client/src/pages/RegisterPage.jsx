import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lock,
  Mail,
  Sparkles,
  User,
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

const REGISTER_HIGHLIGHTS = [
  'Practice Subject, Technical, HR, MCQ, and Text interviews',
  'Tailor preparation with your education, stream, and skills',
  'Review structured feedback after every practice round',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  education: '',
  stream: '',
  course: '',
  skills: '',
};

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [showProfileFields, setShowProfileFields] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters long.';
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters long.';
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
      const skillsArray = form.skills
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        education: form.education.trim(),
        stream: form.stream.trim(),
        course: form.course.trim(),
        skills: skillsArray,
      });

      navigate('/dashboard', { replace: true });
    } catch (error) {
      setApiError(
        getApiErrorMessage(
          error,
          'Unable to create your account. Please try again.'
        )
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
          <Badge icon={<Sparkles size={14} />}>Get Started</Badge>
          <h1>
            Create Your{' '}
            <span className="gradient-text">INTERVEXA</span> Profile
          </h1>
          <p>
            Set up your student account to organize your mock interview rounds
            around your academic background and target technical skills.
          </p>
          <ul className="auth-checklist">
            {REGISTER_HIGHLIGHTS.map((item) => (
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
              <h2>Create Student Account</h2>
              <p>Start building structured interview readiness.</p>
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
                label="Full Name"
                name="name"
                autoComplete="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange('name')}
                error={errors.name}
                icon={<User size={17} />}
                required
              />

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

              <div className="auth-row-2">
                <Input
                  label="Password"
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
                  label="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                  value={form.confirmPassword}
                  onChange={handleChange('confirmPassword')}
                  error={errors.confirmPassword}
                  icon={<Lock size={17} />}
                  required
                />
              </div>

              <button
                type="button"
                className="auth-optional-toggle"
                onClick={() => setShowProfileFields((prev) => !prev)}
                aria-expanded={showProfileFields}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <BookOpen size={16} aria-hidden="true" />
                  Academic &amp; Skill Profile (Optional)
                </span>
                {showProfileFields ? (
                  <ChevronUp size={17} aria-hidden="true" />
                ) : (
                  <ChevronDown size={17} aria-hidden="true" />
                )}
              </button>

              {showProfileFields && (
                <div className="auth-optional-fields">
                  <div className="auth-row-2">
                    <Input
                      label="Education"
                      name="education"
                      placeholder="e.g., B.Tech / BCA / MCA"
                      value={form.education}
                      onChange={handleChange('education')}
                    />
                    <Input
                      label="Stream"
                      name="stream"
                      placeholder="e.g., Computer Science"
                      value={form.stream}
                      onChange={handleChange('stream')}
                    />
                  </div>
                  <Input
                    label="Course / Specialization"
                    name="course"
                    placeholder="e.g., Software Engineering"
                    value={form.course}
                    onChange={handleChange('course')}
                  />
                  <Input
                    label="Skills"
                    name="skills"
                    placeholder="e.g., JavaScript, React, Node.js, SQL"
                    helperText="Comma-separated skills for interview preparation."
                    value={form.skills}
                    onChange={handleChange('skills')}
                  />
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={isSubmitting}
                rightIcon={<ArrowRight size={17} />}
              >
                Create Account
              </Button>
            </form>

            <div className="auth-card-footer">
              Already have an account? <Link to="/login">Login here</Link>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
