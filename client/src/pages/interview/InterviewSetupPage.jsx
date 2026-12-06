import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Play,
  Sparkles,
  Upload,
} from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useToast } from '../../context/useToast';
import {
  catalogApi,
  getApiErrorMessage,
  interviewApi,
  resumeApi,
} from '../../services/api';
import {
  getCategoryDisplayLabel,
  isTechEngineeringStream,
} from '../../utils/streamLabels';
import './InterviewPages.css';

const INTERVIEW_TYPE_OPTIONS = [
  { value: 'subject', label: 'Subject-Based Interview' },
  { value: 'resume', label: 'Resume-Based Interview' },
];

const getSubjectCategoryOptions = (streamName) => {
  const isTech = isTechEngineeringStream(streamName);
  return [
    {
      value: 'technical',
      label: isTech ? 'Technical' : 'Domain / Subject Core',
    },
    { value: 'hr', label: 'HR / Behavioral' },
    {
      value: 'mixed',
      label: isTech ? 'Mixed (Technical + HR)' : 'Mixed (Domain + HR)',
    },
  ];
};

const RESUME_CATEGORY_OPTIONS = [
  { value: 'technical', label: 'Technical' },
  { value: 'hr', label: 'HR / Behavioral' },
  { value: 'mixed', label: 'Mixed (Technical + HR)' },
];

const DIFFICULTY_OPTIONS = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
  { value: 'mixed', label: 'Mixed (All Levels)' },
];

const MODE_OPTIONS = [
  { value: 'mcq', label: 'MCQ Practice' },
  { value: 'text', label: 'Text Interview' },
];

const COUNT_OPTIONS = [5, 10, 15];

export function InterviewSetupPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showError } = useToast();

  const [streams, setStreams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [resumes, setResumes] = useState([]);

  const [form, setForm] = useState(() => {
    const typeParam = searchParams.get('interviewType');
    const modeParam = searchParams.get('mode');
    const catParam = searchParams.get('category');
    return {
      interviewType: typeParam === 'resume' ? 'resume' : 'subject',
      resumeId: '',
      stream: searchParams.get('stream') || '',
      subject: searchParams.get('subject') || 'all',
      topic: '',
      category: ['technical', 'hr', 'mixed'].includes(catParam)
        ? catParam
        : 'technical',
      difficulty: 'mixed',
      mode: modeParam === 'text' ? 'text' : 'mcq',
      questionCount: 5,
    };
  });

  const [loadingStreams, setLoadingStreams] = useState(true);
  const [loadingResumes, setLoadingResumes] = useState(true);
  const [availability, setAvailability] = useState({
    key: '',
    count: null,
    matchedAvailableCount: 0,
    previewMatchedCount: 0,
    previewFallbackCount: 0,
    detectedSkills: [],
    sectionsFound: [],
    suggestions: [],
    error: '',
  });
  const [starting, setStarting] = useState(false);

  const isResumeMode = form.interviewType === 'resume';

  const availKey = isResumeMode
    ? form.resumeId
      ? JSON.stringify({
          interviewType: 'resume',
          resumeId: form.resumeId,
          category: form.category,
          difficulty: form.difficulty,
          mode: form.mode,
          questionCount: form.questionCount,
        })
      : ''
    : form.stream
    ? JSON.stringify({
        interviewType: 'subject',
        stream: form.stream,
        subject: form.subject,
        topic: form.topic,
        category: form.category,
        difficulty: form.difficulty,
        mode: form.mode,
        questionCount: form.questionCount,
      })
    : '';

  const checkingAvailability = Boolean(availKey && availability.key !== availKey);

  useEffect(() => {
    let active = true;
    catalogApi
      .getStreams()
      .then(({ data }) => {
        if (!active) return;
        const list = data.items || [];
        setStreams(list);
        if (list.length > 0) {
          const defaultStream =
            list.find((s) => s.name === 'IT & Computer Science') || list[0];
          setForm((prev) => {
            if (prev.stream && list.some((s) => s._id === prev.stream)) {
              return prev;
            }
            return { ...prev, stream: defaultStream._id, subject: 'all', topic: '' };
          });
        }
      })
      .catch((err) => {
        if (active) showError(getApiErrorMessage(err, 'Unable to load streams.'));
      })
      .finally(() => {
        if (active) setLoadingStreams(false);
      });
    return () => {
      active = false;
    };
  }, [showError]);

  useEffect(() => {
    let active = true;
    resumeApi
      .list()
      .then(({ data }) => {
        if (!active) return;
        const list = data.items || [];
        setResumes(list);
        if (list.length > 0) {
          const defaultResume = list.find((r) => r.isActive) || list[0];
          setForm((prev) =>
            prev.resumeId ? prev : { ...prev, resumeId: defaultResume.id }
          );
        }
      })
      .catch(() => {
        if (active) setResumes([]);
      })
      .finally(() => {
        if (active) setLoadingResumes(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!form.stream || isResumeMode) return undefined;
    let active = true;
    catalogApi
      .getSubjects({ stream: form.stream })
      .then(({ data }) => {
        if (!active) return;
        const list = data.items || [];
        setSubjects(list);
        setForm((prev) => {
          if (
            prev.subject &&
            prev.subject !== 'all' &&
            !list.some((s) => s._id === prev.subject)
          ) {
            return { ...prev, subject: 'all', topic: '' };
          }
          return prev;
        });
      })
      .catch(() => {
        if (active) setSubjects([]);
      });
    return () => {
      active = false;
    };
  }, [form.stream, isResumeMode]);

  useEffect(() => {
    if (!form.subject || form.subject === 'all' || isResumeMode) return undefined;
    let active = true;
    catalogApi
      .getTopics({ subject: form.subject })
      .then(({ data }) => {
        if (active) setTopics(data.items || []);
      })
      .catch(() => {
        if (active) setTopics([]);
      });
    return () => {
      active = false;
    };
  }, [form.subject, isResumeMode]);

  useEffect(() => {
    if (!availKey) return undefined;
    let active = true;

    const params = isResumeMode
      ? {
          interviewType: 'resume',
          resumeId: form.resumeId,
          category: form.category,
          difficulty: form.difficulty,
          mode: form.mode,
          questionCount: form.questionCount,
        }
      : {
          interviewType: 'subject',
          stream: form.stream,
          subject: form.subject !== 'all' ? form.subject : undefined,
          topic: form.topic || undefined,
          category: form.category,
          difficulty: form.difficulty,
          mode: form.mode,
          questionCount: form.questionCount,
        };

    interviewApi
      .checkAvailability(params)
      .then(({ data }) => {
        if (!active) return;
        setAvailability({
          key: availKey,
          count: data.availableCount ?? 0,
          matchedAvailableCount: data.matchedAvailableCount ?? 0,
          previewMatchedCount: data.previewMatchedCount ?? 0,
          previewFallbackCount: data.previewFallbackCount ?? 0,
          detectedSkills: data.detectedSkills || [],
          sectionsFound: data.sectionsFound || [],
          suggestions: data.suggestions || [],
          error: '',
        });
      })
      .catch((err) => {
        if (!active) return;
        setAvailability({
          key: availKey,
          count: 0,
          matchedAvailableCount: 0,
          previewMatchedCount: 0,
          previewFallbackCount: 0,
          detectedSkills: [],
          sectionsFound: [],
          suggestions: [],
          error: getApiErrorMessage(err, 'Unable to check question availability.'),
        });
      });

    return () => {
      active = false;
    };
  }, [
    availKey,
    isResumeMode,
    form.resumeId,
    form.stream,
    form.subject,
    form.topic,
    form.category,
    form.difficulty,
    form.mode,
    form.questionCount,
  ]);

  const updateField = (field, value) => {
    if (field === 'stream') {
      setSubjects([]);
      setTopics([]);
    } else if (field === 'subject') {
      setTopics([]);
    }

    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'stream') {
        next.subject = 'all';
        next.topic = '';
      } else if (field === 'subject') {
        next.topic = '';
      }
      return next;
    });
  };

  const applySuggestedPatch = (patch) => {
    if (patch.subject === 'all') {
      setTopics([]);
    }
    setForm((prev) => ({ ...prev, ...patch }));
  };

  const selectedStreamName =
    streams.find((s) => s._id === form.stream)?.name || '';
  const selectedSubjectName =
    form.subject === 'all'
      ? 'All Subjects in Stream'
      : subjects.find((s) => s._id === form.subject)?.name || '—';
  const selectedTopicName = form.topic
    ? topics.find((t) => t._id === form.topic)?.name || '—'
    : 'All Topics';
  const selectedResume = resumes.find((r) => r.id === form.resumeId) || null;

  const hasEnoughQuestions =
    !availability.error &&
    availability.count !== null &&
    availability.count >= form.questionCount &&
    (!isResumeMode || Boolean(selectedResume));

  const estimatedMinutes =
    form.mode === 'mcq' ? form.questionCount * 1 : form.questionCount * 3;

  const categoryOptions = isResumeMode
    ? RESUME_CATEGORY_OPTIONS
    : getSubjectCategoryOptions(selectedStreamName);

  const handleStart = async () => {
    if (!hasEnoughQuestions) return;
    if (!isResumeMode && !form.stream) return;
    if (isResumeMode && !form.resumeId) return;

    setStarting(true);
    try {
      const payload = isResumeMode
        ? {
            interviewType: 'resume',
            resumeId: form.resumeId,
            category: form.category,
            difficulty: form.difficulty,
            mode: form.mode,
            questionCount: form.questionCount,
          }
        : {
            interviewType: 'subject',
            stream: form.stream,
            subject: form.subject !== 'all' ? form.subject : undefined,
            topic: form.topic || undefined,
            category: form.category,
            difficulty: form.difficulty,
            mode: form.mode,
            questionCount: form.questionCount,
          };

      const { data } = await interviewApi.start(payload);

      const interview = data.interview;
      const targetRoute =
        interview.mode === 'mcq'
          ? `/interview/mcq/${interview.id}`
          : `/interview/text/${interview.id}`;

      navigate(targetRoute);
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to start interview session.'));
    } finally {
      setStarting(false);
    }
  };

  return (
    <DashboardLayout
      title="Interview Setup"
      subtitle="Configure a Subject-Based or Resume-Based mock interview session"
    >
      <div className="setup-grid">
        <div
          className="dash-white-card"
          style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}
        >
          {/* Interview Type Switcher */}
          <div>
            <div className="setup-section-title">1. Interview Type</div>
            <div className="setup-choice-group">
              {INTERVIEW_TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`setup-choice-btn ${
                    form.interviewType === opt.value ? 'is-selected' : ''
                  }`}
                  onClick={() => updateField('interviewType', opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {isResumeMode ? (
            <div>
              <div className="setup-section-title">2. Select Uploaded Resume *</div>
              {loadingResumes ? (
                <p style={{ color: 'var(--dash-text-muted)', fontSize: '0.9rem' }}>
                  Loading your resume library...
                </p>
              ) : resumes.length === 0 ? (
                <div
                  className="setup-availability-box setup-availability-warn"
                  style={{ marginTop: 4 }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <FileText size={19} style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <div style={{ fontWeight: 600, marginBottom: 6 }}>
                        No uploaded resume found in your library
                      </div>
                      <p style={{ marginBottom: 12, fontSize: '0.88rem', color: 'inherit' }}>
                        Upload a PDF, DOC, or DOCX resume first so INTERVEXA can
                        extract your skills and select relevant questions.
                      </p>
                      <Link to="/resume" className="admin-primary-btn">
                        <Upload size={15} aria-hidden="true" />
                        <span>Go to Resume Management</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <select
                    id="setup-resume"
                    className="admin-select"
                    aria-label="Select uploaded resume"
                    value={form.resumeId}
                    onChange={(e) => updateField('resumeId', e.target.value)}
                  >
                    {resumes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.originalName} ({r.extension.toUpperCase().replace('.', '')}
                        {r.isActive ? ' • Active' : ''})
                      </option>
                    ))}
                  </select>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 8,
                      marginTop: 10,
                      fontSize: '0.84rem',
                      color: 'var(--dash-text-muted)',
                    }}
                  >
                    <span>
                      Active resume is selected automatically by default.
                    </span>
                    <Link
                      to="/resume"
                      style={{ color: '#c4b5fd', fontWeight: 600 }}
                    >
                      Manage Resumes
                    </Link>
                  </div>

                  {!checkingAvailability &&
                    !availability.error &&
                    availability.detectedSkills.length > 0 && (
                      <div
                        style={{
                          marginTop: 14,
                          padding: '12px 14px',
                          borderRadius: '12px',
                          background: 'rgba(124, 58, 237, 0.08)',
                          border: '1px solid var(--dash-border-accent)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            color: '#ddd6fe',
                            marginBottom: 8,
                          }}
                        >
                          <Sparkles size={14} aria-hidden="true" />
                          <span>
                            Extracted Resume Skills &amp; Technologies (
                            {availability.detectedSkills.length})
                          </span>
                        </div>
                        <div className="dash-skills-wrap" style={{ marginTop: 0 }}>
                          {availability.detectedSkills.slice(0, 14).map((skill) => (
                            <span key={skill} className="dash-skill-tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                </>
              )}
            </div>
          ) : (
            <>
              <div className="admin-form-grid-2">
                <div className="admin-form-field">
                  <label htmlFor="setup-stream">2. Select Stream *</label>
                  <select
                    id="setup-stream"
                    className="admin-select"
                    value={form.stream}
                    disabled={loadingStreams}
                    onChange={(e) => updateField('stream', e.target.value)}
                  >
                    {loadingStreams ? (
                      <option value="">Loading streams...</option>
                    ) : (
                      streams.map((s) => (
                        <option key={s._id} value={s._id}>
                          {s.name}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div className="admin-form-field">
                  <label htmlFor="setup-subject">3. Select Subject *</label>
                  <select
                    id="setup-subject"
                    className="admin-select"
                    value={form.subject}
                    disabled={!form.stream}
                    onChange={(e) => updateField('subject', e.target.value)}
                  >
                    <option value="all">All Subjects in Stream</option>
                    {subjects.map((subj) => (
                      <option key={subj._id} value={subj._id}>
                        {subj.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="admin-form-field">
                <label htmlFor="setup-topic">4. Topic (Optional)</label>
                <select
                  id="setup-topic"
                  className="admin-select"
                  value={form.topic}
                  disabled={!form.subject || form.subject === 'all'}
                  onChange={(e) => updateField('topic', e.target.value)}
                >
                  <option value="">
                    {form.subject === 'all'
                      ? 'Select a specific subject to filter by topic'
                      : 'All Topics in Subject'}
                  </option>
                  {topics.map((t) => (
                    <option key={t._id} value={t._id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div>
            <div className="setup-section-title">
              {isResumeMode ? '3. Interview Category' : '5. Interview Category'}
            </div>
            <div className="setup-choice-group">
              {categoryOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`setup-choice-btn ${
                    form.category === opt.value ? 'is-selected' : ''
                  }`}
                  onClick={() => updateField('category', opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="setup-section-title">
              {isResumeMode ? '4. Difficulty Level' : '6. Difficulty Level'}
            </div>
            <div className="setup-choice-group">
              {DIFFICULTY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`setup-choice-btn ${
                    form.difficulty === opt.value ? 'is-selected' : ''
                  }`}
                  onClick={() => updateField('difficulty', opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="admin-form-grid-2">
            <div>
              <div className="setup-section-title">
                {isResumeMode ? '5. Interview Mode' : '7. Interview Mode'}
              </div>
              <div className="setup-choice-group">
                {MODE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`setup-choice-btn ${
                      form.mode === opt.value ? 'is-selected' : ''
                    }`}
                    onClick={() => updateField('mode', opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="setup-section-title">
                {isResumeMode ? '6. Number of Questions' : '8. Number of Questions'}
              </div>
              <div className="setup-choice-group">
                {COUNT_OPTIONS.map((count) => (
                  <button
                    key={count}
                    type="button"
                    className={`setup-choice-btn ${
                      form.questionCount === count ? 'is-selected' : ''
                    }`}
                    onClick={() => updateField('questionCount', count)}
                  >
                    {count} Questions
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Summary & Start Panel */}
        <div className="dash-white-card">
          <h2 style={{ fontSize: '1.2rem' }}>Session Summary</h2>

          <div className="setup-summary-list">
            <div className="setup-summary-row">
              <span>Interview Type</span>
              <strong>
                {isResumeMode ? 'Resume-Based' : 'Subject-Based'}
              </strong>
            </div>

            {isResumeMode ? (
              <>
                <div className="setup-summary-row">
                  <span>Selected Resume</span>
                  <strong>{selectedResume?.originalName || 'None uploaded'}</strong>
                </div>
                <div className="setup-summary-row">
                  <span>Matched Questions</span>
                  <strong>
                    {checkingAvailability
                      ? 'Analyzing...'
                      : `${availability.previewMatchedCount} resume-matched${
                          availability.previewFallbackCount > 0
                            ? ` + ${availability.previewFallbackCount} related fallback`
                            : ''
                        }`}
                  </strong>
                </div>
              </>
            ) : (
              <>
                <div className="setup-summary-row">
                  <span>Stream</span>
                  <strong>{selectedStreamName || '—'}</strong>
                </div>
                <div className="setup-summary-row">
                  <span>Subject</span>
                  <strong>{selectedSubjectName}</strong>
                </div>
                <div className="setup-summary-row">
                  <span>Topic</span>
                  <strong>{selectedTopicName}</strong>
                </div>
              </>
            )}

            <div className="setup-summary-row">
              <span>Category</span>
              <strong>
                {getCategoryDisplayLabel(
                  form.category,
                  isResumeMode ? '' : selectedStreamName
                )}
              </strong>
            </div>
            <div className="setup-summary-row">
              <span>Difficulty</span>
              <strong style={{ textTransform: 'capitalize' }}>
                {form.difficulty}
              </strong>
            </div>
            <div className="setup-summary-row">
              <span>Mode</span>
              <strong style={{ textTransform: 'uppercase' }}>{form.mode}</strong>
            </div>
            <div className="setup-summary-row">
              <span>Questions</span>
              <strong>{form.questionCount}</strong>
            </div>
            <div className="setup-summary-row">
              <span>Time Limit</span>
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Clock size={15} aria-hidden="true" />
                {estimatedMinutes} minutes
              </strong>
            </div>
          </div>

          {isResumeMode && !loadingResumes && resumes.length === 0 ? (
            <div className="setup-availability-box setup-availability-warn">
              Upload a resume in Resume Management before starting a Resume-Based
              interview.
            </div>
          ) : checkingAvailability ? (
            <div
              className="setup-availability-box"
              style={{
                background: 'rgba(255, 255, 255, 0.035)',
                border: '1px solid var(--dash-border)',
              }}
            >
              {isResumeMode
                ? 'Extracting resume text and matching question bank...'
                : 'Checking question bank availability...'}
            </div>
          ) : hasEnoughQuestions ? (
            <div className="setup-availability-box setup-availability-ok">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  {isResumeMode ? (
                    <>
                      Resume analyzed cleanly.{' '}
                      <strong>{availability.previewMatchedCount}</strong> of{' '}
                      <strong>{form.questionCount}</strong> questions directly
                      match your resume
                      {availability.previewFallbackCount > 0
                        ? ` (${availability.previewFallbackCount} related fallback question${
                            availability.previewFallbackCount === 1 ? '' : 's'
                          } included from the question bank).`
                        : '.'}
                    </>
                  ) : (
                    <>
                      <strong>{availability.count}</strong> matching active
                      question
                      {availability.count === 1 ? '' : 's'} ready. You can start
                      your {form.questionCount}-question session now.
                    </>
                  )}
                </span>
              </div>
            </div>
          ) : (
            <div className="setup-availability-box setup-availability-warn">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  {availability.error ||
                    `Only ${availability.count ?? 0} matching question${
                      availability.count === 1 ? '' : 's'
                    } available, but ${
                      form.questionCount
                    } requested. Try an option below or adjust filters manually.`}
                </span>
              </div>
              {!isResumeMode && availability.suggestions?.length > 0 && (
                <div className="setup-suggestion-list">
                  {availability.suggestions.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      className="setup-suggestion-btn"
                      onClick={() => applySuggestedPatch(s.patch)}
                    >
                      {s.label} ({s.availableCount} ready)
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            className="admin-primary-btn"
            style={{ width: '100%', marginTop: '18px', padding: '13px 18px' }}
            disabled={!hasEnoughQuestions || checkingAvailability || starting}
            onClick={handleStart}
          >
            <Play size={17} aria-hidden="true" />
            <span>
              {starting
                ? 'Starting Interview...'
                : isResumeMode
                ? 'Start Resume-Based Interview'
                : 'Start Interview'}
            </span>
            {!starting && <ArrowRight size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
