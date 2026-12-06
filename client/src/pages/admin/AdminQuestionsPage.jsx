import { useEffect, useState } from 'react';
import { Edit2, Eye, Plus, Power, Search, Trash2, X } from 'lucide-react';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { Modal } from '../../components/admin/Modal';
import { Pagination } from '../../components/admin/Pagination';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useToast } from '../../context/useToast';
import { adminApi, getApiErrorMessage } from '../../services/api';

const createEmptyQuestionForm = (defaults = {}) => ({
  type: 'mcq',
  category: 'technical',
  difficulty: 'medium',
  stream: defaults.stream || '',
  subject: defaults.subject || '',
  topic: defaults.topic || '',
  questionText: '',
  options: ['', '', '', ''],
  correctAnswerIndex: 0,
  referenceAnswer: '',
  marks: 1,
  isActive: true,
});

export function AdminQuestionsPage() {
  const { showSuccess, showError } = useToast();

  const [streams, setStreams] = useState([]);
  const [filterSubjects, setFilterSubjects] = useState([]);
  const [filterTopics, setFilterTopics] = useState([]);

  const [modalSubjects, setModalSubjects] = useState([]);
  const [modalTopics, setModalTopics] = useState([]);

  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loadedKey, setLoadedKey] = useState('');

  const [filters, setFilters] = useState({
    search: '',
    stream: '',
    subject: '',
    topic: '',
    type: '',
    category: '',
    difficulty: '',
    isActive: '',
  });
  const [page, setPage] = useState(1);
  const [refreshTick, setRefreshTick] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(() => createEmptyQuestionForm());
  const [saving, setSaving] = useState(false);

  const [previewItem, setPreviewItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const queryKey = JSON.stringify({ filters, page, refreshTick });
  const loading = loadedKey !== queryKey;

  useEffect(() => {
    let active = true;
    adminApi
      .getStreams({ limit: 100 })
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
    adminApi
      .getSubjects({ stream: filters.stream, limit: 100 })
      .then(({ data }) => {
        if (active) setFilterSubjects(data.items || []);
      })
      .catch(() => {
        if (active) setFilterSubjects([]);
      });
    return () => {
      active = false;
    };
  }, [filters.stream]);

  useEffect(() => {
    if (!filters.subject) return undefined;
    let active = true;
    adminApi
      .getTopics({ subject: filters.subject, limit: 100 })
      .then(({ data }) => {
        if (active) setFilterTopics(data.items || []);
      })
      .catch(() => {
        if (active) setFilterTopics([]);
      });
    return () => {
      active = false;
    };
  }, [filters.subject]);

  useEffect(() => {
    if (!form.stream) return undefined;
    let active = true;
    adminApi
      .getSubjects({ stream: form.stream, limit: 100 })
      .then(({ data }) => {
        if (active) setModalSubjects(data.items || []);
      })
      .catch(() => {
        if (active) setModalSubjects([]);
      });
    return () => {
      active = false;
    };
  }, [form.stream]);

  useEffect(() => {
    if (!form.subject) return undefined;
    let active = true;
    adminApi
      .getTopics({ subject: form.subject, limit: 100 })
      .then(({ data }) => {
        if (active) setModalTopics(data.items || []);
      })
      .catch(() => {
        if (active) setModalTopics([]);
      });
    return () => {
      active = false;
    };
  }, [form.subject]);

  useEffect(() => {
    let active = true;

    adminApi
      .getQuestions({
        stream: filters.stream || undefined,
        subject: filters.subject || undefined,
        topic: filters.topic || undefined,
        type: filters.type || undefined,
        category: filters.category || undefined,
        difficulty: filters.difficulty || undefined,
        isActive: filters.isActive || undefined,
        search: filters.search.trim() || undefined,
        page,
        limit: 15,
      })
      .then(({ data }) => {
        if (!active) return;
        setItems(data.items || []);
        setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
      })
      .catch((err) => {
        if (active) showError(getApiErrorMessage(err, 'Failed to load questions.'));
      })
      .finally(() => {
        if (active) setLoadedKey(queryKey);
      });

    return () => {
      active = false;
    };
  }, [filters, page, refreshTick, queryKey, showError]);

  const reload = () => setRefreshTick((t) => t + 1);

  const updateFilter = (field, value) => {
    if (field === 'stream') {
      if (!value) setFilterSubjects([]);
      setFilterTopics([]);
    } else if (field === 'subject' && !value) {
      setFilterTopics([]);
    }

    setPage(1);
    setFilters((prev) => {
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

  const openCreateModal = () => {
    const initialStream = filters.stream || streams[0]?._id || '';
    const initialSubject = filters.subject || '';
    if (initialStream !== form.stream) setModalSubjects([]);
    if (initialSubject !== form.subject) setModalTopics([]);
    setEditingItem(null);
    setForm(
      createEmptyQuestionForm({
        stream: initialStream,
        subject: filters.subject || '',
        topic: filters.topic || '',
      })
    );
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    const nextStream = item.stream?._id || '';
    const nextSubject = item.subject?._id || '';
    if (nextStream !== form.stream) setModalSubjects([]);
    if (nextSubject !== form.subject) setModalTopics([]);
    setEditingItem(item);
    const opts =
      item.options && item.options.length >= 2
        ? item.options
        : ['', '', '', ''];
    const matchIdx = Math.max(0, opts.indexOf(item.correctAnswer));

    setForm({
      type: item.type || 'mcq',
      category: item.category || 'technical',
      difficulty: item.difficulty || 'medium',
      stream: item.stream?._id || '',
      subject: item.subject?._id || '',
      topic: item.topic?._id || '',
      questionText: item.questionText || '',
      options: opts,
      correctAnswerIndex: matchIdx,
      referenceAnswer: item.referenceAnswer || '',
      marks: item.marks || (item.type === 'text' ? 5 : 1),
      isActive: Boolean(item.isActive),
    });
    setModalOpen(true);
  };

  const handleOptionChange = (index, value) => {
    setForm((prev) => {
      const nextOptions = [...prev.options];
      nextOptions[index] = value;
      return { ...prev, options: nextOptions };
    });
  };

  const handleAddOption = () => {
    if (form.options.length >= 6) return;
    setForm((prev) => ({ ...prev, options: [...prev.options, ''] }));
  };

  const handleRemoveOption = (index) => {
    if (form.options.length <= 2) return;
    setForm((prev) => {
      const nextOptions = prev.options.filter((_, idx) => idx !== index);
      const nextCorrect =
        prev.correctAnswerIndex >= nextOptions.length
          ? 0
          : prev.correctAnswerIndex === index
          ? 0
          : prev.correctAnswerIndex > index
          ? prev.correctAnswerIndex - 1
          : prev.correctAnswerIndex;
      return {
        ...prev,
        options: nextOptions,
        correctAnswerIndex: nextCorrect,
      };
    });
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (!form.stream || !form.subject || !form.topic) {
      showError('Please select stream, subject, and topic.');
      return;
    }
    if (form.questionText.trim().length < 8) {
      showError('Question text must be at least 8 characters.');
      return;
    }

    const payload = {
      type: form.type,
      category: form.category,
      difficulty: form.difficulty,
      stream: form.stream,
      subject: form.subject,
      topic: form.topic,
      questionText: form.questionText.trim(),
      marks: Number(form.marks) || 1,
      isActive: form.isActive,
    };

    if (form.type === 'mcq') {
      const cleanOptions = form.options.map((o) => o.trim()).filter(Boolean);
      const chosenRaw = form.options[form.correctAnswerIndex]?.trim();
      if (cleanOptions.length < 2) {
        showError('MCQ questions require at least 2 non-empty options.');
        return;
      }
      if (new Set(cleanOptions).size !== cleanOptions.length) {
        showError('MCQ options must all be distinct.');
        return;
      }
      if (!chosenRaw || !cleanOptions.includes(chosenRaw)) {
        showError('Select a non-empty option as the correct answer.');
        return;
      }
      payload.options = cleanOptions;
      payload.correctAnswer = chosenRaw;
      payload.referenceAnswer = '';
    } else {
      if (form.referenceAnswer.trim().length < 5) {
        showError('Text questions require a reference answer (min 5 chars).');
        return;
      }
      payload.options = [];
      payload.correctAnswer = '';
      payload.referenceAnswer = form.referenceAnswer.trim();
    }

    setSaving(true);
    try {
      if (editingItem) {
        await adminApi.updateQuestion(editingItem._id, payload);
        showSuccess('Question updated successfully.');
      } else {
        await adminApi.createQuestion(payload);
        showSuccess('Question added to the bank.');
      }
      setModalOpen(false);
      reload();
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to save question.'));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (item) => {
    try {
      await adminApi.toggleQuestionStatus(item._id, !item.isActive);
      showSuccess(
        `Question ${!item.isActive ? 'activated' : 'deactivated'}.`
      );
      reload();
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to update question status.'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminApi.deleteQuestion(deleteTarget._id);
      showSuccess('Question deleted successfully.');
      setDeleteTarget(null);
      if (items.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        reload();
      }
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to delete question.'));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout
      title="Question Bank"
      subtitle="Curate MCQ and text interview questions across streams, subjects, and topics"
    >
      <div className="dash-white-card">
        <div className="admin-toolbar">
          <div className="admin-filters">
            <div className="admin-search-wrap">
              <Search size={16} className="admin-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="admin-input admin-input-search"
                placeholder="Search question text..."
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
              />
            </div>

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
              {filterSubjects.map((subj) => (
                <option key={subj._id} value={subj._id}>
                  {subj.name}
                </option>
              ))}
            </select>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by topic"
              value={filters.topic}
              disabled={!filters.subject}
              onChange={(e) => updateFilter('topic', e.target.value)}
            >
              <option value="">
                {filters.subject ? 'All Topics' : 'Subject First'}
              </option>
              {filterTopics.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.name}
                </option>
              ))}
            </select>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by question type"
              value={filters.type}
              onChange={(e) => updateFilter('type', e.target.value)}
            >
              <option value="">All Types</option>
              <option value="mcq">MCQ</option>
              <option value="text">Text</option>
            </select>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by category"
              value={filters.category}
              onChange={(e) => updateFilter('category', e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="technical">Technical</option>
              <option value="hr">HR</option>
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
            </select>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by status"
              value={filters.isActive}
              onChange={(e) => updateFilter('isActive', e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="true">Active Only</option>
              <option value="false">Inactive Only</option>
            </select>
          </div>

          <button
            type="button"
            className="admin-primary-btn"
            onClick={openCreateModal}
          >
            <Plus size={17} aria-hidden="true" />
            <span>Add Question</span>
          </button>
        </div>

        <div className="admin-table-wrap" style={{ marginTop: '18px' }}>
          {loading ? (
            <div className="admin-empty-state">Loading questions...</div>
          ) : items.length === 0 ? (
            <div className="admin-empty-state">
              <h3>No questions matched</h3>
              <p>Try widening your filters or add a new question.</p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Question</th>
                  <th>Subject / Topic</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Difficulty</th>
                  <th>Marks</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div
                        className="admin-cell-title"
                        style={{ maxWidth: '340px' }}
                      >
                        {item.questionText}
                      </div>
                      <div className="admin-cell-sub">
                        {item.stream?.name || '—'}
                      </div>
                    </td>
                    <td>
                      <div className="admin-cell-title">
                        {item.subject?.name || '—'}
                      </div>
                      <div className="admin-cell-sub">
                        {item.topic?.name || '—'}
                      </div>
                    </td>
                    <td>
                      <span className="pill pill-indigo">
                        {item.type?.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <span
                        className="pill pill-purple"
                        style={{ textTransform: 'uppercase' }}
                      >
                        {item.category}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`pill pill-${item.difficulty}`}
                        style={{ textTransform: 'capitalize' }}
                      >
                        {item.difficulty}
                      </span>
                    </td>
                    <td>{item.marks}</td>
                    <td>
                      <span
                        className={`pill ${
                          item.isActive ? 'pill-active' : 'pill-inactive'
                        }`}
                      >
                        {item.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="admin-actions-cell">
                        <button
                          type="button"
                          className="icon-action-btn"
                          title="View question details"
                          aria-label="View question"
                          onClick={() => setPreviewItem(item)}
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-action-btn"
                          title="Edit question"
                          aria-label="Edit question"
                          onClick={() => openEditModal(item)}
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          type="button"
                          className={`icon-action-btn ${
                            item.isActive ? 'toggle-on' : ''
                          }`}
                          title={item.isActive ? 'Deactivate' : 'Activate'}
                          aria-label="Toggle question status"
                          onClick={() => handleToggleStatus(item)}
                        >
                          <Power size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-action-btn danger"
                          title="Delete question"
                          aria-label="Delete question"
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
          )}
        </div>

        <Pagination pagination={pagination} onPageChange={setPage} />
      </div>

      {/* Add / Edit Question Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Question' : 'Add New Question'}
        closeDisabled={saving}
      >
        <form onSubmit={handleSave}>
          <div className="modal-body">
            <div className="admin-form-grid-3">
              <div className="admin-form-field">
                <label htmlFor="q-type">Type *</label>
                <select
                  id="q-type"
                  className="admin-select"
                  value={form.type}
                  onChange={(e) => {
                    const nextType = e.target.value;
                    setForm((p) => ({
                      ...p,
                      type: nextType,
                      marks: nextType === 'text' ? 5 : 1,
                    }));
                  }}
                >
                  <option value="mcq">MCQ</option>
                  <option value="text">Text</option>
                </select>
              </div>

              <div className="admin-form-field">
                <label htmlFor="q-category">Category *</label>
                <select
                  id="q-category"
                  className="admin-select"
                  value={form.category}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, category: e.target.value }))
                  }
                >
                  <option value="technical">Technical</option>
                  <option value="hr">HR</option>
                </select>
              </div>

              <div className="admin-form-field">
                <label htmlFor="q-difficulty">Difficulty *</label>
                <select
                  id="q-difficulty"
                  className="admin-select"
                  value={form.difficulty}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, difficulty: e.target.value }))
                  }
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="admin-form-grid-3">
              <div className="admin-form-field">
                <label htmlFor="q-stream">Stream *</label>
                <select
                  id="q-stream"
                  className="admin-select"
                  value={form.stream}
                  onChange={(e) => {
                    const nextStream = e.target.value;
                    if (!nextStream) setModalSubjects([]);
                    setModalTopics([]);
                    setForm((p) => ({
                      ...p,
                      stream: nextStream,
                      subject: '',
                      topic: '',
                    }));
                  }}
                  required
                >
                  <option value="">Select stream</option>
                  {streams.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin-form-field">
                <label htmlFor="q-subject">Subject *</label>
                <select
                  id="q-subject"
                  className="admin-select"
                  value={form.subject}
                  disabled={!form.stream}
                  onChange={(e) => {
                    const nextSubj = e.target.value;
                    if (!nextSubj) setModalTopics([]);
                    setForm((p) => ({
                      ...p,
                      subject: nextSubj,
                      topic: '',
                    }));
                  }}
                  required
                >
                  <option value="">Select subject</option>
                  {modalSubjects.map((subj) => (
                    <option key={subj._id} value={subj._id}>
                      {subj.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin-form-field">
                <label htmlFor="q-topic">Topic *</label>
                <select
                  id="q-topic"
                  className="admin-select"
                  value={form.topic}
                  disabled={!form.subject}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, topic: e.target.value }))
                  }
                  required
                >
                  <option value="">Select topic</option>
                  {modalTopics.map((t) => (
                    <option key={t._id} value={t._id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="admin-form-field">
              <label htmlFor="q-text">Question Prompt *</label>
              <textarea
                id="q-text"
                className="admin-textarea"
                placeholder="Write a clear, specific interview or MCQ question..."
                value={form.questionText}
                onChange={(e) =>
                  setForm((p) => ({ ...p, questionText: e.target.value }))
                }
                required
              />
            </div>

            {form.type === 'mcq' ? (
              <div className="admin-form-field">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <label>Options (select radio for correct answer) *</label>
                  {form.options.length < 6 && (
                    <button
                      type="button"
                      className="admin-secondary-btn"
                      style={{ padding: '4px 10px', fontSize: '0.8rem' }}
                      onClick={handleAddOption}
                    >
                      + Add Option
                    </button>
                  )}
                </div>

                {form.options.map((opt, idx) => (
                  <div key={idx} className="admin-option-row">
                    <input
                      type="radio"
                      name="correctAnswerIndex"
                      aria-label={`Mark option ${idx + 1} as correct`}
                      checked={form.correctAnswerIndex === idx}
                      onChange={() =>
                        setForm((p) => ({ ...p, correctAnswerIndex: idx }))
                      }
                    />
                    <input
                      type="text"
                      className="admin-input"
                      placeholder={`Option ${idx + 1}`}
                      value={opt}
                      onChange={(e) => handleOptionChange(idx, e.target.value)}
                      required={idx < 2}
                    />
                    {form.options.length > 2 && (
                      <button
                        type="button"
                        className="icon-action-btn danger"
                        aria-label={`Remove option ${idx + 1}`}
                        onClick={() => handleRemoveOption(idx)}
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="admin-form-field">
                <label htmlFor="q-ref">Reference Answer *</label>
                <textarea
                  id="q-ref"
                  className="admin-textarea"
                  placeholder="Provide an ideal reference answer or evaluation rubric..."
                  value={form.referenceAnswer}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, referenceAnswer: e.target.value }))
                  }
                  required
                />
              </div>
            )}

            <div className="admin-form-grid-2">
              <div className="admin-form-field">
                <label htmlFor="q-marks">Marks *</label>
                <input
                  id="q-marks"
                  type="number"
                  min="1"
                  max="100"
                  className="admin-input"
                  value={form.marks}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, marks: e.target.value }))
                  }
                  required
                />
              </div>

              <div
                className="admin-form-field"
                style={{ justifyContent: 'flex-end' }}
              >
                <label className="admin-checkbox-row">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, isActive: e.target.checked }))
                    }
                  />
                  <span>Active in question bank</span>
                </label>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="admin-secondary-btn"
              onClick={() => setModalOpen(false)}
              disabled={saving}
            >
              Cancel
            </button>
            <button type="submit" className="admin-primary-btn" disabled={saving}>
              {saving ? 'Saving...' : editingItem ? 'Save Changes' : 'Create Question'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Preview Question Modal */}
      <Modal
        isOpen={Boolean(previewItem)}
        onClose={() => setPreviewItem(null)}
        title="Question Details"
      >
        {previewItem && (
          <div className="modal-body">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="pill pill-indigo">
                {previewItem.type?.toUpperCase()}
              </span>
              <span
                className="pill pill-purple"
                style={{ textTransform: 'uppercase' }}
              >
                {previewItem.category}
              </span>
              <span
                className={`pill pill-${previewItem.difficulty}`}
                style={{ textTransform: 'capitalize' }}
              >
                {previewItem.difficulty}
              </span>
              <span className="pill pill-inactive">
                {previewItem.marks} {previewItem.marks === 1 ? 'mark' : 'marks'}
              </span>
            </div>

            <p style={{ fontSize: '0.86rem', color: 'var(--dash-text-muted)' }}>
              {previewItem.stream?.name} &rarr; {previewItem.subject?.name}{' '}
              &rarr; {previewItem.topic?.name}
            </p>

            <div>
              <strong style={{ display: 'block', marginBottom: '6px' }}>
                Question
              </strong>
              <p style={{ color: 'var(--dash-text-primary)', lineHeight: 1.6 }}>
                {previewItem.questionText}
              </p>
            </div>

            {previewItem.type === 'mcq' ? (
              <div>
                <strong style={{ display: 'block', marginBottom: '8px' }}>
                  Options
                </strong>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  {previewItem.options?.map((opt, idx) => {
                    const isCorrect = opt === previewItem.correctAnswer;
                    return (
                      <li
                        key={idx}
                        style={{
                          padding: '9px 12px',
                          borderRadius: '8px',
                          border: isCorrect
                            ? '1px solid rgba(34, 197, 94, 0.45)'
                            : '1px solid var(--dash-border)',
                          background: isCorrect
                            ? 'rgba(34, 197, 94, 0.14)'
                            : 'rgba(255, 255, 255, 0.04)',
                          color: isCorrect ? '#86efac' : 'var(--dash-text-primary)',
                          fontWeight: isCorrect ? 600 : 400,
                        }}
                      >
                        {opt} {isCorrect ? '✓ (Correct)' : ''}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <div>
                <strong style={{ display: 'block', marginBottom: '6px' }}>
                  Reference Answer
                </strong>
                <p
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--dash-border)',
                    color: 'var(--dash-text-primary)',
                    lineHeight: 1.6,
                  }}
                >
                  {previewItem.referenceAnswer}
                </p>
              </div>
            )}
          </div>
        )}
        <div className="modal-footer">
          <button
            type="button"
            className="admin-secondary-btn"
            onClick={() => setPreviewItem(null)}
          >
            Close
          </button>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        isLoading={deleting}
        title="Delete Question"
        message="Are you sure you want to permanently delete this question from the question bank?"
      />
    </DashboardLayout>
  );
}
