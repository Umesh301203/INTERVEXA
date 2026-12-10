import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  LayoutDashboard,
  PlayCircle,
  Sparkles,
  UserCircle,
  X,
} from 'lucide-react';
import './OnboardingTour.css';

const TOUR_STEPS = [
  {
    id: 'overview',
    title: 'Dashboard Overview',
    description:
      'Track your interview readiness at a glance with total attempts, completed sessions, average score, best score, score trends, and recent activity.',
    tip: 'Your dashboard updates automatically right after every MCQ or text interview.',
    targetSelector: '[data-tour="dashboard-overview"]',
    fallbackSelector: '[data-tour="nav-overview"]',
    requiresSidebar: false,
    Icon: LayoutDashboard,
  },
  {
    id: 'practice',
    title: 'Practice Questions',
    description:
      'Explore the Preparation Catalog across 45 streams, 114 subjects, and 293 topics covering both MCQ and written text questions.',
    tip: 'Use filters for stream, subject, topic, category, and difficulty before launching a session.',
    targetSelector: '[data-tour="practice-catalog"]',
    fallbackSelector: '[data-tour="dashboard-quick-actions"]',
    requiresSidebar: false,
    Icon: BookOpen,
  },
  {
    id: 'interviews',
    title: 'Mock Interviews',
    description:
      'Configure custom timed mock interviews with 5, 10, or 15 questions, live countdown timers, question palette navigation, and instant evaluation.',
    tip: 'Practice either Subject-Based interviews or Technical/HR mixed rounds.',
    targetSelector: '[data-tour="nav-interview"]',
    fallbackSelector: '[data-tour="quick-start-interview"]',
    requiresSidebar: true,
    Icon: PlayCircle,
  },
  {
    id: 'resume',
    title: 'Resume-Based Interviews',
    description:
      'Upload your PDF, DOC, or DOCX resume to detect key skills automatically and launch personalized interviews tailored to your background.',
    tip: 'You can manage multiple resumes and mark your preferred active resume anytime.',
    targetSelector: '[data-tour="nav-resume"]',
    fallbackSelector: '[data-tour="quick-resume-btn"]',
    requiresSidebar: true,
    Icon: FileText,
  },
  {
    id: 'analytics',
    title: 'Results & Analytics',
    description:
      'Inspect detailed question-wise explanations, revisit any past attempt in Interview History, and monitor strong and weak areas in Performance Analytics.',
    tip: 'Every completed session saves its full answer review so you can track progress over time.',
    targetSelector: '[data-tour="nav-analytics"]',
    fallbackSelector: '[data-tour="nav-history"]',
    requiresSidebar: true,
    Icon: BarChart3,
  },
  {
    id: 'profile',
    title: 'Profile & Settings',
    description:
      'Keep your education, stream, college, and technical skills up to date—and replay this guided tour whenever you need a refresher.',
    tip: 'Look for the "Replay Onboarding Tour" button inside My Profile anytime.',
    targetSelector: '[data-tour="nav-profile"]',
    fallbackSelector: '[data-tour="quick-profile-btn"]',
    requiresSidebar: true,
    Icon: UserCircle,
  },
];

const WELCOME_DURATION_MS = 2800;
const SPOTLIGHT_PADDING = 6;
const VIEWPORT_MARGIN = 12;

function findVisibleTarget(step) {
  const selectors = [step.targetSelector, step.fallbackSelector].filter(Boolean);
  for (const selector of selectors) {
    const el = document.querySelector(selector);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return el;
    }
  }
  return null;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function computePopoverCoords(targetRect, popWidth, popHeight) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const gap = 14;

  if (!targetRect) {
    return {
      top: Math.max(VIEWPORT_MARGIN, (vh - popHeight) / 2),
      left: Math.max(VIEWPORT_MARGIN, (vw - popWidth) / 2),
    };
  }

  const spaceRight = vw - targetRect.right - VIEWPORT_MARGIN;
  const spaceLeft = targetRect.left - VIEWPORT_MARGIN;
  const spaceBottom = vh - targetRect.bottom - VIEWPORT_MARGIN;
  const spaceTop = targetRect.top - VIEWPORT_MARGIN;

  let top;
  let left;

  if (vw <= 640) {
    left = (vw - popWidth) / 2;
    if (spaceBottom >= popHeight + gap) {
      top = targetRect.bottom + gap;
    } else if (spaceTop >= popHeight + gap) {
      top = targetRect.top - popHeight - gap;
    } else if (targetRect.top > vh / 2) {
      top = VIEWPORT_MARGIN;
    } else {
      top = Math.max(VIEWPORT_MARGIN, vh - popHeight - VIEWPORT_MARGIN);
    }
  } else if (spaceRight >= popWidth + gap) {
    left = targetRect.right + gap;
    top = targetRect.top + targetRect.height / 2 - popHeight / 2;
  } else if (spaceBottom >= popHeight + gap) {
    top = targetRect.bottom + gap;
    left = targetRect.left + targetRect.width / 2 - popWidth / 2;
  } else if (spaceTop >= popHeight + gap) {
    top = targetRect.top - popHeight - gap;
    left = targetRect.left + targetRect.width / 2 - popWidth / 2;
  } else if (spaceLeft >= popWidth + gap) {
    left = targetRect.left - popWidth - gap;
    top = targetRect.top + targetRect.height / 2 - popHeight / 2;
  } else if (spaceBottom >= spaceTop) {
    top = targetRect.bottom + gap;
    left = (vw - popWidth) / 2;
  } else {
    top = targetRect.top - popHeight - gap;
    left = (vw - popWidth) / 2;
  }

  return {
    top: clamp(top, VIEWPORT_MARGIN, Math.max(VIEWPORT_MARGIN, vh - popHeight - VIEWPORT_MARGIN)),
    left: clamp(left, VIEWPORT_MARGIN, Math.max(VIEWPORT_MARGIN, vw - popWidth - VIEWPORT_MARGIN)),
  };
}

export function OnboardingTour(props) {
  if (!props.isOpen) return null;
  return <OnboardingTourSession key={props.initialStage} {...props} />;
}

function OnboardingTourSession({
  initialStage = 'welcome',
  userName = 'Learner',
  onEnsureSidebar,
  onSkip,
  onComplete,
  onStartPractice,
}) {
  const [stage, setStage] = useState(initialStage);
  const [stepIndex, setStepIndex] = useState(0);
  const [spotlightRect, setSpotlightRect] = useState(null);
  const [popoverCoords, setPopoverCoords] = useState(null);
  const [savingAction, setSavingAction] = useState(false);

  const dialogRef = useRef(null);
  const lastMobileSidebarStateRef = useRef(null);

  // Automatically transition from welcome card into Step 1 of 6
  useEffect(() => {
    if (stage !== 'welcome') return undefined;
    const timer = window.setTimeout(() => {
      setStepIndex(0);
      setStage('tour');
    }, WELCOME_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const currentStep = TOUR_STEPS[stepIndex] || TOUR_STEPS[0];

  const measureAndPosition = useCallback(
    (shouldScrollIntoView = false) => {
      if (stage !== 'tour') {
        setSpotlightRect(null);
        setPopoverCoords(null);
        return;
      }

      const targetEl = findVisibleTarget(currentStep);
      if (!targetEl) {
        setSpotlightRect(null);
        const popEl = dialogRef.current;
        const popW = popEl?.offsetWidth || Math.min(370, window.innerWidth - 24);
        const popH = popEl?.offsetHeight || 240;
        setPopoverCoords(computePopoverCoords(null, popW, popH));
        return;
      }

      if (shouldScrollIntoView) {
        const prefersReduced = window.matchMedia?.(
          '(prefers-reduced-motion: reduce)'
        )?.matches;
        const isSmallViewport = window.innerWidth <= 768;
        targetEl.scrollIntoView({
          behavior: isSmallViewport || prefersReduced ? 'auto' : 'smooth',
          block: isSmallViewport ? 'center' : 'nearest',
          inline: 'nearest',
        });
      }

      const rawRect = targetEl.getBoundingClientRect();
      const paddedRect = {
        top: Math.max(4, rawRect.top - SPOTLIGHT_PADDING),
        left: Math.max(4, rawRect.left - SPOTLIGHT_PADDING),
        width: rawRect.width + SPOTLIGHT_PADDING * 2,
        height: rawRect.height + SPOTLIGHT_PADDING * 2,
        right: rawRect.right + SPOTLIGHT_PADDING,
        bottom: rawRect.bottom + SPOTLIGHT_PADDING,
      };
      setSpotlightRect(paddedRect);

      const popEl = dialogRef.current;
      const popW = popEl?.offsetWidth || Math.min(370, window.innerWidth - 24);
      const popH = popEl?.offsetHeight || 250;
      setPopoverCoords(computePopoverCoords(paddedRect, popW, popH));
    },
    [stage, currentStep]
  );

  // Coordinate responsive sidebar visibility and position spotlight when step changes
  useEffect(() => {
    if (stage !== 'tour') {
      if (lastMobileSidebarStateRef.current !== false) {
        lastMobileSidebarStateRef.current = false;
        onEnsureSidebar?.(false);
      }
      return undefined;
    }

    const isMobileViewport = window.innerWidth <= 960;
    const desiredMobileSidebar = isMobileViewport && Boolean(currentStep.requiresSidebar);
    const sidebarToggled = lastMobileSidebarStateRef.current !== desiredMobileSidebar;

    if (sidebarToggled) {
      lastMobileSidebarStateRef.current = desiredMobileSidebar;
      onEnsureSidebar?.(desiredMobileSidebar);
    }

    const settleDelay = sidebarToggled && isMobileViewport ? 250 : 35;
    const timer = window.setTimeout(() => {
      measureAndPosition(true);
    }, settleDelay);

    return () => window.clearTimeout(timer);
  }, [stage, stepIndex, currentStep, onEnsureSidebar, measureAndPosition]);

  // Keep spotlight & popover aligned on scroll/resize
  useLayoutEffect(() => {
    if (stage !== 'tour') return undefined;

    const rafId = window.requestAnimationFrame(() => {
      measureAndPosition(false);
    });

    const handleReposition = () => {
      measureAndPosition(false);
    };

    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    let observer;
    if (typeof ResizeObserver !== 'undefined' && dialogRef.current) {
      observer = new ResizeObserver(handleReposition);
      observer.observe(dialogRef.current);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
      observer?.disconnect();
    };
  }, [stage, stepIndex, measureAndPosition]);

  // Focus active tour card for keyboard accessibility
  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true });
  }, [stage, stepIndex]);

  const handleSkipAction = useCallback(async () => {
    if (savingAction) return;
    setSavingAction(true);
    onEnsureSidebar?.(false);
    try {
      await onSkip?.();
    } finally {
      setSavingAction(false);
    }
  }, [savingAction, onEnsureSidebar, onSkip]);

  const handleCompleteAction = useCallback(async (startPractice = false) => {
    if (savingAction) return;
    setSavingAction(true);
    onEnsureSidebar?.(false);
    try {
      if (startPractice && onStartPractice) {
        await onStartPractice();
      } else {
        await onComplete?.();
      }
    } finally {
      setSavingAction(false);
    }
  }, [savingAction, onEnsureSidebar, onComplete, onStartPractice]);

  const handleNext = useCallback(() => {
    if (stepIndex < TOUR_STEPS.length - 1) {
      setStepIndex((idx) => idx + 1);
    } else {
      onEnsureSidebar?.(false);
      setStage('complete');
    }
  }, [stepIndex, onEnsureSidebar]);

  const handlePrev = useCallback(() => {
    if (stepIndex > 0) {
      setStepIndex((idx) => idx - 1);
    }
  }, [stepIndex]);

  // Keyboard support (Escape to skip, Left/Right arrows inside tour)
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (stage === 'complete') {
          handleCompleteAction(false);
        } else {
          handleSkipAction();
        }
      } else if (stage === 'tour' && event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (stage === 'tour' && event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, handleSkipAction, handleCompleteAction, handleNext, handlePrev]);

  const firstName = String(userName || 'Learner').trim() || 'Learner';
  const StepIcon = currentStep.Icon;
  const progressPercent = Math.round(((stepIndex + 1) / TOUR_STEPS.length) * 100);

  return (
    <div aria-live="polite">
      {/* Interaction blocker prevents accidental background clicks while tour is active */}
      <div className="tour-shield" aria-hidden="true" />

      {stage === 'welcome' && (
        <>
          <div className="tour-backdrop-dim" aria-hidden="true" />
          <div
            ref={dialogRef}
            tabIndex={-1}
            className="tour-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-welcome-title"
          >
            <div className="tour-header-row">
              <span className="tour-step-pill">
                <Sparkles size={13} aria-hidden="true" />
                <span>Welcome to INTERVEXA</span>
              </span>
              <button
                type="button"
                className="tour-skip-btn"
                onClick={handleSkipAction}
                disabled={savingAction}
              >
                <span>Skip Tour</span>
                <X size={14} aria-hidden="true" />
              </button>
            </div>

            <div className="tour-icon-chip" style={{ width: 42, height: 42 }}>
              <Compass size={21} aria-hidden="true" />
            </div>

            <h2 id="tour-welcome-title" className="tour-modal-title">
              Welcome to INTERVEXA, {firstName}!
            </h2>

            <p className="tour-desc">
              Your student workspace is ready. Let’s walk through your dashboard,
              45+ stream question bank, timed mock interviews, resume prep, and
              performance analytics in under a minute.
            </p>

            <div className="tour-progress-track" aria-hidden="true">
              <div className="tour-auto-bar" />
            </div>

            <div className="tour-footer-row" style={{ borderTop: 'none', paddingTop: 4 }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Starting guided tour automatically...
              </span>
              <button
                type="button"
                className="admin-primary-btn"
                onClick={() => {
                  setStepIndex(0);
                  setStage('tour');
                }}
              >
                <span>Start Tour</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </>
      )}

      {stage === 'tour' && (
        <>
          {spotlightRect ? (
            <div
              className="tour-spotlight"
              aria-hidden="true"
              style={{
                top: `${spotlightRect.top}px`,
                left: `${spotlightRect.left}px`,
                width: `${spotlightRect.width}px`,
                height: `${spotlightRect.height}px`,
              }}
            />
          ) : (
            <div className="tour-backdrop-dim" aria-hidden="true" />
          )}

          <div
            ref={dialogRef}
            tabIndex={-1}
            className="tour-popover"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-step-title"
            style={{
              top: popoverCoords ? `${popoverCoords.top}px` : '50%',
              left: popoverCoords ? `${popoverCoords.left}px` : '50%',
            }}
          >
            <div className="tour-header-row">
              <span className="tour-step-pill">
                Step {stepIndex + 1} of {TOUR_STEPS.length}
              </span>
              <button
                type="button"
                className="tour-skip-btn"
                onClick={handleSkipAction}
                disabled={savingAction}
              >
                <span>Skip Tour</span>
                <X size={14} aria-hidden="true" />
              </button>
            </div>

            <div
              className="tour-progress-track"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={TOUR_STEPS.length}
              aria-valuenow={stepIndex + 1}
              aria-label="Onboarding tour progress"
            >
              <div
                className="tour-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="tour-title-row">
              <div className="tour-icon-chip" aria-hidden="true">
                <StepIcon size={17} />
              </div>
              <h2 id="tour-step-title" className="tour-title">
                {currentStep.title}
              </h2>
            </div>

            <p className="tour-desc">{currentStep.description}</p>
            <div className="tour-tip">{currentStep.tip}</div>

            <div className="tour-footer-row">
              {stepIndex > 0 ? (
                <button
                  type="button"
                  className="admin-secondary-btn"
                  onClick={handlePrev}
                  style={{ padding: '8px 12px', fontSize: '0.84rem' }}
                >
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>Previous</span>
                </button>
              ) : (
                <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                  Use arrow keys or buttons
                </span>
              )}

              <div className="tour-nav-group">
                <button
                  type="button"
                  className="admin-primary-btn"
                  onClick={handleNext}
                  style={{ padding: '8px 14px', fontSize: '0.85rem' }}
                >
                  <span>
                    {stepIndex === TOUR_STEPS.length - 1 ? 'Finish Tour' : 'Next'}
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {stage === 'complete' && (
        <>
          <div className="tour-backdrop-dim" aria-hidden="true" />
          <div
            ref={dialogRef}
            tabIndex={-1}
            className="tour-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-complete-title"
          >
            <div className="tour-header-row">
              <span className="tour-step-pill">
                <CheckCircle2 size={13} aria-hidden="true" />
                <span>Tour Completed</span>
              </span>
              <button
                type="button"
                className="tour-skip-btn"
                onClick={() => handleCompleteAction(false)}
                disabled={savingAction}
                aria-label="Close completion dialog"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </div>

            <div
              className="tour-icon-chip"
              style={{ width: 44, height: 44 }}
              aria-hidden="true"
            >
              <CheckCircle2 size={22} />
            </div>

            <h2 id="tour-complete-title" className="tour-modal-title">
              Congratulations, {firstName}! You’re All Set.
            </h2>

            <p className="tour-desc">
              You now know your way around INTERVEXA—from exploring practice
              topics and launching timed mock interviews to uploading your resume
              and tracking your analytics.
            </p>

            <div className="tour-tip">
              Tip: You can replay this walkthrough anytime from{' '}
              <strong>My Profile</strong>.
            </div>

            <div className="tour-footer-row" style={{ flexWrap: 'wrap' }}>
              <button
                type="button"
                className="admin-secondary-btn"
                onClick={() => handleCompleteAction(false)}
                disabled={savingAction}
              >
                <span>Explore Dashboard</span>
              </button>
              <button
                type="button"
                className="admin-primary-btn"
                onClick={() => handleCompleteAction(true)}
                disabled={savingAction}
              >
                <PlayCircle size={16} aria-hidden="true" />
                <span>Start First Practice</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
