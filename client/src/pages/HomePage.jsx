import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import heroOfficeInterviewImg from '../assets/hero-office-interview.jpg';
import heroFaceToFaceImg from '../assets/hero-face-to-face.jpg';
import heroInterviewImg from '../assets/hero-interview.jpg';
import heroHrCorporateImg from '../assets/hero-hr-corporate.jpg';
import heroGroupDiscussionImg from '../assets/hero-group-discussion.jpg';
import heroCandidateAnsweringImg from '../assets/hero-candidate-answering.jpg';
import heroInterviewerPanelImg from '../assets/hero-interviewer-panel.jpg';
import heroVideoCallInterviewImg from '../assets/hero-video-call-interview.jpg';
import { AmbientBackground } from '../components/ui/AmbientBackground';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Reveal } from '../components/ui/Reveal';
import {
  FEATURES,
  HOW_IT_WORKS_STEPS,
  WHY_CHOOSE_ITEMS,
} from '../data/platformData';
import { initWebGLFluid } from '../utils/webglFluid';
import './HomePage.css';

const PREP_MODES = [
  'Subject Prep',
  'Technical Rounds',
  'HR Behavioral',
  'MCQ Drills',
  'Text Interviews',
  'Resume Review',
];

const PLATFORM_FACTS = [
  { value: 45, label: 'Academic Streams' },
  { value: 101, label: 'Core Subjects' },
  { value: 808, label: 'Starter Questions' },
  { value: 6, label: 'Preparation Modes' },
];

const HERO_SLIDES = [
  {
    src: heroOfficeInterviewImg,
    alt: 'Young professional speaking confidently during a job interview in a modern office',
    label: 'Office Interview',
  },
  {
    src: heroFaceToFaceImg,
    alt: 'Interviewer conducting a structured face-to-face interview across a modern desk',
    label: 'Face-to-Face Interview',
  },
  {
    src: heroInterviewImg,
    alt: 'Candidate attending a structured online mock interview on a laptop',
    label: 'Online Laptop Interview',
  },
  {
    src: heroHrCorporateImg,
    alt: 'Professional participating in an HR and corporate interview inside a glass meeting room',
    label: 'HR & Corporate Interview',
  },
  {
    src: heroGroupDiscussionImg,
    alt: 'Small group discussion and collaborative interview preparation session',
    label: 'Group Discussion & Prep',
  },
  {
    src: heroCandidateAnsweringImg,
    alt: 'Candidate confidently answering technical and behavioral interview questions',
    label: 'Candidate Answering Questions',
  },
  {
    src: heroInterviewerPanelImg,
    alt: 'Interviewer panel evaluating a candidate in a modern corporate boardroom',
    label: 'Interviewer Panel',
  },
  {
    src: heroVideoCallInterviewImg,
    alt: 'Candidate participating in a live online video interview on a laptop',
    label: 'Live Video Interview',
  },
];

function WebGLFluidBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let destroyFluid = null;

    const startIfAllowed = () => {
      if (motionQuery.matches) return;
      destroyFluid = initWebGLFluid(canvas);
    };

    startIfAllowed();

    const handleMotionChange = (event) => {
      if (event.matches) {
        if (destroyFluid) {
          destroyFluid();
          destroyFluid = null;
        }
      } else if (!destroyFluid) {
        startIfAllowed();
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      if (destroyFluid) {
        destroyFluid();
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="home-fluid-canvas"
      aria-hidden="true"
    />
  );
}

function HeroImageCarousel() {
  const [slideState, setSlideState] = useState({ active: 0, prev: null });
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setSlideState((current) => ({
        active: (current.active + 1) % HERO_SLIDES.length,
        prev: current.active,
      }));
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleSelectSlide = (idx) => {
    setSlideState((current) =>
      current.active === idx ? current : { active: idx, prev: current.active }
    );
  };

  return (
    <div
      className={`hero-image-wrap ${isPaused ? 'is-paused' : ''}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label="Interview preparation scenes"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === slideState.active;
        const isPrev = idx === slideState.prev && !isActive;
        return (
          <div
            key={slide.label}
            aria-hidden={!isActive}
            className={`hero-carousel-slide ${isActive ? 'is-active' : ''} ${
              isPrev ? 'is-prev' : ''
            }`.trim()}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="hero-image hero-carousel-img"
            />
          </div>
        );
      })}
      <div className="hero-image-overlay" aria-hidden="true" />
      <div className="hero-carousel-dots" role="tablist" aria-label="Choose interview scene">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === slideState.active;
          return (
            <button
              key={slide.label}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show ${slide.label} (${idx + 1} of ${HERO_SLIDES.length})`}
              className={`hero-carousel-dot ${isActive ? 'is-active' : ''}`}
              onClick={() => handleSelectSlide(idx)}
            />
          );
        })}
      </div>
    </div>
  );
}

function CountUpNumber({ target, duration = 1100 }) {
  const [display, setDisplay] = useState(target);
  const ref = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || animatedRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || animatedRef.current) return;
          animatedRef.current = true;
          observer.disconnect();

          const startTime = performance.now();
          const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * target));
            if (progress < 1) {
              rafId = requestAnimationFrame(step);
            }
          };
          rafId = requestAnimationFrame(step);
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  return <span ref={ref}>{display}</span>;
}

function FeatureTiltCard({ children }) {
  const cardWrapRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = cardWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 7;

    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = cardWrapRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={cardWrapRef}
      className="feature-tilt-wrap"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <Card hoverable className="step-card feature-interactive-card">
        {children}
      </Card>
    </div>
  );
}

export function HomePage() {
  return (
    <div className="home-fluid-scope">
      <WebGLFluidBackground />
      <div className="home-fluid-content">
        {/* Hero Section */}
      <section className="hero-section">
        <AmbientBackground showParticles interactive animatedGradient />

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-stagger hero-stagger-1">
              <Badge showDot icon={<Sparkles size={14} />}>
                Smart Mock Interview &amp; Preparation Platform
              </Badge>
            </div>

            <h1 className="hero-title hero-stagger hero-stagger-2">
              Prepare for Your Next Interview with{' '}
              <span className="gradient-text hero-gradient-highlight">
                Confidence
              </span>
            </h1>

            <p className="hero-description hero-stagger hero-stagger-3">
              Build real interview readiness through structured subject
              preparation, realistic technical and HR mock rounds, timed MCQ
              practice, text-based sessions, and resume-focused discussions—all
              in one unified workspace.
            </p>

            <div className="hero-actions hero-stagger hero-stagger-4">
              <Button
                to="/register"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight size={18} />}
              >
                Start Practicing
              </Button>
              <Button
                to="/features"
                variant="secondary"
                size="lg"
                leftIcon={<Compass size={18} />}
              >
                Explore Features
              </Button>
            </div>

            <div
              className="hero-tracks hero-stagger hero-stagger-5"
              aria-label="Available preparation tracks"
            >
              {PREP_MODES.map((mode) => (
                <span key={mode} className="hero-track-pill">
                  {mode}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual hero-visual-enter">
            <div className="hero-visual-glow" aria-hidden="true" />
            <div className="hero-frame">
              <HeroImageCarousel />

              <div className="hero-caption-bar">
                <div className="hero-caption-left">
                  <span className="hero-caption-dot" aria-hidden="true" />
                  <span>Focused Interview Practice Workspace</span>
                </div>
                <span className="hero-caption-tag">
                  <CountUpNumber target={6} duration={700} /> Preparation Modes
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" id="features">
        <div className="container">
          <Reveal className="section-header">
            <Badge>Core Capabilities</Badge>
            <h2>Everything You Need to Prepare Structuredly</h2>
            <p>
              Practice across every stage of modern campus placements and
              technical hiring—from foundational subjects to personalized
              resume interviews.
            </p>
          </Reveal>

          <div className="grid-3">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Reveal
                  key={feature.id}
                  delay={index * 85}
                  className="home-card-reveal"
                >
                  <FeatureTiltCard>
                    <div className="feature-icon-box" aria-hidden="true">
                      <Icon size={23} />
                    </div>
                    <h3 className="feature-card-title">{feature.title}</h3>
                    <p className="feature-card-desc">{feature.shortDesc}</p>
                  </FeatureTiltCard>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="section-cta-center">
            <Button
              to="/features"
              variant="secondary"
              rightIcon={<ArrowRight size={17} />}
            >
              View Detailed Feature Breakdown
            </Button>
          </Reveal>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section how-section" id="how-it-works">
        <div className="container">
          <Reveal className="section-header">
            <Badge>Workflow</Badge>
            <h2>How It Works</h2>
            <p>
              A simple, repeatable four-step workflow that helps you turn
              preparation time into measurable interview confidence.
            </p>
          </Reveal>

          <div className="how-steps-wrap">
            <div className="how-connector-line" aria-hidden="true" />
            <div className="grid-4">
              {HOW_IT_WORKS_STEPS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal
                    key={item.step}
                    delay={index * 110}
                    className="home-card-reveal"
                  >
                    <Card hoverable className="step-card how-step-card">
                      <div className="step-top">
                        <span className="step-number">STEP {item.step}</span>
                        <span className="step-icon-wrap" aria-hidden="true">
                          <Icon size={20} className="step-icon" />
                        </span>
                      </div>
                      <h3 className="step-title">{item.title}</h3>
                      <p className="step-desc">{item.description}</p>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose INTERVEXA Section */}
      <section className="section" id="why-intervexa">
        <div className="container why-layout">
          <Reveal className="why-intro">
            <Badge icon={<ShieldCheck size={14} />}>Why Choose INTERVEXA</Badge>
            <h2>
              Built for Serious,{' '}
              <span className="gradient-text">Distraction-Free</span> Interview
              Preparation
            </h2>
            <p>
              INTERVEXA brings clarity to interview prep by combining academic
              subject mastery, practical mock formats, and structured review in
              a purposeful learning environment.
            </p>

            <div className="why-stats-grid" aria-label="Platform catalog coverage">
              {PLATFORM_FACTS.map((fact, index) => (
                <Reveal
                  key={fact.label}
                  delay={index * 75}
                  className="home-card-reveal"
                >
                  <div className="why-stat-card">
                    <strong className="why-stat-value">
                      <CountUpNumber target={fact.value} />
                    </strong>
                    <span className="why-stat-label">{fact.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Button
              to="/about"
              variant="secondary"
              rightIcon={<ArrowRight size={17} />}
            >
              Learn About Our Platform
            </Button>
          </Reveal>

          <div className="why-list">
            {WHY_CHOOSE_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 95}
                  className="home-card-reveal"
                >
                  <Card hoverable className="why-card">
                    <div className="why-item">
                      <div className="why-item-icon" aria-hidden="true">
                        <Icon size={21} />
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

      {/* Call to Action Banner */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <Reveal className="home-card-reveal">
            <div className="cta-banner">
              <h2>Ready to Structure Your Interview Preparation?</h2>
              <p>
                Create your INTERVEXA profile and explore how organized,
                multi-format practice helps you walk into every interview ready.
              </p>
              <div className="cta-banner-actions">
                <Button
                  to="/register"
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight size={18} />}
                >
                  Get Started
                </Button>
                <Button to="/contact" variant="secondary" size="lg">
                  Contact Us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      </div>
    </div>
  );
}
