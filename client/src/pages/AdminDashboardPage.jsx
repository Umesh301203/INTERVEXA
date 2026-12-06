import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  FileQuestion,
  FolderTree,
  Layers,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { adminApi, getApiErrorMessage } from '../services/api';

export function AdminDashboardPage() {
  const [summaryData, setSummaryData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    adminApi
      .getSummary()
      .then(({ data }) => {
        if (active) setSummaryData(data);
      })
      .catch((err) => {
        if (active) setError(getApiErrorMessage(err, 'Unable to load admin summary.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const stats = summaryData?.summary || {};

  return (
    <DashboardLayout
      title="Admin Overview"
      subtitle="Manage streams, subjects, topics, and the INTERVEXA question bank"
    >
      {loading && (
        <div className="dash-white-card">
          <p>Loading platform statistics...</p>
        </div>
      )}

      {error && (
        <div
          className="dash-white-card"
          style={{ borderColor: '#fca5a5', background: '#fef2f2' }}
          role="alert"
        >
          <p style={{ color: '#b91c1c', fontWeight: 600 }}>{error}</p>
        </div>
      )}

      {!loading && !error && summaryData && (
        <>
          <div className="dash-stats-4">
            <div className="dash-white-card">
              <div className="dash-stat-label">Streams</div>
              <div className="dash-stat-value">{stats.streamCount ?? 0}</div>
              <div className="dash-stat-sub">
                {stats.activeStreamCount ?? 0} active
              </div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Subjects</div>
              <div className="dash-stat-value" style={{ color: '#4f46e5' }}>
                {stats.subjectCount ?? 0}
              </div>
              <div className="dash-stat-sub">
                {stats.activeSubjectCount ?? 0} active
              </div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Topics</div>
              <div className="dash-stat-value" style={{ color: '#6366f1' }}>
                {stats.topicCount ?? 0}
              </div>
              <div className="dash-stat-sub">
                {stats.activeTopicCount ?? 0} active
              </div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Questions</div>
              <div className="dash-stat-value" style={{ color: '#7c3aed' }}>
                {stats.questionCount ?? 0}
              </div>
              <div className="dash-stat-sub">
                {stats.mcqCount ?? 0} MCQ &bull; {stats.textCount ?? 0} Text
              </div>
            </div>
          </div>

          <div className="dash-cards-grid">
            <div className="dash-white-card">
              <div className="dash-stat-label">Total Accounts</div>
              <div className="dash-stat-value">{stats.totalUsers ?? 0}</div>
              <div className="dash-stat-sub">
                {stats.studentCount ?? 0} students &bull; {stats.adminCount ?? 0} admins
              </div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Difficulty Distribution</div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginTop: '14px',
                }}
              >
                <span className="pill pill-easy">
                  Easy: {stats.difficultyBreakdown?.easy ?? 0}
                </span>
                <span className="pill pill-medium">
                  Medium: {stats.difficultyBreakdown?.medium ?? 0}
                </span>
                <span className="pill pill-hard">
                  Hard: {stats.difficultyBreakdown?.hard ?? 0}
                </span>
              </div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Active Admin Session</div>
              <p style={{ marginTop: '10px', fontSize: '0.94rem' }}>
                <strong>{summaryData.admin?.name}</strong>
              </p>
              <p style={{ fontSize: '0.86rem', marginTop: '4px' }}>
                {summaryData.admin?.email}
              </p>
            </div>
          </div>

          <div className="dash-quick-links">
            <Link to="/admin/streams" className="dash-quick-card">
              <Layers size={22} color="#6366f1" aria-hidden="true" />
              <h3>Manage Streams</h3>
              <p style={{ fontSize: '0.86rem' }}>
                Add, edit, or toggle the 45 academic &amp; career streams.
              </p>
              <span style={{ color: '#4f46e5', fontWeight: 600, fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                Open Streams <ArrowRight size={15} />
              </span>
            </Link>

            <Link to="/admin/subjects" className="dash-quick-card">
              <BookOpen size={22} color="#6366f1" aria-hidden="true" />
              <h3>Manage Subjects</h3>
              <p style={{ fontSize: '0.86rem' }}>
                Organize stream subjects with dependency-safe controls.
              </p>
              <span style={{ color: '#4f46e5', fontWeight: 600, fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                Open Subjects <ArrowRight size={15} />
              </span>
            </Link>

            <Link to="/admin/topics" className="dash-quick-card">
              <FolderTree size={22} color="#6366f1" aria-hidden="true" />
              <h3>Manage Topics</h3>
              <p style={{ fontSize: '0.86rem' }}>
                Maintain granular subject topics for targeted practice.
              </p>
              <span style={{ color: '#4f46e5', fontWeight: 600, fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                Open Topics <ArrowRight size={15} />
              </span>
            </Link>

            <Link to="/admin/questions" className="dash-quick-card">
              <FileQuestion size={22} color="#7c3aed" aria-hidden="true" />
              <h3>Question Bank</h3>
              <p style={{ fontSize: '0.86rem' }}>
                Filter, author, and curate MCQ and text interview questions.
              </p>
              <span style={{ color: '#4f46e5', fontWeight: 600, fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                Open Question Bank <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
