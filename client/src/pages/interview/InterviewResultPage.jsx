import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Info,
  Layers,
  MessageSquare,
  MinusCircle,
  Play,
  Target,
  XCircle,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { getApiErrorMessage, interviewApi } from '../../services/api';
import { getCategoryDisplayLabel } from '../../utils/streamLabels';
import './InterviewPages.css';

const formatDuration = (seconds) => {
  const safe = Math.max(0, Number(seconds) || 0);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
};

function QuestionReviewCard({ item, interviewType }) {
  const hasAnswer = Boolean(String(item.studentAnswer || '').trim());
  const isMcq = item.type === 'mcq';

  let answerTone;
  let statusText;
  if (!hasAnswer) {
    answerTone = 'unanswered';
    statusText = 'Unanswered';
  } else if (isMcq) {
    answerTone = item.isCorrect ? 'correct' : 'incorrect';
    statusText = item.isCorrect ? 'Correct' : 'Incorrect';
  } else {
    answerTone = item.isCorrect ? 'correct' : 'neutral';
    statusText = item.isCorrect ? 'Strong Match' : 'Reviewed';
  }

  return (
    <article className="result-review-card">
      <div className="result-card-header">
        <div className="result-card-meta-group">
          <span className="result-q-badge">Q{item.order}</span>

          {interviewType === 'resume' && (
            <span
              className={`result-meta-chip ${
                item.matchType === 'resume_matched' ? 'is-accent' : ''
              }`.trim()}
            >
              {item.matchType === 'resume_matched'
                ? `Resume Match${
                    item.matchedSkills?.length
                      ? `: ${item.matchedSkills.slice(0, 2).join(', ')}`
                      : ''
                  }`
                : 'Related Fallback'}
            </span>
          )}

          {item.topicName && (
            <span className="result-meta-chip is-accent">{item.topicName}</span>
          )}

          {item.category && (
            <span className="result-meta-chip" style={{ textTransform: 'capitalize' }}>
              {item.category}
            </span>
          )}

          <span
            className={`result-diff-chip is-${item.difficulty || 'medium'}`}
            style={{ textTransform: 'capitalize' }}
          >
            {item.difficulty}
          </span>
        </div>

        <span
          className={`result-marks-badge ${
            item.isCorrect
              ? 'is-correct'
              : hasAnswer
              ? 'is-incorrect'
              : 'is-unanswered'
          }`}
        >
          {item.isCorrect ? (
            <CheckCircle2 size={14} aria-hidden="true" />
          ) : hasAnswer ? (
            <XCircle size={14} aria-hidden="true" />
          ) : (
            <MinusCircle size={14} aria-hidden="true" />
          )}
          <span>
            {item.obtainedMarks} / {item.marks} marks
          </span>
        </span>
      </div>

      <h3 className="result-question-text">{item.questionText}</h3>

      <div className={`result-answers-grid ${isMcq ? 'is-two-col' : 'is-stacked'}`}>
        <div className={`result-answer-panel is-${answerTone}`}>
          <div className="result-panel-header">
            <span className="result-panel-label">Your Answer</span>
            <span className={`result-status-tag is-${answerTone}`}>
              {answerTone === 'correct' && <CheckCircle2 size={12} aria-hidden="true" />}
              {answerTone === 'incorrect' && <XCircle size={12} aria-hidden="true" />}
              {answerTone === 'unanswered' && <MinusCircle size={12} aria-hidden="true" />}
              <span>{statusText}</span>
            </span>
          </div>
          <div className={`result-panel-body ${!hasAnswer ? 'is-empty' : ''}`.trim()}>
            {hasAnswer ? item.studentAnswer : 'No answer submitted'}
          </div>
        </div>

        <div className="result-answer-panel is-correct">
          <div className="result-panel-header">
            <span className="result-panel-label">
              {isMcq ? 'Correct Answer' : 'Reference Answer'}
            </span>
            <span className="result-status-tag is-correct">
              <CheckCircle2 size={12} aria-hidden="true" />
              <span>Expected</span>
            </span>
          </div>
          <div className="result-panel-body">
            {isMcq ? item.correctAnswer : item.referenceAnswer}
          </div>
        </div>
      </div>

      {!isMcq && item.evaluationDetails && (
        <div className="result-breakdown-box">
          <div className="result-breakdown-head">
            Rule-Based Breakdown &bull; Coverage:{' '}
            {Math.round((item.evaluationDetails.coverageRatio || 0) * 100)}% &bull;
            Length: {item.wordCount} words
          </div>

          {item.evaluationDetails.matchedKeywords?.length > 0 && (
            <div className="result-concept-group">
              <span className="result-concept-label is-matched">
                Matched Concepts
              </span>
              <div className="concept-chips">
                {item.evaluationDetails.matchedKeywords.map((kw) => (
                  <span key={kw} className="result-concept-chip is-matched">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {item.evaluationDetails.missingKeywords?.length > 0 && (
            <div className="result-concept-group">
              <span className="result-concept-label is-missing">
                Missing Key Concepts
              </span>
              <div className="concept-chips">
                {item.evaluationDetails.missingKeywords.map((kw) => (
                  <span key={kw} className="result-concept-chip is-missing">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {item.feedback && (
        <div className="result-feedback-box">
          <MessageSquare size={15} className="result-feedback-icon" aria-hidden="true" />
          <div className="result-feedback-content">
            <span className="result-feedback-label">Feedback</span>
            <p className="result-feedback-text">{item.feedback}</p>
          </div>
        </div>
      )}
    </article>
  );
}

export function InterviewResultPage() {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    interviewApi
      .getResult(id)
      .then(({ data }) => {
        if (active) setResult(data.result);
      })
      .catch((err) => {
        if (active) {
          setError(getApiErrorMessage(err, 'Unable to load interview result.'));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const pct = Math.min(100, Math.max(0, Number(result?.percentage) || 0));
  const ringRadius = 54;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - pct / 100);
  const ringColor =
    pct >= 75 ? '#34d399' : pct >= 45 ? '#8b5cf6' : '#f87171';

  return (
    <DashboardLayout
      title="Interview Result & Review"
      subtitle="Detailed score breakdown, concept feedback, and question-wise review"
    >
      <div className="result-page-stack">
        {loading && (
          <div className="dash-white-card result-section-card">
            <p>Loading evaluated interview results...</p>
          </div>
        )}

        {error && (
          <div className="dash-white-card result-error-card" role="alert">
            <AlertCircle size={19} className="result-error-icon" aria-hidden="true" />
            <div>
              <p className="result-error-text">{error}</p>
              <div style={{ marginTop: 14 }}>
                <Link to="/interview/setup" className="admin-primary-btn">
                  Go to Interview Setup
                </Link>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && result && (
          <>
            {/* Hero Score Summary Card */}
            <section className="dash-white-card result-hero-card" aria-label="Overall Score Summary">
              <div className="result-ring-wrap">
                <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
                  <circle
                    cx="66"
                    cy="66"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.16)"
                    strokeWidth="11"
                  />
                  <circle
                    cx="66"
                    cy="66"
                    r={ringRadius}
                    fill="none"
                    stroke={ringColor}
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    transform="rotate(-90 66 66)"
                  />
                </svg>
                <div className="result-ring-label">
                  <div className="result-ring-pct">{pct}%</div>
                  <div className="result-ring-sub">Score</div>
                </div>
              </div>

              <div className="result-hero-body">
                <div className="result-hero-pills">
                  {result.interviewType === 'resume' ? (
                    <>
                      <span className="result-meta-chip is-accent">Resume-Based</span>
                      <span className="result-meta-chip">
                        {result.resumeName || 'Uploaded Resume'}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="result-meta-chip is-accent">
                        {result.stream?.name || 'Stream'}
                      </span>
                      <span className="result-meta-chip">
                        {result.subject?.name || 'All Subjects in Stream'}
                      </span>
                      {result.topic?.name && (
                        <span className="result-meta-chip">{result.topic.name}</span>
                      )}
                    </>
                  )}
                  <span
                    className="result-meta-chip"
                    style={{ textTransform: 'capitalize' }}
                  >
                    {getCategoryDisplayLabel(result.category, result.stream?.name)}{' '}
                    &bull; {result.difficulty} &bull; {result.mode?.toUpperCase()}
                  </span>
                </div>

                {result.interviewType === 'resume' && result.resumeAnalysis && (
                  <p className="result-resume-meta">
                    Question selection:{' '}
                    <strong>
                      {result.resumeAnalysis.matchedQuestionCount ?? 0} resume-matched
                    </strong>
                    {result.resumeAnalysis.fallbackQuestionCount > 0
                      ? ` + ${result.resumeAnalysis.fallbackQuestionCount} related fallback`
                      : ''}
                    {result.resumeAnalysis.extractedSkills?.length > 0
                      ? ` • Detected skills: ${result.resumeAnalysis.extractedSkills
                          .slice(0, 8)
                          .join(', ')}`
                      : ''}
                  </p>
                )}

                <h2 className="result-score-heading">
                  Score: {result.obtainedMarks} / {result.totalMarks} marks
                </h2>
                <p className="result-overall-feedback">{result.overallFeedback}</p>

                <div className="result-hero-actions">
                  <Link to="/interview/setup" className="admin-primary-btn">
                    <Play size={16} aria-hidden="true" />
                    <span>Practice Another Interview</span>
                  </Link>
                  <Link to="/dashboard" className="admin-secondary-btn">
                    <ArrowLeft size={16} aria-hidden="true" />
                    <span>Back to Dashboard</span>
                  </Link>
                </div>
              </div>
            </section>

            {/* Performance Metrics Grid */}
            <section className="result-stats-grid" aria-label="Performance Statistics">
              <div className="dash-white-card result-stat-card">
                <div className="result-stat-top">
                  <span className="dash-stat-label">Total Questions</span>
                  <span className="result-stat-icon is-neutral" aria-hidden="true">
                    <Layers size={15} />
                  </span>
                </div>
                <div className="result-stat-num">{result.totalQuestions}</div>
                <div className="dash-stat-sub">Evaluated in this session</div>
              </div>

              {result.mode === 'mcq' ? (
                <>
                  <div className="dash-white-card result-stat-card">
                    <div className="result-stat-top">
                      <span className="dash-stat-label">Correct Answers</span>
                      <span className="result-stat-icon is-correct" aria-hidden="true">
                        <CheckCircle2 size={15} />
                      </span>
                    </div>
                    <div className="result-stat-num">{result.correctCount}</div>
                    <div className="dash-stat-sub">Matched expected answer</div>
                  </div>
                  <div className="dash-white-card result-stat-card">
                    <div className="result-stat-top">
                      <span className="dash-stat-label">Incorrect / Skipped</span>
                      <span className="result-stat-icon is-muted-warn" aria-hidden="true">
                        <XCircle size={15} />
                      </span>
                    </div>
                    <div className="result-stat-num">
                      {result.incorrectCount + result.unansweredCount}
                    </div>
                    <div className="dash-stat-sub">
                      {result.incorrectCount} wrong &bull; {result.unansweredCount} skipped
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="dash-white-card result-stat-card">
                    <div className="result-stat-top">
                      <span className="dash-stat-label">Strong Concept Matches</span>
                      <span className="result-stat-icon is-correct" aria-hidden="true">
                        <CheckCircle2 size={15} />
                      </span>
                    </div>
                    <div className="result-stat-num">{result.correctCount}</div>
                    <div className="dash-stat-sub">High keyword &amp; concept coverage</div>
                  </div>
                  <div className="dash-white-card result-stat-card">
                    <div className="result-stat-top">
                      <span className="dash-stat-label">Needs Depth / Blank</span>
                      <span className="result-stat-icon is-amber" aria-hidden="true">
                        <AlertCircle size={15} />
                      </span>
                    </div>
                    <div className="result-stat-num">
                      {result.incorrectCount + result.unansweredCount}
                    </div>
                    <div className="dash-stat-sub">Review reference answers below</div>
                  </div>
                </>
              )}

              <div className="dash-white-card result-stat-card">
                <div className="result-stat-top">
                  <span className="dash-stat-label">Time Taken</span>
                  <span className="result-stat-icon is-accent" aria-hidden="true">
                    <Clock size={15} />
                  </span>
                </div>
                <div className="result-stat-num">
                  {formatDuration(result.timeTakenSeconds)}
                </div>
                <div className="dash-stat-sub">Total elapsed time</div>
              </div>
            </section>

            {/* Evaluation Notice (Text Mode) */}
            {result.mode === 'text' && (
              <div className="dash-white-card result-notice-card">
                <Info size={19} className="result-notice-icon" aria-hidden="true" />
                <div>
                  <strong className="result-notice-title">
                    Basic Rule-Based Evaluation (Not AI Evaluation)
                  </strong>
                  <p className="result-notice-text">
                    Written responses are scored transparently using normalized
                    reference keyword coverage and substantive answer length. Compare
                    each response with the reference answer below for full conceptual
                    nuance.
                  </p>
                </div>
              </div>
            )}

            {/* Areas to Improve */}
            {result.areasToImprove?.length > 0 && (
              <section className="dash-white-card result-section-card" aria-labelledby="areas-improve-heading">
                <div className="result-subhead-row">
                  <Target size={17} className="result-subhead-icon" aria-hidden="true" />
                  <h3 id="areas-improve-heading" className="result-subhead-title">
                    Areas to Improve
                  </h3>
                </div>
                <ul className="result-improve-list">
                  {result.areasToImprove.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Question-Wise Review */}
            <section className="result-review-list" aria-labelledby="review-section-heading">
              <div className="result-review-section-header">
                <h2 id="review-section-heading" className="result-review-heading">
                  Question-Wise Answer Review
                </h2>
                <span className="result-review-count">
                  {(result.review || []).length}{' '}
                  {(result.review || []).length === 1 ? 'question' : 'questions'}
                </span>
              </div>

              {(result.review || []).map((item) => (
                <QuestionReviewCard
                  key={item.questionId}
                  item={item}
                  interviewType={result.interviewType}
                />
              ))}
            </section>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
