import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Info,
  PlayCircle,
  TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  HorizontalBarList,
  ScoreTrendChart,
} from '../../components/dashboard/DashboardCharts';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { getApiErrorMessage, studentApi } from '../../services/api';
import './StudentPages.css';

export function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    studentApi
      .getAnalytics()
      .then(({ data }) => {
        if (active) setAnalytics(data.analytics);
      })
      .catch((err) => {
        if (active) {
          setError(getApiErrorMessage(err, 'Unable to load performance analytics.'));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <DashboardLayout
      title="Performance Analytics"
      subtitle="Insights calculated from your actual completed interview sessions"
    >
      {loading && (
        <div className="dash-white-card">
          <p>Calculating performance analytics...</p>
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

      {!loading && !error && analytics && analytics.totalCompleted === 0 && (
        <div className="dash-white-card">
          <div className="admin-empty-state">
            <h3>No Completed Interviews Yet</h3>
            <p style={{ marginBottom: 16 }}>
              Analytics are computed strictly from completed mock interviews.
              Complete your first session to unlock score trends, subject
              averages, and difficulty breakdowns.
            </p>
            <Link to="/interview/setup" className="admin-primary-btn">
              <PlayCircle size={17} aria-hidden="true" />
              <span>Start Mock Interview</span>
            </Link>
          </div>
        </div>
      )}

      {!loading && !error && analytics && analytics.totalCompleted > 0 && (
        <>
          <div className="dash-stats-4">
            <div className="dash-white-card">
              <div className="dash-stat-label">Completed Interviews</div>
              <div className="dash-stat-value">{analytics.totalCompleted}</div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Overall Average</div>
              <div className="dash-stat-value" style={{ color: '#4f46e5' }}>
                {analytics.overallAverageScore}%
              </div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Best Score</div>
              <div className="dash-stat-value" style={{ color: '#16a34a' }}>
                {analytics.bestScore}%
              </div>
            </div>

            <div className="dash-white-card">
              <div className="dash-stat-label">Score Improvement</div>
              <div
                className="dash-stat-value"
                style={{
                  color:
                    !analytics.hasEnoughDataForTrend
                      ? 'var(--dash-text-muted)'
                      : analytics.improvementDelta >= 0
                      ? '#4ade80'
                      : '#f87171',
                }}
              >
                {analytics.hasEnoughDataForTrend
                  ? `${analytics.improvementDelta >= 0 ? '+' : ''}${
                      analytics.improvementDelta
                    }%`
                  : 'Need 3+'}
              </div>
            </div>
          </div>

          {/* Trend Banner */}
          <div
            className="dash-white-card"
            style={{
              background: analytics.hasEnoughDataForTrend
                ? 'rgba(255, 255, 255, 0.035)'
                : 'rgba(251, 191, 36, 0.08)',
              borderColor: analytics.hasEnoughDataForTrend
                ? 'var(--dash-border)'
                : 'rgba(251, 191, 36, 0.3)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
            }}
          >
            {analytics.hasEnoughDataForTrend ? (
              <TrendingUp size={20} color="#4f46e5" style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <Info size={20} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong style={{ display: 'block', marginBottom: 4 }}>
                {analytics.hasEnoughDataForTrend
                  ? 'Performance Trend Summary'
                  : 'Insufficient Data for Long-Term Trend'}
              </strong>
              <p style={{ fontSize: '0.92rem' }}>{analytics.trendMessage}</p>
            </div>
          </div>

          {/* Trend Chart + Mode Comparison */}
          <div className="dash-two-col">
            <div className="dash-white-card">
              <h2 style={{ fontSize: '1.15rem' }}>Recent Performance Trend</h2>
              <p style={{ fontSize: '0.86rem' }}>
                Chronological score progression across completed sessions
              </p>
              <ScoreTrendChart series={analytics.trendSeries} />
            </div>

            <div className="dash-white-card">
              <h2 style={{ fontSize: '1.15rem', marginBottom: 4 }}>
                MCQ vs Text Performance
              </h2>
              <p style={{ fontSize: '0.86rem', marginBottom: 14 }}>
                Compare objective MCQ accuracy against written Text responses
              </p>

              <HorizontalBarList
                items={[
                  analytics.modeComparison.mcq.attempts > 0
                    ? {
                        label: 'MCQ Interviews',
                        value: analytics.modeComparison.mcq.averageScore,
                        sub: `${analytics.modeComparison.mcq.attempts} completed${
                          analytics.modeComparison.mcq.accuracyRate !== null
                            ? ` • ${analytics.modeComparison.mcq.accuracyRate}% Q-accuracy`
                            : ''
                        }`,
                        color: 'linear-gradient(90deg, #4f46e5 0%, #6366f1 100%)',
                      }
                    : null,
                  analytics.modeComparison.text.attempts > 0
                    ? {
                        label: 'Text Interviews (Rule-Based)',
                        value: analytics.modeComparison.text.averageScore,
                        sub: `${analytics.modeComparison.text.attempts} completed`,
                        color: 'linear-gradient(90deg, #7c3aed 0%, #a855f7 100%)',
                      }
                    : null,
                ].filter(Boolean)}
              />

              <h3 style={{ fontSize: '1rem', marginTop: 22, marginBottom: 4 }}>
                Difficulty-Wise Performance
              </h3>
              <HorizontalBarList
                items={analytics.difficultyPerformance
                  .filter((d) => d.attempts > 0)
                  .map((d) => ({
                    label:
                      d.difficulty.charAt(0).toUpperCase() +
                      d.difficulty.slice(1),
                    value: d.averageScore,
                    sub: `${d.attempts} ${
                      d.attempts === 1 ? 'attempt' : 'attempts'
                    }`,
                  }))}
              />
            </div>
          </div>

          {/* Subject Breakdown + Strengths / Weaknesses */}
          <div className="dash-equal-col">
            <div className="dash-white-card">
              <h2 style={{ fontSize: '1.15rem' }}>
                Subject-Wise Average Performance
              </h2>
              <HorizontalBarList
                items={analytics.subjectPerformance.map((s) => ({
                  label: s.subjectName,
                  value: s.averageScore,
                  sub: `${s.attempts} ${
                    s.attempts === 1 ? 'attempt' : 'attempts'
                  } • Best ${s.bestScore}%`,
                }))}
              />
            </div>

            <div className="dash-white-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <h3
                  style={{
                    fontSize: '1.05rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <Award size={18} color="#16a34a" aria-hidden="true" />
                  <span>Strong Subjects (&ge; 70%)</span>
                </h3>
                {analytics.strongSubjects.length === 0 ? (
                  <p style={{ fontSize: '0.88rem' }}>
                    Keep practicing to push subject averages to 70% or higher.
                  </p>
                ) : (
                  <div className="concept-chips">
                    {analytics.strongSubjects.map((s) => (
                      <span key={s.subjectName} className="pill pill-active">
                        {s.subjectName} ({s.averageScore}%)
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ paddingTop: 14, borderTop: '1px solid #eef2f6' }}>
                <h3
                  style={{
                    fontSize: '1.05rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <AlertTriangle size={18} color="#d97706" aria-hidden="true" />
                  <span>Subjects Needing Improvement (&lt; 70%)</span>
                </h3>
                {analytics.needsImprovementSubjects.length === 0 ? (
                  <p style={{ fontSize: '0.88rem' }}>
                    All attempted subjects currently average 70% or above.
                  </p>
                ) : (
                  <div className="concept-chips">
                    {analytics.needsImprovementSubjects.map((s) => (
                      <span key={s.subjectName} className="pill pill-medium">
                        {s.subjectName} ({s.averageScore}%)
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
