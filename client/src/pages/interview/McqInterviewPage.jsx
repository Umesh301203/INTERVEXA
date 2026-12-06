import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Send,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Modal } from '../../components/admin/Modal';
import { useToast } from '../../context/useToast';
import { getApiErrorMessage, interviewApi } from '../../services/api';
import { getCategoryDisplayLabel } from '../../utils/streamLabels';
import './InterviewPages.css';

const formatCountdown = (seconds) => {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export function McqInterviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError, showSuccess } = useToast();

  const [interview, setInterview] = useState(null);
  const [answersMap, setAnswersMap] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submittedRef = useRef(false);
  const answersRef = useRef({});
  const deadlineMsRef = useRef(null);
  const pendingSavesRef = useRef(new Set());

  useEffect(() => {
    answersRef.current = answersMap;
  }, [answersMap]);

  useEffect(() => {
    let active = true;

    interviewApi
      .getActive(id)
      .then(({ data }) => {
        if (!active) return;
        const session = data.interview;
        if (session.status === 'completed') {
          navigate(`/interview/result/${id}`, { replace: true });
          return;
        }
        if (session.mode !== 'mcq') {
          navigate(`/interview/text/${id}`, { replace: true });
          return;
        }

        const initialMap = {};
        for (const ans of session.answers || []) {
          initialMap[ans.question] = ans.selectedOption || '';
        }

        const initialSecs =
          session.remainingSeconds ?? session.durationSeconds;
        deadlineMsRef.current = Date.now() + initialSecs * 1000;
        answersRef.current = initialMap;
        setInterview(session);
        setAnswersMap(initialMap);
        setRemainingSeconds(initialSecs);
      })
      .catch((err) => {
        if (active) {
          setLoadError(
            getApiErrorMessage(err, 'Unable to load MCQ interview session.')
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, navigate]);

  const handleFinalSubmit = useCallback(
    async (isAuto = false) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      setSubmitting(true);
      setConfirmOpen(false);

      try {
        if (pendingSavesRef.current.size > 0) {
          await Promise.allSettled(Array.from(pendingSavesRef.current));
        }
        const currentAnswers = answersRef.current;
        const payload = {
          answers: Object.entries(currentAnswers).map(
            ([questionId, selectedOption]) => ({
              questionId,
              selectedOption,
            })
          ),
        };

        await interviewApi.submit(id, payload);
        showSuccess(
          isAuto
            ? 'Time expired — interview automatically submitted.'
            : 'Interview submitted successfully.'
        );
        navigate(`/interview/result/${id}`, { replace: true });
      } catch (err) {
        const status = err?.response?.status;
        if (status === 409) {
          navigate(`/interview/result/${id}`, { replace: true });
          return;
        }
        submittedRef.current = false;
        setSubmitting(false);
        showError(
          getApiErrorMessage(err, 'Unable to submit interview. Please retry.')
        );
      }
    },
    [id, navigate, showError, showSuccess]
  );

  // Countdown tick anchored to server-provided remainingSeconds (immune to device clock skew)
  useEffect(() => {
    if (!interview || interview.status !== 'in_progress') return undefined;
    if (!deadlineMsRef.current) {
      deadlineMsRef.current =
        Date.now() +
        (interview.remainingSeconds ?? interview.durationSeconds) * 1000;
    }

    const interval = setInterval(() => {
      const secs = Math.max(
        0,
        Math.ceil((deadlineMsRef.current - Date.now()) / 1000)
      );
      setRemainingSeconds(secs);
      if (secs <= 0 && !submittedRef.current) {
        clearInterval(interval);
        handleFinalSubmit(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [interview, handleFinalSubmit]);

  const questions = useMemo(() => interview?.questions || [], [interview]);
  const currentQuestion = questions[currentIndex];
  const answeredCount = useMemo(
    () =>
      questions.filter((q) => Boolean((answersMap[q.question] || '').trim()))
        .length,
    [questions, answersMap]
  );

  const handleSelectOption = (optionValue) => {
    if (!currentQuestion || submitting) return;
    const questionId = currentQuestion.question;

    const nextAnswers = { ...answersRef.current, [questionId]: optionValue };
    answersRef.current = nextAnswers;
    setAnswersMap(nextAnswers);

    const savePromise = interviewApi
      .saveAnswer(id, { questionId, selectedOption: optionValue })
      .catch(() => {
        // Answer remains safely in local state and will be sent on final submit
      })
      .finally(() => {
        pendingSavesRef.current.delete(savePromise);
      });
    pendingSavesRef.current.add(savePromise);
  };

  if (loading) {
    return (
      <div className="interview-shell" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p>Loading interview session...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="interview-shell" style={{ alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div className="dash-white-card" style={{ maxWidth: 480, textAlign: 'center' }}>
          <h2 style={{ marginBottom: 10 }}>Unable to Open Interview</h2>
          <p style={{ marginBottom: 18 }}>{loadError}</p>
          <button
            type="button"
            className="admin-primary-btn"
            onClick={() => navigate('/interview/setup')}
          >
            Back to Interview Setup
          </button>
        </div>
      </div>
    );
  }

  const progressPercent =
    questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;
  const selectedVal = answersMap[currentQuestion?.question] || '';
  const timerClass =
    remainingSeconds !== null && remainingSeconds <= 60
      ? 'is-critical'
      : remainingSeconds !== null && remainingSeconds <= 120
      ? 'is-warning'
      : '';

  return (
    <div className="interview-shell">
      <header className="interview-topbar">
        <div className="interview-topbar-left">
          <div>
            <div className="interview-session-title">
              INTERVEXA &bull;{' '}
              {interview.interviewType === 'resume'
                ? 'Resume-Based MCQ'
                : 'MCQ Practice'}
            </div>
            <div className="interview-session-meta">
              {interview.interviewType === 'resume'
                ? interview.resumeName || 'Uploaded Resume'
                : `${interview.stream?.name || 'Stream'}${
                    interview.subject?.name ? ` • ${interview.subject.name}` : ''
                  }`}{' '}
              •{' '}
              <span style={{ textTransform: 'capitalize' }}>
                {getCategoryDisplayLabel(
                  interview.category,
                  interview.stream?.name
                )}{' '}
                • {interview.difficulty}
              </span>
            </div>
          </div>
        </div>

        <div className="interview-topbar-right">
          <span style={{ fontSize: '0.9rem', color: '#cbd5e1', fontWeight: 600 }}>
            Question {currentIndex + 1} of {questions.length}
          </span>

          <div
            className={`interview-timer ${timerClass}`.trim()}
            aria-label="Time remaining"
          >
            <Clock size={16} aria-hidden="true" />
            <span>{formatCountdown(remainingSeconds ?? 0)}</span>
          </div>

          <button
            type="button"
            className="admin-primary-btn"
            disabled={submitting}
            onClick={() => setConfirmOpen(true)}
          >
            <Send size={15} aria-hidden="true" />
            <span>{submitting ? 'Submitting...' : 'Submit Interview'}</span>
          </button>
        </div>
      </header>

      <main className="interview-workspace">
        <section className="interview-question-card" aria-live="polite">
          <div className="interview-progress-track">
            <div
              className="interview-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="interview-q-header">
            <span className="pill pill-indigo">
              Question {currentIndex + 1}
            </span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {interview.interviewType === 'resume' && (
                <span
                  className={`pill ${
                    currentQuestion?.matchType === 'resume_matched'
                      ? 'pill-active'
                      : 'pill-inactive'
                  }`}
                >
                  {currentQuestion?.matchType === 'resume_matched'
                    ? `Resume Match${
                        currentQuestion.matchedSkills?.length
                          ? `: ${currentQuestion.matchedSkills.slice(0, 2).join(', ')}`
                          : ''
                      }`
                    : 'Related Fallback'}
                </span>
              )}
              {currentQuestion?.topicName && (
                <span className="pill pill-purple">
                  {currentQuestion.topicName}
                </span>
              )}
              <span
                className={`pill pill-${currentQuestion?.difficulty}`}
                style={{ textTransform: 'capitalize' }}
              >
                {currentQuestion?.difficulty}
              </span>
              <span className="pill pill-inactive">
                {currentQuestion?.marks}{' '}
                {currentQuestion?.marks === 1 ? 'mark' : 'marks'}
              </span>
            </div>
          </div>

          <h2 className="interview-q-prompt">{currentQuestion?.questionText}</h2>

          <div className="mcq-options-list" role="radiogroup" aria-label="Answer options">
            {(currentQuestion?.options || []).map((option, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const isSelected = selectedVal === option;
              return (
                <button
                  key={`${currentQuestion.question}-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`mcq-option-card ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => handleSelectOption(option)}
                >
                  <span className="mcq-option-letter">{letter}</span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          <div className="interview-nav-footer">
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="admin-secondary-btn"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Previous</span>
              </button>

              {selectedVal && (
                <button
                  type="button"
                  className="admin-secondary-btn"
                  onClick={() => handleSelectOption('')}
                >
                  Clear Selection
                </button>
              )}
            </div>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                className="admin-primary-btn"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
                }
              >
                <span>Next</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                className="admin-primary-btn"
                onClick={() => setConfirmOpen(true)}
              >
                <Send size={15} aria-hidden="true" />
                <span>Finish &amp; Submit</span>
              </button>
            )}
          </div>
        </section>

        <aside className="palette-card" aria-label="Question Navigation Palette">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1rem' }}>Question Palette</h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--dash-text-muted)', fontWeight: 600 }}>
              {answeredCount}/{questions.length} answered
            </span>
          </div>

          <div className="palette-grid">
            {questions.map((q, idx) => {
              const isAnswered = Boolean((answersMap[q.question] || '').trim());
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={q.question}
                  type="button"
                  className={`palette-btn ${isAnswered ? 'is-answered' : ''} ${
                    isCurrent ? 'is-current' : ''
                  }`.trim()}
                  aria-label={`Jump to question ${idx + 1}${
                    isAnswered ? ' (answered)' : ' (unanswered)'
                  }`}
                  onClick={() => setCurrentIndex(idx)}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="palette-legend">
            <div className="palette-legend-row">
              <span className="palette-dot current" />
              <span>Current question</span>
            </div>
            <div className="palette-legend-row">
              <span className="palette-dot answered" />
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="palette-legend-row">
              <span className="palette-dot" />
              <span>Unanswered ({questions.length - answeredCount})</span>
            </div>
          </div>
        </aside>
      </main>

      <Modal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Submit MCQ Interview?"
        size="sm"
      >
        <div className="modal-body">
          <p style={{ color: 'var(--dash-text-muted)', fontSize: '0.94rem', lineHeight: 1.6 }}>
            You have answered <strong>{answeredCount}</strong> of{' '}
            <strong>{questions.length}</strong> questions.{' '}
            {questions.length - answeredCount > 0
              ? `${questions.length - answeredCount} question(s) remain unanswered.`
              : 'All questions are answered.'}
          </p>
          <p style={{ color: 'var(--dash-text-muted)', fontSize: '0.88rem' }}>
            Once submitted, answers cannot be edited.
          </p>
        </div>
        <div className="modal-footer">
          <button
            type="button"
            className="admin-secondary-btn"
            onClick={() => setConfirmOpen(false)}
            disabled={submitting}
          >
            Continue Reviewing
          </button>
          <button
            type="button"
            className="admin-primary-btn"
            onClick={() => handleFinalSubmit(false)}
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Confirm Submit'}
          </button>
        </div>
      </Modal>
    </div>
  );
}
