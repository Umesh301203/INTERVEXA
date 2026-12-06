import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { AmbientBackground } from '../components/ui/AmbientBackground';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';
import { FEATURES, HOW_IT_WORKS_STEPS } from '../data/platformData';
import './PublicPages.css';

export function FeaturesPage() {
  return (
    <>
      <section className="page-hero">
        <AmbientBackground />
        <div className="container page-hero-inner">
          <Reveal>
            <Badge icon={<Layers size={14} />}>Platform Features</Badge>
          </Reveal>
          <Reveal delay={60}>
            <h1>
              Six Preparation Modes for{' '}
              <span className="gradient-text">Complete Interview Readiness</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p>
              From core academic subjects and MCQ screening tests to technical,
              HR, text-based, and resume-driven rounds, INTERVEXA helps you
              practice every dimension of the hiring process.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.id} delay={index * 60}>
                  <Card hoverable className="feature-detail-card">
                    <div className="feature-detail-header">
                      <div className="feature-icon-box" aria-hidden="true">
                        <Icon size={23} />
                      </div>
                      <h2>{feature.title}</h2>
                    </div>

                    <p className="feature-detail-desc">{feature.longDesc}</p>

                    <ul className="feature-highlights">
                      {feature.highlights.map((point) => (
                        <li key={point}>
                          <CheckCircle2 size={16} aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{
          background: 'var(--gradient-surface)',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <Reveal className="section-header">
            <Badge>Practice Cycle</Badge>
            <h2>How Every Session Helps You Improve</h2>
            <p>
              Each preparation track follows a consistent four-step loop so you
              always know what to practice next.
            </p>
          </Reveal>

          <div className="grid-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={idx * 60}>
                  <Card hoverable className="step-card">
                    <div className="step-top">
                      <span className="step-number">STEP {item.step}</span>
                      <Icon size={20} className="step-icon" aria-hidden="true" />
                    </div>
                    <h3 className="step-title">{item.title}</h3>
                    <p className="step-desc">{item.description}</p>
                  </Card>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="section-cta-center">
            <Button
              to="/register"
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={18} />}
            >
              Get Started
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
