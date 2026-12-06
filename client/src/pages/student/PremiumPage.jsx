import {
  ChartNoAxesCombined,
  Crown,
  FileSearch,
  MessageSquareText,
  Mic,
  Sparkles,
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { PremiumFeatureVisual } from './PremiumFeatureVisual';
import './PremiumPage.css';

const PLANNED_PREMIUM_FEATURES = [
  {
    id: 'ai-resume-analysis',
    title: 'AI Resume Analysis',
    description:
      'Get AI-powered insights into your resume, identify skill gaps and discover areas where you can improve.',
    Icon: FileSearch,
  },
  {
    id: 'smart-question-generation',
    title: 'Smart Question Generation',
    description:
      'Get personalized interview questions based on your skills, experience, resume and target role.',
    Icon: Sparkles,
  },
  {
    id: 'voice-mock-interviews',
    title: 'Voice Mock Interviews',
    description:
      'Experience realistic voice-based interviews and practice answering questions just like a real interview.',
    Icon: Mic,
  },
  {
    id: 'ai-answer-feedback',
    title: 'AI Answer Feedback',
    description:
      'Receive detailed feedback on your answers, understand your mistakes and learn how to improve.',
    Icon: MessageSquareText,
  },
  {
    id: 'smart-progress-insights',
    title: 'Smart Progress Insights',
    description:
      'Track your performance, identify improvement areas and monitor your interview preparation journey.',
    Icon: ChartNoAxesCombined,
  },
];

export function PremiumPage() {
  return (
    <DashboardLayout
      title="INTERVEXA PREMIUM"
      subtitle="Upcoming AI capabilities for interview preparation"
    >
      <div className="premium-page">
        <section className="premium-hero" aria-labelledby="premium-hero-title">
          <div
            className="premium-hero-orb premium-hero-orb--gold"
            aria-hidden="true"
          />
          <div
            className="premium-hero-orb premium-hero-orb--violet"
            aria-hidden="true"
          />

          <div className="premium-hero-grid">
            <div className="premium-hero-copy">
              <span className="premium-hero-badge">
                <Crown size={13} aria-hidden="true" />
                <span>INTERVEXA PREMIUM</span>
              </span>

              <h1 id="premium-hero-title" className="premium-hero-title">
                Your Next-Level Interview Experience Awaits.
              </h1>

              <p className="premium-hero-subtitle">
                Powerful AI tools. Smarter preparation. Better results.
              </p>
            </div>

            <div className="premium-hero-emblem" aria-hidden="true">
              <div className="premium-hero-emblem-ring" />
              <Crown
                size={46}
                strokeWidth={1.45}
                className="premium-hero-emblem-crown"
              />
              <span className="premium-hero-emblem-stars">
                <Sparkles size={15} strokeWidth={1.6} />
              </span>
            </div>
          </div>
        </section>

        <section aria-label="Upcoming INTERVEXA PREMIUM features">
          <div className="premium-features-grid">
            {PLANNED_PREMIUM_FEATURES.map((feature) => {
              const Icon = feature.Icon;
              return (
                <article key={feature.id} className="premium-feature-card">
                  <div className="premium-feature-card-top">
                    <span
                      className="premium-feature-icon-box"
                      aria-hidden="true"
                    >
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <span className="premium-coming-soon-badge">
                      COMING SOON
                    </span>
                  </div>

                  <PremiumFeatureVisual featureId={feature.id} />

                  <div className="premium-feature-card-body">
                    <h2 className="premium-feature-title">{feature.title}</h2>
                    <p className="premium-feature-description">
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="premium-closing-card"
          aria-labelledby="premium-closing-title"
        >
          <span className="premium-closing-crest" aria-hidden="true">
            <Crown size={16} strokeWidth={1.7} />
          </span>
          <h2 id="premium-closing-title" className="premium-closing-title">
            Something extraordinary is coming.
          </h2>
          <p className="premium-closing-subtitle">
            Stay tuned for INTERVEXA PREMIUM.
          </p>
        </section>
      </div>
    </DashboardLayout>
  );
}
