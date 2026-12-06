import { useEffect, useState } from 'react';
import { ArrowUpDown, Eye, Play, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Pagination } from '../../components/admin/Pagination';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useToast } from '../../context/useToast';
import {
  catalogApi,
  getApiErrorMessage,
  interviewApi,
} from '../../services/api';
import { getCategoryDisplayLabel } from '../../utils/streamLabels';

const formatDateTime = (iso) => {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
};

export function InterviewHistoryPage() {
  const { showError } = useToast();

  const [streams, setStreams] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loadedKey, setLoadedKey] = useState('');

  const [filters, setFilters] = useState({
    search: '',
    interviewType: '',
    stream: '',
    subject: '',
    mode: '',
    difficulty: '',
    status: '',
    sortBy: 'date',
    sortOrder: 'desc',
  });
  const [page, setPage] = useState(1);

  const queryKey = JSON.stringify({ filters, page });
  const loading = loadedKey !== queryKey;

  useEffect(() => {
    let active = true;
    catalogApi
      .getStreams()
      .then(({ data }) => {
        if (active) setStreams(data.items || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!filters.stream) return undefined;
    let active = true;
    catalogApi
      .getSubjects({ stream: filters.stream })
      .then(({ data }) => {
        if (active) setSubjects(data.items || []);
      })
      .catch(() => {
        if (active) setSubjects([]);
      });
    return () => {
      active = false;
    };
  }, [filters.stream]);

  useEffect(() => {
    let active = true;
    interviewApi
      .getHistory({
        search: filters.search.trim() || undefined,
        interviewType: filters.interviewType || undefined,
        stream: filters.stream || undefined,
        subject: filters.subject || undefined,
        mode: filters.mode || undefined,
        difficulty: filters.difficulty || undefined,
        status: filters.status || undefined,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
        page,
        limit: 10,
      })
      .then(({ data }) => {
        if (!active) return;
        setItems(data.items || []);
        setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
      })
      .catch((err) => {
        if (active) {
          showError(getApiErrorMessage(err, 'Failed to load interview history.'));
        }
      })
      .finally(() => {
        if (active) setLoadedKey(queryKey);
      });

    return () => {
      active = false;
    };
  }, [filters, page, queryKey, showError]);

  const updateFilter = (field, value) => {
    if (field === 'stream' && !value) {
      setSubjects([]);
    }
    setPage(1);
    setFilters((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'stream') next.subject = '';
      return next;
    });
  };

  return (
    <DashboardLayout
      title="Interview History"
      subtitle="Review all your previous mock interview attempts and detailed evaluations"
    >
      <div className="dash-white-card">
        <div className="admin-toolbar">
          <div className="admin-filters">
            <div className="admin-search-wrap">
              <Search size={16} className="admin-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="admin-input admin-input-search"
                placeholder="Search stream, subject, or resume..."
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
              />
            </div>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by interview type"
              value={filters.interviewType}
              onChange={(e) => updateFilter('interviewType', e.target.value)}
            >
              <option value="">All Types</option>
              <option value="subject">Subject-Based</option>
              <option value="resume">Resume-Based</option>
            </select>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by stream"
              value={filters.stream}
              onChange={(e) => updateFilter('stream', e.target.value)}
            >
              <option value="">All Streams</option>
              {streams.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by subject"
              value={filters.subject}
              disabled={!filters.stream}
              onChange={(e) => updateFilter('subject', e.target.value)}
            >
              <option value="">
                {filters.stream ? 'All Subjects' : 'Stream First'}
              </option>
              {filters.stream && (
                <option value="all">Stream-Wide (Mixed)</option>
              )}
              {subjects.map((subj) => (
                <option key={subj._id} value={subj._id}>
                  {subj.name}
                </option>
              ))}
            </select>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by mode"
              value={filters.mode}
              onChange={(e) => updateFilter('mode', e.target.value)}
            >
              <option value="">All Modes</option>
              <option value="mcq">MCQ</option>
              <option value="text">Text</option>
            </select>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by difficulty"
              value={filters.difficulty}
              onChange={(e) => updateFilter('difficulty', e.target.value)}
            >
              <option value="">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
              <option value="mixed">Mixed</option>
            </select>

            <select
              className="admin-select admin-select-compact"
              aria-label="Sort interviews"
              value={`${filters.sortBy}:${filters.sortOrder}`}
              onChange={(e) => {
                const [sortBy, sortOrder] = e.target.value.split(':');
                setPage(1);
                setFilters((prev) => ({ ...prev, sortBy, sortOrder }));
              }}
            >
              <option value="date:desc">Newest First</option>
              <option value="date:asc">Oldest First</option>
              <option value="score:desc">Highest Score</option>
              <option value="score:asc">Lowest Score</option>
            </select>
          </div>

          <Link to="/interview/setup" className="admin-primary-btn">
            <Play size={16} aria-hidden="true" />
            <span>New Interview</span>
          </Link>
        </div>

        <div className="admin-table-wrap" style={{ marginTop: 18 }}>
          {loading ? (
            <div className="admin-empty-state">Loading interview history...</div>
          ) : items.length === 0 ? (
            <div className="admin-empty-state">
              <h3>No interview attempts found</h3>
              <p style={{ marginBottom: 14 }}>
                {filters.search ||
                filters.stream ||
                filters.mode ||
                filters.difficulty
                  ? 'No attempts matched your current filters. Try clearing them.'
                  : 'Start your first mock interview to build your performance history.'}
              </p>
              <Link to="/interview/setup" className="admin-primary-btn">
                Start Mock Interview
              </Link>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Stream &amp; Subject</th>
                  <th>Category</th>
                  <th>Difficulty</th>
                  <th>Mode</th>
                  <th>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      Score <ArrowUpDown size={12} aria-hidden="true" />
                    </span>
                  </th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td style={{ whiteSpace: 'nowrap', fontSize: '0.84rem' }}>
                      {formatDateTime(item.completedAt || item.startedAt || item.createdAt)}
                    </td>
                    <td>
                      <div className="admin-cell-title">
                        {item.interviewType === 'resume'
                          ? `Resume-Based: ${item.resumeName || 'Uploaded Resume'}`
                          : item.subject?.name || 'All Subjects (Mixed)'}
                      </div>
                      <div className="admin-cell-sub">
                        {item.interviewType === 'resume' ? (
                          <span className="pill pill-purple" style={{ marginTop: 3 }}>
                            Resume-Based
                          </span>
                        ) : (
                          <>
                            {item.stream?.name || '—'}
                            {item.topic?.name ? ` • ${item.topic.name}` : ''}
                          </>
                        )}
                      </div>
                    </td>
                    <td>
                      {getCategoryDisplayLabel(item.category, item.stream?.name)}
                    </td>
                    <td>
                      <span
                        className={`pill ${
                          item.difficulty === 'mixed'
                            ? 'pill-inactive'
                            : `pill-${item.difficulty}`
                        }`}
                        style={{ textTransform: 'capitalize' }}
                      >
                        {item.difficulty}
                      </span>
                    </td>
                    <td>
                      <span className="pill pill-indigo">
                        {item.mode?.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      {item.status === 'completed' ? (
                        <div>
                          <strong>{item.percentage}%</strong>
                          <div className="admin-cell-sub">
                            {item.obtainedMarks} / {item.totalMarks} marks
                          </div>
                        </div>
                      ) : (
                        '—'
                      )}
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
                        className="admin-secondary-btn"
                        style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>
                          {item.status === 'completed' ? 'View Result' : 'Continue'}
                        </span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>
    </DashboardLayout>
  );
}
