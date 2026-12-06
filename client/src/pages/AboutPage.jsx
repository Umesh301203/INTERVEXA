import { ArrowRight, Compass, Cpu, GraduationCap, Shield } from 'lucide-react';
import { AmbientBackground } from '../components/ui/AmbientBackground';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';
import { WHY_CHOOSE_ITEMS } from '../data/platformData';
import './PublicPages.css';

const ABOUT_PILLARS = [
  {
    title: 'Built for Students & Graduates',
    desc: 'Tailored around academic background, stream, coursework, and technical skill profiles.',
    icon: GraduationCap,
  },
  {
    title: 'Calm, Focused Practice Design',
    desc: 'Interview-taking workflows remain clean and distraction-free so you can concentrate on reasoning.',
    icon: Shield,
  },
  {
    title: 'Modern Full-Stack Foundation',
    desc: 'Engineered with React, Node.js, Express, and MongoDB for reliable, responsive performance.',
    icon: Cpu,
  },
];

export function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <AmbientBackground />
        <div className="container page-hero-inner">
          <Reveal>
            <Badge icon={<Compass size={14} />}>About INTERVEXA</Badge>
          </Reveal>
          <Reveal delay={60}>
            <h1>
              Turning Interview Anxiety Into{' '}
              <span className="gradient-text">Structured Preparation</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p>
              INTERVEXA is a smart mock interview and preparation platform built
              to bridge the gap between classroom knowledge and real technical
              and HR interviews.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container about-story-grid">
          <Reveal>
            <Card padding="lg" highlight className="about-panel">
              <Badge>Our Mission</Badge>
              <h2>Why We Built INTERVEXA</h2>
              <p>
                Many students know their core subjects well yet struggle during
                interviews because they rarely get a structured environment to
                practice answering technical, behavioral, and resume questions
                under realistic conditions.
              </p>
              <p>
                INTERVEXA unifies subject revision, MCQ screening drills,
                written text interviews, HR practice, and resume-based sessions
                into a single organized platform—so learners can identify weak
                spots early and steadily improve.
              </p>
              <div style={{ marginTop: '8px' }}>
                <Button
                  to="/features"
                  variant="primary"
                  rightIcon={<ArrowRight size={17} />}
                >
                  Explore Platform Features
                </Button>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={90}>
            <Card padding="lg" className="about-panel">
              <h2>Platform Principles</h2>
              <div className="about-pillars">
                {ABOUT_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="pillar-row">
                      <div className="pillar-icon" aria-hidden="true">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3>{pillar.title}</h3>
                        <p>{pillar.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </Reveal>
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
            <Badge>Design Philosophy</Badge>
            <h2>What Guides Every Feature</h2>
            <p>
              Focused usability, transparent progress, and multi-format
              coverage without unnecessary clutter.
            </p>
          </Reveal>

          <div className="grid-2">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 60}>
                  <Card hoverable>
                    <div className="why-item">
                      <div className="why-item-icon" aria-hidden="true">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
