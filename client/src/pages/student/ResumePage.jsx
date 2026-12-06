import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Globe,
  GraduationCap,
  Layers,
  ListChecks,
  MessageSquareText,
  Play,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Trash2,
  Upload,
  Wrench,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useToast } from '../../context/useToast';
import { getApiErrorMessage, resumeApi } from '../../services/api';
import './StudentPages.css';

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTS = ['.pdf', '.doc', '.docx'];

const formatFileSize = (bytes) => {
  if (!bytes) return '0 KB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const formatDate = (iso) => {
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

function SubjectIconBadge({ subjectName = '', streamName = '' }) {
  const text = `${subjectName} ${streamName}`.toLowerCase();
  if (/dbms|sql|database|mongo|data visualization/.test(text)) return <Database size={19} />;
  if (/web|react|ui\/ux|frontend|html/.test(text)) return <Globe size={19} />;
  if (/api|backend|node|express|enterprise/.test(text)) return <Server size={19} />;
  if (/cloud|docker|virtualization/.test(text)) return <Cloud size={19} />;
  if (/security|hacking|network/.test(text)) return <ShieldCheck size={19} />;
  if (/learning|ai|nlp|analytics|statistics|data science/.test(text)) return <BarChart3 size={19} />;
  if (/testing|debugging|software/.test(text)) return <ListChecks size={19} />;
  if (/java|python|c\+\+|c programming|structures|operating/.test(text)) return <Code2 size={19} />;
  return <BookOpen size={19} />;
}

const MAX_VISIBLE_MATCHED_SKILLS = 4;

function RecommendedInterviewCard({ rec, onStartInterview }) {
  const [showAllSkills, setShowAllSkills] = useState(false);
  const isStrong = rec.matchLabel === 'Strong Match';

  const skills = Array.isArray(rec.matchedSkills) ? rec.matchedSkills : [];
  const hasOverflow = skills.length > MAX_VISIBLE_MATCHED_SKILLS;
  const visibleSkills =
    hasOverflow && !showAllSkills
      ? skills.slice(0, MAX_VISIBLE_MATCHED_SKILLS)
      : skills;
  const hiddenCount = skills.length - MAX_VISIBLE_MATCHED_SKILLS;

  return (
    <article className="rec-subject-card">
      <div className="rec-card-body">
        <div className="rec-card-top">
          <div className="rec-subject-heading">
            <div className="rec-subject-icon" aria-hidden="true">
              <SubjectIconBadge
                subjectName={rec.subjectName}
                streamName={rec.streamName}
              />
            </div>
            <div className="rec-title-group">
              <h3 className="rec-subject-title">{rec.subjectName}</h3>
              <div className="rec-stream-meta">
                {rec.streamName}
                {rec.categories?.length > 0 &&
                  ` • ${rec.categories
                    .map((c) => (c === 'hr' ? 'HR' : 'Technical'))
                    .join(' & ')}`}
              </div>
            </div>
          </div>

          <span
            className={`rec-match-badge ${isStrong ? 'is-strong' : 'is-related'}`}
          >
            <span className="rec-match-dot" aria-hidden="true" />
            <span>{rec.matchLabel}</span>
          </span>
        </div>

        <div className="rec-matched-section">
          <div className="rec-matched-label">
            <Tag size={12} aria-hidden="true" />
            <span>Matched Skills</span>
          </div>
          <div className="resume-chip-row">
            {visibleSkills.map((skill) => (
              <span key={skill} className="resume-skill-chip rec-skill-chip">
                {skill}
              </span>
            ))}
            {hasOverflow && (
              <button
                type="button"
                className="rec-more-skills-btn"
                onClick={() => setShowAllSkills((v) => !v)}
              >
                {showAllSkills ? 'Show less' : `+${hiddenCount} more`}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="rec-stats-panel">
        <div className="rec-total-banner">
          <div className="rec-total-copy">
            <span className="rec-total-label">Total Available Questions</span>
            <span className="rec-total-sub">Active in question bank</span>
          </div>
          <span className="rec-total-num">{rec.totalCount}</span>
        </div>

        <div className="rec-split-counts">
          <div className="rec-count-box">
            <div className="rec-count-head">
              <ListChecks size={14} className="rec-count-icon" aria-hidden="true" />
              <span className="rec-count-num">{rec.mcqCount}</span>
            </div>
            <span className="rec-count-label">MCQ Questions</span>
          </div>
          <div className="rec-count-box">
            <div className="rec-count-head">
              <MessageSquareText size={14} className="rec-count-icon" aria-hidden="true" />
              <span className="rec-count-num">{rec.textCount}</span>
            </div>
            <span className="rec-count-label">Text Questions</span>
          </div>
        </div>

        <button
          type="button"
          className="admin-primary-btn rec-start-btn"
          onClick={() => onStartInterview(rec)}
        >
          <Play size={15} aria-hidden="true" />
          <span>Start Interview</span>
        </button>
      </div>
    </article>
  );
}

function SummaryChipBlock({ icon: Icon, title, items, wide = false }) {
  const IconComp = Icon;
  const list = Array.isArray(items) ? items : [];
  return (
    <div className={`resume-summary-block ${wide ? 'is-wide' : ''}`.trim()}>
      <div className="resume-summary-label">
        <IconComp size={15} aria-hidden="true" />
        <span>{title}</span>
      </div>
      {list.length > 0 ? (
        <div className="resume-chip-row">
          {list.map((item) => (
            <span key={item} className="resume-skill-chip">
              {item}
            </span>
          ))}
        </div>
      ) : (
        <span className="resume-not-mentioned">Not mentioned in your resume</span>
      )}
    </div>
  );
}

function SummaryListBlock({ icon: Icon, title, items, wide = false }) {
  const IconComp = Icon;
  const list = Array.isArray(items) ? items : [];
  return (
    <div className={`resume-summary-block ${wide ? 'is-wide' : ''}`.trim()}>
      <div className="resume-summary-label">
        <IconComp size={15} aria-hidden="true" />
        <span>{title}</span>
      </div>
      {list.length > 0 ? (
        <ul className="resume-entry-list">
          {list.map((entry, idx) => (
            <li key={`${title}-${idx}`}>{entry}</li>
          ))}
        </ul>
      ) : (
        <span className="resume-not-mentioned">Not mentioned in your resume</span>
      )}
    </div>
  );
}

export function ResumePage() {
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const replaceTargetIdRef = useRef(null);

  const [resumes, setResumes] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [refreshTick, setRefreshTick] = useState(0);
  const skipNextInsightsFetchRef = useRef(false);
  const [dragging, setDragging] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [fileError, setFileError] = useState('');

  const [insights, setInsights] = useState(null);
  const [loadingInsights, setLoadingInsights] = useState(true);
  const [insightsError, setInsightsError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadInsights = useCallback(async (resumeId = null) => {
    setLoadingInsights(true);
    setInsightsError('');
    try {
      const { data } = resumeId
        ? await resumeApi.getInsights(resumeId)
        : await resumeApi.getActiveInsights();
      setInsights(data);
    } catch (err) {
      setInsights(null);
      setInsightsError(
        getApiErrorMessage(
          err,
          'Unable to extract structured insights from this resume.'
        )
      );
    } finally {
      setLoadingInsights(false);
    }
  }, []);

  const triggerReload = useCallback((withInsights = true) => {
    skipNextInsightsFetchRef.current = !withInsights;
    setLoadingList(true);
    if (withInsights) {
      setLoadingInsights(true);
    }
    setRefreshTick((t) => t + 1);
  }, []);

  useEffect(() => {
    let active = true;
    const fetchInsightsAfterList = !skipNextInsightsFetchRef.current;
    skipNextInsightsFetchRef.current = false;

    resumeApi
      .list()
      .then(async ({ data }) => {
        if (!active) return;
        const list = data.items || [];
        setResumes(list);

        if (!fetchInsightsAfterList) return;

        if (list.length === 0) {
          setInsights({ hasResume: false, resume: null, summary: null, recommendations: [] });
          setInsightsError('');
          setLoadingInsights(false);
          return;
        }

        try {
          const { data: insData } = await resumeApi.getActiveInsights();
          if (active) {
            setInsights(insData);
            setInsightsError('');
          }
        } catch (err) {
          if (active) {
            setInsights(null);
            setInsightsError(
              getApiErrorMessage(
                err,
                'Unable to extract structured insights from this resume.'
              )
            );
          }
        } finally {
          if (active) setLoadingInsights(false);
        }
      })
      .catch((err) => {
        if (active) {
          showError(getApiErrorMessage(err, 'Unable to load resumes.'));
          setLoadingInsights(false);
        }
      })
      .finally(() => {
        if (active) setLoadingList(false);
      });

    return () => {
      active = false;
    };
  }, [refreshTick, showError]);

  const validateSelectedFile = (file) => {
    if (!file) return 'Please choose a file.';
    const lowerName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_EXTS.some((ext) => lowerName.endsWith(ext));
    if (!hasValidExt) {
      return 'Unsupported file type. Please upload a PDF, DOC, or DOCX resume.';
    }
    if (file.size > MAX_BYTES) {
      return 'File exceeds the maximum allowed size of 5 MB.';
    }
    return '';
  };

  const handleUploadFile = async (file) => {
    setFileError('');
    const validationError = validateSelectedFile(file);
    if (validationError) {
      replaceTargetIdRef.current = null;
      setFileError(validationError);
      return;
    }

    const replaceId = replaceTargetIdRef.current;
    replaceTargetIdRef.current = null;

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('setAsActive', 'true');
    if (replaceId) {
      formData.append('replaceResumeId', replaceId);
    }

    setUploading(true);
    setUploadProgress(0);
    try {
      const { data } = await resumeApi.upload(formData, (event) => {
        if (event.total) {
          setUploadProgress(Math.round((event.loaded / event.total) * 100));
        }
      });
      showSuccess(
        replaceId
          ? 'Resume replaced and analyzed successfully.'
          : 'Resume uploaded and analyzed successfully.'
      );
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (data?.insights) {
        setInsights(data.insights);
        setInsightsError('');
        setLoadingInsights(false);
        triggerReload(false);
      } else {
        triggerReload(true);
      }
    } catch (err) {
      const msg = getApiErrorMessage(
        err,
        'Unable to process this resume. Your previous active resume remains unchanged.'
      );
      setFileError(msg);
      showError(msg);
    } finally {
      setUploading(false);
    }
  };

  const handleReplaceActiveClick = () => {
    if (uploading) return;
    const active = resumes.find((r) => r.isActive) || resumes[0];
    replaceTargetIdRef.current = active?.id || null;
    fileInputRef.current?.click();
  };

  const handleSetActive = async (resume) => {
    try {
      await resumeApi.setActive(resume.id);
      showSuccess(`"${resume.originalName}" is now your active resume.`);
      triggerReload(true);
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to update active resume.'));
    }
  };

  const handleDownloadOrPreview = async (resume, preview = false) => {
    try {
      const response = await resumeApi.downloadBlob(resume.id, preview);
      const blob = new Blob([response.data], { type: resume.mimeType });
      const blobUrl = window.URL.createObjectURL(blob);

      if (preview && resume.extension === '.pdf') {
        const popup = window.open(blobUrl, '_blank', 'noopener,noreferrer');
        if (!popup) {
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = resume.originalName;
          document.body.appendChild(link);
          link.click();
          link.remove();
          showError('Popup was blocked by browser — downloaded resume PDF instead.');
        }
      } else {
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = resume.originalName;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }

      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 60000);
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to access resume file.'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await resumeApi.remove(deleteTarget.id);
      showSuccess('Resume deleted.');
      setDeleteTarget(null);
      setInsights(null);
      triggerReload(true);
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to delete resume.'));
    } finally {
      setDeleting(false);
    }
  };

  const handleStartRecommendedInterview = (rec) => {
    const preferredMode =
      rec.mcqCount >= 5 ? 'mcq' : rec.textCount >= 5 ? 'text' : 'mcq';
    const params = new URLSearchParams({
      interviewType: 'subject',
      stream: String(rec.streamId),
      subject: String(rec.subjectId),
      mode: preferredMode,
      category: 'mixed',
    });
    navigate(`/interview/setup?${params.toString()}`);
  };

  const activeResume =
    resumes.find((r) => r.isActive) || resumes[0] || insights?.resume || null;
  const hasResume = resumes.length > 0;
  const summary = insights?.summary || null;
  const recommendations = insights?.recommendations || [];

  return (
    <DashboardLayout
      title="Resume Insights & Recommendations"
      subtitle="Upload your resume to extract structured skills, inspect your summary, and launch matched interviews"
    >
      <div className="resume-page-stack">
        {/* 1. Upload / Replace Resume Card */}
        <section className="dash-white-card resume-card" aria-labelledby="resume-upload-heading">
          <div className="resume-section-header">
            <div>
              <h2 id="resume-upload-heading" className="resume-section-title">
                Upload or Replace Resume
              </h2>
              <p className="resume-section-desc">
                Supported formats: <strong>PDF, DOC, DOCX</strong> &bull; Maximum
                file size: <strong>5 MB</strong>. Stored privately for your account.
              </p>
            </div>
            {hasResume && (
              <div className="resume-header-actions">
                <button
                  type="button"
                  className="admin-secondary-btn"
                  onClick={handleReplaceActiveClick}
                  disabled={uploading}
                >
                  <RefreshCw size={15} aria-hidden="true" />
                  <span>Replace Active Resume</span>
                </button>
              </div>
            )}
          </div>

          <div
            className={`resume-dropzone ${dragging ? 'is-dragging' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => {
              if (!uploading) {
                replaceTargetIdRef.current = null;
                fileInputRef.current?.click();
              }
            }}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !uploading) {
                e.preventDefault();
                replaceTargetIdRef.current = null;
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              if (!uploading && e.dataTransfer.files?.[0]) {
                replaceTargetIdRef.current = null;
                handleUploadFile(e.dataTransfer.files[0]);
              }
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              style={{ display: 'none' }}
              onChange={(e) => {
                if (e.target.files?.[0]) handleUploadFile(e.target.files[0]);
              }}
            />

            <div className="resume-upload-icon-wrap" aria-hidden="true">
              <Upload size={24} />
            </div>
            <div className="resume-upload-title">
              {uploading
                ? `Uploading & analyzing resume... ${uploadProgress}%`
                : 'Click to browse or drag & drop your resume here'}
            </div>
            <div className="resume-upload-hint">
              Text-based PDF, DOC, or DOCX up to 5 MB
            </div>

            {uploading && (
              <div className="resume-progress-bar" style={{ maxWidth: 420, marginInline: 'auto' }}>
                <div
                  className="resume-progress-fill"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            )}
          </div>

          {activeResume && (
            <div className="resume-active-banner">
              <div className="resume-active-meta">
                <div className="resume-active-file-icon" aria-hidden="true">
                  <FileText size={19} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="resume-active-name">{activeResume.originalName}</div>
                  <div className="resume-active-sub">
                    <span className="pill pill-active">
                      <CheckCircle2 size={12} aria-hidden="true" />
                      Active Resume
                    </span>
                    <span>{activeResume.extension.replace('.', '').toUpperCase()}</span>
                    <span>&bull;</span>
                    <span>{formatFileSize(activeResume.sizeBytes)}</span>
                    <span>&bull;</span>
                    <span>Uploaded {formatDate(activeResume.createdAt)}</span>
                  </div>
                </div>
              </div>

              <div className="resume-header-actions">
                {activeResume.extension === '.pdf' && (
                  <button
                    type="button"
                    className="admin-secondary-btn"
                    onClick={() => handleDownloadOrPreview(activeResume, true)}
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                )}
                <button
                  type="button"
                  className="admin-secondary-btn"
                  onClick={() => handleDownloadOrPreview(activeResume, false)}
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  className="icon-action-btn danger"
                  title="Delete active resume"
                  aria-label={`Delete ${activeResume.originalName}`}
                  onClick={() => setDeleteTarget(activeResume)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          )}

          {fileError && (
            <div
              className="setup-alert-box is-danger"
              style={{ marginTop: 16 }}
              role="alert"
            >
              <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{fileError}</span>
            </div>
          )}
        </section>

        {/* No Resume Uploaded Empty State */}
        {!loadingList && !hasResume ? (
          <section className="dash-white-card resume-card resume-empty-card">
            <div className="resume-upload-icon-wrap" aria-hidden="true" style={{ marginBottom: 4 }}>
              <FileText size={24} />
            </div>
            <h2 className="resume-section-title" style={{ maxWidth: 520 }}>
              Upload your resume to discover personalized interview opportunities.
            </h2>
            <p className="resume-section-desc" style={{ marginTop: 0 }}>
              Once you upload a resume above, INTERVEXA will automatically:
            </p>
            <ul className="resume-empty-list">
              <li>Summarize technical skills, projects, and qualifications from your resume.</li>
              <li>Identify relevant interview subjects across the INTERVEXA question bank.</li>
              <li>Show available MCQ, Text, and Total interview questions based on matched skills.</li>
            </ul>
          </section>
        ) : (
          <>
            {/* 2. Resume Summary Section */}
            <section className="dash-white-card resume-card" aria-labelledby="resume-summary-heading">
              <div className="resume-section-header">
                <div>
                  <h2 id="resume-summary-heading" className="resume-section-title">
                    Resume Summary
                  </h2>
                  <p className="resume-section-desc">
                    {activeResume
                      ? `Structured insights extracted from ${activeResume.originalName}`
                      : 'Extracted structured details from your uploaded resume'}
                  </p>
                </div>
                {activeResume && (
                  <div className="resume-header-actions">
                    <button
                      type="button"
                      className="admin-secondary-btn"
                      onClick={() => loadInsights(activeResume.id)}
                      disabled={loadingInsights}
                    >
                      <RefreshCw size={14} aria-hidden="true" />
                      <span>Refresh</span>
                    </button>
                    <button
                      type="button"
                      className="admin-secondary-btn"
                      onClick={handleReplaceActiveClick}
                      disabled={uploading}
                    >
                      <Upload size={14} aria-hidden="true" />
                      <span>Replace Resume</span>
                    </button>
                  </div>
                )}
              </div>

              {loadingInsights ? (
                <div className="resume-skeleton-grid" aria-label="Loading resume summary">
                  <div className="resume-skeleton-box" />
                  <div className="resume-skeleton-box" />
                  <div className="resume-skeleton-box" />
                  <div className="resume-skeleton-box" />
                </div>
              ) : insightsError ? (
                <div className="setup-alert-box is-danger" role="alert">
                  <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: 4 }}>
                      Resume Text Extraction Failed
                    </div>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'inherit', lineHeight: 1.55 }}>
                      {insightsError}
                    </p>
                  </div>
                </div>
              ) : summary ? (
                <div className="resume-summary-grid">
                  <SummaryChipBlock
                    icon={Cpu}
                    title="Technical Skills"
                    items={summary.technicalSkills}
                    wide
                  />
                  <SummaryChipBlock
                    icon={Code2}
                    title="Programming Languages"
                    items={summary.programmingLanguages}
                  />
                  <SummaryChipBlock
                    icon={Layers}
                    title="Frameworks & Libraries"
                    items={summary.frameworksAndLibraries}
                  />
                  <SummaryChipBlock
                    icon={Database}
                    title="Databases"
                    items={summary.databases}
                  />
                  <SummaryChipBlock
                    icon={Wrench}
                    title="Tools & Technologies"
                    items={summary.toolsAndTechnologies}
                  />
                  <SummaryListBlock
                    icon={GraduationCap}
                    title="Education"
                    items={summary.education}
                  />
                  <SummaryListBlock
                    icon={FolderGit2}
                    title="Projects"
                    items={summary.projects}
                  />
                  <SummaryListBlock
                    icon={Briefcase}
                    title="Work Experience"
                    items={summary.workExperience}
                  />
                  <SummaryListBlock
                    icon={Award}
                    title="Certifications"
                    items={summary.certifications}
                  />
                </div>
              ) : null}
            </section>

            {/* 3. Recommended Interviews Based on Your Resume */}
            <section className="dash-white-card resume-card" aria-labelledby="resume-rec-heading">
              <div className="resume-section-header">
                <div>
                  <h2 id="resume-rec-heading" className="resume-section-title">
                    Recommended Interviews Based on Your Resume
                  </h2>
                  <p className="resume-section-desc">
                    Explore interview opportunities matched with the skills and
                    technologies mentioned in your resume.
                  </p>
                </div>
                {hasResume && !insightsError && (
                  <div className="resume-header-actions">
                    <Link
                      to="/interview/setup?interviewType=resume"
                      className="admin-secondary-btn"
                    >
                      <Sparkles size={15} aria-hidden="true" />
                      <span>Mixed Resume Interview</span>
                    </Link>
                  </div>
                )}
              </div>

              {loadingInsights ? (
                <div className="resume-skeleton-grid" aria-label="Loading recommendations">
                  <div className="resume-skeleton-box" />
                  <div className="resume-skeleton-box" />
                </div>
              ) : insightsError ? (
                <div className="admin-empty-state" style={{ padding: '24px 16px' }}>
                  <p style={{ lineHeight: 1.6 }}>
                    Upload a readable text-based PDF, DOC, or DOCX resume above to
                    generate subject recommendations from the question bank.
                  </p>
                </div>
              ) : recommendations.length === 0 ? (
                <div className="admin-empty-state" style={{ padding: '28px 18px' }}>
                  <Sparkles
                    size={24}
                    color="#a78bfa"
                    style={{ margin: '0 auto 10px' }}
                    aria-hidden="true"
                  />
                  <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>
                    No strong subject matches found yet
                  </h3>
                  <p style={{ maxWidth: 520, margin: '0 auto 16px', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    Your resume did not list enough recognized technical or domain
                    skills to strongly match specific subjects, or you can browse all
                    45 streams manually.
                  </p>
                  <Link to="/interview/setup" className="admin-primary-btn">
                    <Play size={15} aria-hidden="true" />
                    <span>Explore All Interview Streams</span>
                  </Link>
                </div>
              ) : (
                <div className="rec-cards-grid">
                  {recommendations.map((rec) => (
                    <RecommendedInterviewCard
                      key={rec.subjectId}
                      rec={rec}
                      onStartInterview={handleStartRecommendedInterview}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* 4. Manage Uploaded Resumes Table (kept for Set Active / Preview / Download / Delete; no count card) */}
        {hasResume && (
          <section className="dash-white-card resume-card resume-table-card" aria-labelledby="resume-library-heading">
            <div className="resume-section-header" style={{ marginBottom: 16 }}>
              <div>
                <h2 id="resume-library-heading" className="resume-section-title">
                  Uploaded Resume Files
                </h2>
                <p className="resume-section-desc">
                  Switch your active resume, preview PDFs, download files, or remove
                  old uploads.
                </p>
              </div>
            </div>

            {loadingList ? (
              <div className="admin-empty-state">Loading resumes...</div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Filename</th>
                      <th>Type</th>
                      <th>Size</th>
                      <th>Uploaded</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {resumes.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="admin-cell-title">{item.originalName}</div>
                        </td>
                        <td>
                          <span className="pill pill-indigo">
                            {item.extension.replace('.', '').toUpperCase()}
                          </span>
                        </td>
                        <td>{formatFileSize(item.sizeBytes)}</td>
                        <td>{formatDate(item.createdAt)}</td>
                        <td>
                          {item.isActive ? (
                            <span className="pill pill-active">
                              <CheckCircle2 size={13} aria-hidden="true" />
                              Active
                            </span>
                          ) : (
                            <span className="pill pill-inactive">Stored</span>
                          )}
                        </td>
                        <td>
                          <div className="admin-actions-cell">
                            {!item.isActive && (
                              <button
                                type="button"
                                className="icon-action-btn"
                                title="Mark as active resume"
                                aria-label={`Set ${item.originalName} as active`}
                                onClick={() => handleSetActive(item)}
                              >
                                <Star size={15} />
                              </button>
                            )}
                            {item.extension === '.pdf' && (
                              <button
                                type="button"
                                className="icon-action-btn"
                                title="Preview PDF"
                                aria-label={`Preview ${item.originalName}`}
                                onClick={() => handleDownloadOrPreview(item, true)}
                              >
                                <ExternalLink size={15} />
                              </button>
                            )}
                            <button
                              type="button"
                              className="icon-action-btn"
                              title="Download resume"
                              aria-label={`Download ${item.originalName}`}
                              onClick={() => handleDownloadOrPreview(item, false)}
                            >
                              <Download size={15} />
                            </button>
                            <button
                              type="button"
                              className="icon-action-btn danger"
                              title="Delete resume"
                              aria-label={`Delete ${item.originalName}`}
                              onClick={() => setDeleteTarget(item)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        isLoading={deleting}
        title="Delete Resume"
        message={`Are you sure you want to permanently delete "${deleteTarget?.originalName}"? This removes both the file and its extracted summary.`}
      />
    </DashboardLayout>
  );
}
