import { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  FileText,
  History,
  PlayCircle,
  RotateCcw,
  UserCircle,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  HorizontalBarList,
  ScoreTrendChart,
} from '../components/dashboard/DashboardCharts';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { OnboardingTour } from '../components/onboarding/OnboardingTour';
import { useAuth } from '../context/useAuth';
import {
  catalogApi,
  getApiErrorMessage,
  studentApi,
} from '../services/api';
import './student/StudentPages.css';

const formatShortDateTime = (iso) => {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
};

export function DashboardPage() {
  const { user, isAdmin, updateUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [dashLoading, setDashLoading] = useState(true);
  const [dashError, setDashError] = useState('');

  const [replayActive, setReplayActive] = useState(() =>
    Boolean(location.state?.replayOnboardingTour)
  );
  const [dismissedAutoTour, setDismissedAutoTour] = useState(false);
  const [tourSidebarOpen, setTourSidebarOpen] = useState(null);

  // Quick Preparation Catalog Explorer state
  const [showCatalog, setShowCatalog] = useState(false);
  const [streams, setStreams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [options, setOptions] = useState({
    categories: [],
    difficulties: [],
    interviewModes: [],
  });
  const [selection, setSelection] = useState({
    stream: '',
    subject: '',
    topic: '',
    category: '',
    difficulty: '',
    mode: 'mixed',
  });
  const [matchState, setMatchState] = useState({ key: '', total: null });

  const selectionKey =
    showCatalog && selection.stream ? JSON.stringify(selection) : '';
  const catalogLoading = Boolean(selectionKey && matchState.key !== selectionKey);

  useEffect(() => {
    let active = true;
    studentApi
      .getDashboard()
      .then(({ data }) => {
        if (active) setDashboard(data.dashboard);
      })
      .catch((err) => {
        if (active) {
          setDashError(getApiErrorMessage(err, 'Unable to load dashboard data.'));
        }
      })
      .finally(() => {
        if (active) setDashLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!showCatalog || streams.length > 0) return undefined;
    let active = true;
    Promise.all([catalogApi.getStreams(), catalogApi.getOptions()])
      .then(([streamsRes, optionsRes]) => {
        if (!active) return;
        setStreams(streamsRes.data.items || []);
        setOptions(
          optionsRes.data.options || {
            categories: [],
            difficulties: [],
            interviewModes: [],
          }
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [showCatalog, streams.length]);

  useEffect(() => {
    if (!selection.stream) return undefined;
    let active = true;
    catalogApi
      .getSubjects({ stream: selection.stream })
      .then(({ data }) => {
        if (active) setSubjects(data.items || []);
      })
      .catch(() => {
        if (active) setSubjects([]);
      });
    return () => {
      active = false;
    };
  }, [selection.stream]);

  useEffect(() => {
    if (!selection.subject) return undefined;
    let active = true;
    catalogApi
      .getTopics({ subject: selection.subject })
      .then(({ data }) => {
        if (active) setTopics(data.items || []);
      })
      .catch(() => {
        if (active) setTopics([]);
      });
    return () => {
      active = false;
    };
  }, [selection.subject]);

  useEffect(() => {
    if (!selectionKey) return undefined;
    let active = true;

    catalogApi
      .getQuestions({
        stream: selection.stream,
        subject: selection.subject || undefined,
        topic: selection.topic || undefined,
        category: selection.category || undefined,
        difficulty: selection.difficulty || undefined,
        mode: selection.mode !== 'mixed' ? selection.mode : undefined,
        limit: 1,
      })
      .then(({ data }) => {
        if (active) {
          setMatchState({
            key: selectionKey,
            total: data.pagination?.total ?? 0,
          });
        }
      })
      .catch(() => {
        if (active) setMatchState({ key: selectionKey, total: null });
      });

    return () => {
      active = false;
    };
  }, [selection, selectionKey]);

  const updateSelection = (field, value) => {
    if (field === 'stream') {
      setSubjects([]);
      setTopics([]);
      if (!value) setMatchState({ key: '', total: null });
    } else if (field === 'subject') {
      setTopics([]);
    }
    setSelection((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'stream') {
        next.subject = '';
        next.topic = '';
      } else if (field === 'subject') {
        next.topic = '';
      }
      return next;
    });
  };

  const isFirstTimeUser =
    !isAdmin &&
    user?.role === 'student' &&
    user?.onboardingStatus === 'pending';

  useEffect(() => {
    if (location.state?.replayOnboardingTour) {
      navigate('/dashboard', { replace: true, state: {} });
    }
  }, [location.state, navigate]);

  const tourOpen =
    !isAdmin &&
    user?.role === 'student' &&
    !dashLoading &&
    (replayActive || (isFirstTimeUser && !dismissedAutoTour));

  const tourInitialStage = replayActive ? 'tour' : 'welcome';

  const persistOnboardingOutcome = useCallback(
    async (status) => {
      setReplayActive(false);
      setDismissedAutoTour(true);
      setTourSidebarOpen(null);

      if (!isFirstTimeUser) {
        return;
      }

      try {
        const { data } = await studentApi.updateOnboarding(status);
        if (data?.user) {
          updateUser(data.user);
        } else if (user) {
          updateUser({ ...user, onboardingStatus: status });
        }
      } catch {
        // Optimistically update local session state if transient error occurs
        if (user) {
          updateUser({ ...user, onboardingStatus: status });
        }
      }
    },
    [isFirstTimeUser, updateUser, user]
  );

  const handleEnsureTourSidebar = useCallback((shouldOpen) => {
    setTourSidebarOpen(shouldOpen ? true : null);
  }, []);

  return (
    <DashboardLayout
      title={
        isFirstTimeUser
          ? `Welcome to INTERVEXA, ${user?.name || 'Learner'}!`
          : `Welcome back, ${user?.name || 'Learner'}`
      }
      subtitle={
        isFirstTimeUser
          ? 'You’re all set! Let’s take a quick guided tour of your interview workspace.'
          : 'Your real-time interview preparation overview'
      }
      headerAction={
        !isAdmin && user?.role === 'student' && !dashLoading ? (
          <button
            type="button"
            className="dash-replay-tour-btn"
            onClick={() => {
              setTourSidebarOpen(null);
              setReplayActive(true);
            }}
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Replay Onboarding Tour</span>
          </button>
        ) : null
      }
      forcedSidebarOpen={tourSidebarOpen}
    >
      {/* Quick Actions */}
      <div
        className="dash-white-card"
        style={{ padding: '18px 22px' }}
        data-tour="dashboard-quick-actions"
      >
        <div className="quick-actions-row">
          <Link
            to="/interview/setup"
            className="admin-primary-btn"
            data-tour="quick-start-interview"
          >
            <PlayCircle size={17} aria-hidden="true" />
            <span>Start New Interview</span>
          </Link>
          <Link to="/history" className="admin-secondary-btn">
            <History size={16} aria-hidden="true" />
            <span>View Interview History</span>
          </Link>
          <button
            type="button"
            className="admin-secondary-btn"
            data-tour="practice-catalog"
            onClick={() => setShowCatalog((v) => !v)}
          >
            <BookOpen size={16} aria-hidden="true" />
            <span>
              {showCatalog ? 'Hide Preparation Catalog' : 'Explore Preparation Catalog'}
            </span>
          </button>
          <Link
            to="/resume"
            className="admin-secondary-btn"
            data-tour="quick-resume-btn"
          >
            <FileText size={16} aria-hidden="true" />
            <span>Manage Resume</span>
          </Link>
          <Link
            to="/profile"
            className="admin-secondary-btn"
            data-tour="quick-profile-btn"
          >
            <UserCircle size={16} aria-hidden="true" />
            <span>View Profile</span>
          </Link>
          {isAdmin && (
            <Link to="/admin" className="admin-secondary-btn">
              <span>Admin Panel</span>
            </Link>
          )}
        </div>
      </div>

      {dashLoading && (
        <div className="dash-white-card">
          <p>Loading your dashboard metrics...</p>
        </div>
      )}

      {dashError && (
        <div
          className="dash-white-card"
          style={{ borderColor: '#fca5a5', background: '#fef2f2' }}
          role="alert"
        >
          <p style={{ color: '#b91c1c', fontWeight: 600 }}>{dashError}</p>
        </div>
      )}

      {!dashLoading && !dashError && dashboard && (
        <>
          {/* KPI Stats Row */}
          <div className="dash-stats-4" data-tour="dashboard-overview">
            <div className="dash-white-card">
              <div className="dash-stat-label">Total Interviews</div>
              <div className="dash-stat-value">{dashboard.totalInterviews}</div>
              <div className="dash-stat-sub">
                {dashboard.inProgressInterviews > 0
                  ? `${dashboard.inProgressInterviews} in progress`
                  : 'All attempts tracked'}
              </div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Completed Interviews</div>
              <div className="dash-stat-value" style={{ color: '#4f46e5' }}>
                {dashboard.completedInterviews}
              </div>
              <div className="dash-stat-sub">
                {dashboard.mcqStats?.completed ?? 0} MCQ &bull;{' '}
                {dashboard.textStats?.completed ?? 0} Text
              </div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Average Score</div>
              <div className="dash-stat-value" style={{ color: '#6366f1' }}>
                {dashboard.averageScore !== null
                  ? `${dashboard.averageScore}%`
                  : '—'}
              </div>
              <div className="dash-stat-sub">
                {dashboard.averageScore !== null
                  ? 'Across completed sessions'
                  : 'Complete an interview first'}
              </div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Best Score</div>
              <div className="dash-stat-value" style={{ color: '#16a34a' }}>
                {dashboard.bestScore !== null
                  ? `${dashboard.bestScore}%`
                  : '—'}
              </div>
              <div className="dash-stat-sub">
                {dashboard.activeResume
                  ? `Active resume: ${dashboard.activeResume.originalName}`
                  : 'No active resume uploaded'}
              </div>
            </div>
          </div>

          {/* Progress Chart + MCQ vs Text Stats */}
          <div className="dash-two-col">
            <div className="dash-white-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <h2 style={{ fontSize: '1.15rem' }}>Performance Progress</h2>
                  <p style={{ fontSize: '0.86rem' }}>
                    Percentage scores across your completed sessions
                  </p>
                </div>
                <Link
                  to="/analytics"
                  style={{
                    color: '#4f46e5',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <BarChart3 size={15} />
                  Full Analytics
                </Link>
              </div>
              <ScoreTrendChart series={dashboard.progressTrend} />
            </div>

            <div className="dash-white-card">
              <h2 style={{ fontSize: '1.15rem', marginBottom: 4 }}>
                MCQ vs Text Statistics
              </h2>
              <p style={{ fontSize: '0.86rem', marginBottom: 14 }}>
                Comparison across interview formats
              </p>

              <div className="dash-profile-grid" style={{ marginTop: 0 }}>
                <div className="dash-profile-item">
                  <span>MCQ Completed</span>
                  <strong>{dashboard.mcqStats?.completed ?? 0}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--dash-text-muted)', marginTop: 4 }}>
                    Avg:{' '}
                    {dashboard.mcqStats?.averageScore !== null
                      ? `${dashboard.mcqStats.averageScore}%`
                      : '—'}
                  </div>
                </div>

                <div className="dash-profile-item">
                  <span>Text Completed</span>
                  <strong>{dashboard.textStats?.completed ?? 0}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--dash-text-muted)', marginTop: 4 }}>
                    Avg:{' '}
                    {dashboard.textStats?.averageScore !== null
                      ? `${dashboard.textStats.averageScore}%`
                      : '—'}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 18 }}>
                <h3 style={{ fontSize: '1rem', marginBottom: 4 }}>
                  Subject-Wise Performance
                </h3>
                <HorizontalBarList
                  items={(dashboard.subjectPerformance || []).map((s) => ({
                    label: s.subjectName,
                    value: s.averageScore,
                    sub: `${s.attempts} ${s.attempts === 1 ? 'attempt' : 'attempts'}`,
                  }))}
                  emptyText="Subject averages appear once you complete your first interview."
                />
              </div>
            </div>
          </div>

          {/* Recent Attempts & Recent Activity */}
          <div className="dash-two-col">
            <div className="dash-white-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 14,
                }}
              >
                <h2 style={{ fontSize: '1.15rem' }}>Recent Interview Attempts</h2>
                <Link
                  to="/history"
                  style={{ color: '#4f46e5', fontSize: '0.86rem', fontWeight: 600 }}
                >
                  View All
                </Link>
              </div>

              {dashboard.recentAttempts?.length === 0 ? (
                <div className="admin-empty-state" style={{ padding: '26px 12px' }}>
                  <h3>No interviews taken yet</h3>
                  <p style={{ marginBottom: 14 }}>
                    Start your first MCQ or Text mock interview to track your
                    scores and improvement.
                  </p>
                  <Link to="/interview/setup" className="admin-primary-btn">
                    Start First Interview
                  </Link>
                </div>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Subject / Stream</th>
                        <th>Mode</th>
                        <th>Score</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboard.recentAttempts.map((item) => (
                        <tr key={item._id}>
                          <td>
                            <div className="admin-cell-title">
                              {item.interviewType === 'resume'
                                ? `Resume-Based (${item.resumeName || 'Resume'})`
                                : item.subject?.name ||
                                  `${item.stream?.name || 'Stream'} (Mixed)`}
                            </div>
                            <div className="admin-cell-sub">
                              {formatShortDateTime(item.completedAt || item.startedAt)} &bull;{' '}
                              <span style={{ textTransform: 'capitalize' }}>
                                {item.difficulty}
                              </span>
                            </div>
                          </td>
                          <td>
                            <span className="pill pill-indigo">
                              {item.mode?.toUpperCase()}
                            </span>
                          </td>
                          <td>
                            {item.status === 'completed'
                              ? `${item.percentage}% (${item.obtainedMarks}/${item.totalMarks})`
                              : '—'}
                          </td>
                          <td>
                            <span
                              className={`pill ${
                                item.status === 'completed'
                                  ? 'pill-active'
                                  : 'pill-medium'
                              }`}
                            >
                              {item.status === 'completed' ? 'Completed' : 'In Progress'}
                            </span>
                          </td>
                          <td>
                            <Link
                              to={
                                item.status === 'completed'
                                  ? `/interview/result/${item._id}`
                                  : `/interview/${item.mode}/${item._id}`
                              }
                              style={{ color: '#c4b5fd', fontWeight: 600, fontSize: '0.86rem' }}
                            >
                              {item.status === 'completed' ? 'View Result' : 'Resume'}
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="dash-white-card">
              <h2 style={{ fontSize: '1.15rem' }}>Recent Activity</h2>
              {dashboard.recentActivity?.length === 0 ? (
                <div className="admin-empty-state" style={{ padding: '26px 12px' }}>
                  <p>
                    Your recent interviews and resume uploads will appear here.
                  </p>
                </div>
              ) : (
                <div className="activity-list">
                  {dashboard.recentActivity.map((act) => (
                    <Link key={act.id} to={act.link} className="activity-item">
                      <div>
                        <div className="activity-title">{act.title}</div>
                        <div className="activity-sub">{act.subtitle}</div>
                      </div>
                      <span className="activity-time">
                        {formatShortDateTime(act.timestamp)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Optional Expandable Preparation Catalog Explorer */}
      {showCatalog && (
        <div className="dash-white-card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>
            Preparation Catalog Explorer
          </h2>
          <p style={{ fontSize: '0.92rem', marginBottom: '16px' }}>
            Preview active streams, subjects, topics, and question counts before
            configuring your interview.
          </p>

          <div className="admin-form-grid-3">
            <div className="admin-form-field">
              <label htmlFor="prep-stream">Stream ({streams.length} active)</label>
              <select
                id="prep-stream"
                className="admin-select"
                value={selection.stream}
                onChange={(e) => updateSelection('stream', e.target.value)}
              >
                <option value="">Choose a stream</option>
                {streams.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-form-field">
              <label htmlFor="prep-subject">Subject</label>
              <select
                id="prep-subject"
                className="admin-select"
                value={selection.subject}
                disabled={!selection.stream}
                onChange={(e) => updateSelection('subject', e.target.value)}
              >
                <option value="">
                  {selection.stream ? 'All subjects in stream' : 'Select stream first'}
                </option>
                {subjects.map((subj) => (
                  <option key={subj._id} value={subj._id}>
                    {subj.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-form-field">
              <label htmlFor="prep-topic">Topic</label>
              <select
                id="prep-topic"
                className="admin-select"
                value={selection.topic}
                disabled={!selection.subject}
                onChange={(e) => updateSelection('topic', e.target.value)}
              >
                <option value="">
                  {selection.subject ? 'All topics in subject' : 'Select subject first'}
                </option>
                {topics.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-form-field">
              <label htmlFor="prep-category">Category</label>
              <select
                id="prep-category"
                className="admin-select"
                value={selection.category}
                onChange={(e) => updateSelection('category', e.target.value)}
              >
                <option value="">All Categories</option>
                {options.categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-form-field">
              <label htmlFor="prep-difficulty">Difficulty</label>
              <select
                id="prep-difficulty"
                className="admin-select"
                value={selection.difficulty}
                onChange={(e) => updateSelection('difficulty', e.target.value)}
              >
                <option value="">All Difficulties</option>
                {options.difficulties.map((diff) => (
                  <option key={diff.value} value={diff.value}>
                    {diff.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-form-field">
              <label htmlFor="prep-mode">Interview Mode</label>
              <select
                id="prep-mode"
                className="admin-select"
                value={selection.mode}
                onChange={(e) => updateSelection('mode', e.target.value)}
              >
                {options.interviewModes.map((mode) => (
                  <option key={mode.value} value={mode.value}>
                    {mode.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            style={{
              marginTop: '16px',
              padding: '14px 16px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.035)',
              border: '1px solid var(--dash-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <span style={{ fontSize: '0.93rem', color: 'var(--dash-text-primary)' }}>
              {!selection.stream
                ? 'Select a stream above to inspect matching active questions.'
                : catalogLoading
                ? 'Checking matching questions...'
                : `${matchState.total ?? 0} active question${
                    matchState.total === 1 ? '' : 's'
                  } matched your current selection.`}
            </span>
            <Link to="/interview/setup" className="admin-primary-btn">
              Configure &amp; Start Mock Interview
            </Link>
          </div>
        </div>
      )}

      {!isAdmin && user?.role === 'student' && (
        <OnboardingTour
          isOpen={tourOpen}
          initialStage={tourInitialStage}
          userName={user?.name}
          onEnsureSidebar={handleEnsureTourSidebar}
          onSkip={() => persistOnboardingOutcome('skipped')}
          onComplete={() => persistOnboardingOutcome('completed')}
          onStartPractice={async () => {
            await persistOnboardingOutcome('completed');
            navigate('/interview/setup');
          }}
        />
      )}
    </DashboardLayout>
  );
}
