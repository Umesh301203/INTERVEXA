import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  Send,
  User,
} from 'lucide-react';
import { AmbientBackground } from '../components/ui/AmbientBackground';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Reveal } from '../components/ui/Reveal';
import './PublicPages.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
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
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(false);

    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setForm(INITIAL_FORM);
    }, 450);
  };

  return (
    <>
      <section className="page-hero">
        <AmbientBackground />
        <div className="container page-hero-inner">
          <Reveal>
            <Badge icon={<Mail size={14} />}>Contact Us</Badge>
          </Reveal>
          <Reveal delay={60}>
            <h1>
              Have Questions About{' '}
              <span className="gradient-text">INTERVEXA</span>?
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p>
              Reach out with platform questions, academic collaboration ideas,
              or feedback on upcoming interview preparation modules.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <Reveal>
            <div className="contact-info-list">
              <Card>
                <div className="contact-info-item">
                  <div className="pillar-icon" aria-hidden="true">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: '4px' }}>
                      Email Inquiries
                    </h3>
                    <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)' }}>
                      support@intervexa.app
                    </p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="contact-info-item">
                  <div className="pillar-icon" aria-hidden="true">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: '4px' }}>
                      Platform Feedback
                    </h3>
                    <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)' }}>
                      Share suggestions for technical topics, HR prompts, or
                      assessment workflows.
                    </p>
                  </div>
                </div>
              </Card>

              <Card>
                <div className="contact-info-item">
                  <div className="pillar-icon" aria-hidden="true">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: '4px' }}>
                      Response Window
                    </h3>
                    <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)' }}>
                      We aim to review inquiries within 1–2 business days.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <Card padding="lg">
              <h2 style={{ fontSize: '1.45rem', marginBottom: '6px' }}>
                Send a Message
              </h2>
              <p
                style={{
                  fontSize: '0.94rem',
                  color: 'var(--text-muted)',
                  marginBottom: '22px',
                }}
              >
                Fill in the form below and we will get back to you.
              </p>

              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                {submitted && (
                  <div
                    className="form-status-banner form-status-success"
                    role="status"
                  >
                    <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>
                      Your message passed validation and has been recorded
                      locally for this preview. Backend message delivery will be
                      connected in a later phase.
                    </span>
                  </div>
                )}

                <div className="contact-form-row">
                  <Input
                    label="Full Name"
                    name="name"
                    placeholder="Enter your name"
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
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange('email')}
                    error={errors.email}
                    icon={<Mail size={17} />}
                    required
                  />
                </div>

                <Input
                  label="Subject"
                  name="subject"
                  placeholder="How can we help?"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  error={errors.subject}
                  required
                />

                <Input
                  as="textarea"
                  label="Message"
                  name="message"
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange('message')}
                  error={errors.message}
                  required
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isSubmitting}
                  rightIcon={<Send size={17} />}
                >
                  Send Message
                </Button>
              </form>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  );
}
