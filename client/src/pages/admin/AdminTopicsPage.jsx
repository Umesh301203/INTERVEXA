import { useEffect, useState } from 'react';
import { Edit2, Plus, Power, Search, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { Modal } from '../../components/admin/Modal';
import { Pagination } from '../../components/admin/Pagination';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useToast } from '../../context/useToast';
import { adminApi, getApiErrorMessage } from '../../services/api';

const EMPTY_FORM = {
  stream: '',
  subject: '',
  name: '',
  description: '',
  isActive: true,
};

export function AdminTopicsPage() {
  const { showSuccess, showError } = useToast();

  const [streams, setStreams] = useState([]);
  const [filterSubjects, setFilterSubjects] = useState([]);
  const [modalSubjects, setModalSubjects] = useState([]);

  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loadedKey, setLoadedKey] = useState('');

  const [search, setSearch] = useState('');
  const [streamFilter, setStreamFilter] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [refreshTick, setRefreshTick] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const queryKey = JSON.stringify({
    streamFilter,
    subjectFilter,
    search,
    statusFilter,
    page,
    refreshTick,
  });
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
    if (!streamFilter) return undefined;
    let active = true;
    adminApi
      .getSubjects({ stream: streamFilter, limit: 100 })
      .then(({ data }) => {
        if (active) setFilterSubjects(data.items || []);
      })
      .catch(() => {
        if (active) setFilterSubjects([]);
      });
    return () => {
      active = false;
    };
  }, [streamFilter]);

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
    let active = true;
    adminApi
      .getTopics({
        stream: streamFilter || undefined,
        subject: subjectFilter || undefined,
        search: search.trim() || undefined,
        isActive: statusFilter || undefined,
        page,
        limit: 15,
      })
      .then(({ data }) => {
        if (!active) return;
        setItems(data.items || []);
        setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
      })
      .catch((err) => {
        if (active) showError(getApiErrorMessage(err, 'Failed to load topics.'));
      })
      .finally(() => {
        if (active) setLoadedKey(queryKey);
      });

    return () => {
      active = false;
    };
  }, [
    streamFilter,
    subjectFilter,
    search,
    statusFilter,
    page,
    refreshTick,
    queryKey,
    showError,
  ]);

  const reload = () => setRefreshTick((t) => t + 1);

  const openCreateModal = () => {
    const initialStream = streamFilter || streams[0]?._id || '';
    if (initialStream !== form.stream) setModalSubjects([]);
    setEditingItem(null);
    setForm({
      ...EMPTY_FORM,
      stream: initialStream,
      subject: subjectFilter || '',
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    const nextStream = item.stream?._id || '';
    if (nextStream !== form.stream) setModalSubjects([]);
    setEditingItem(item);
    setForm({
      stream: item.stream?._id || '',
      subject: item.subject?._id || '',
      name: item.name || '',
      description: item.description || '',
      isActive: Boolean(item.isActive),
    });
    setModalOpen(true);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!form.subject) {
      showError('Please select a stream and subject.');
      return;
    }
    if (!form.name.trim() || form.name.trim().length < 2) {
      showError('Topic name must be at least 2 characters.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        subject: form.subject,
        name: form.name.trim(),
        description: form.description.trim(),
        isActive: form.isActive,
      };
      if (editingItem) {
        await adminApi.updateTopic(editingItem._id, payload);
        showSuccess('Topic updated successfully.');
      } else {
        await adminApi.createTopic(payload);
        showSuccess('Topic created successfully.');
      }
      setModalOpen(false);
      reload();
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to save topic.'));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (item) => {
    try {
      await adminApi.toggleTopicStatus(item._id, !item.isActive);
      showSuccess(
        `Topic "${item.name}" ${!item.isActive ? 'activated' : 'deactivated'}.`
      );
      reload();
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to update topic status.'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminApi.deleteTopic(deleteTarget._id);
      showSuccess('Topic deleted successfully.');
      setDeleteTarget(null);
      if (items.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        reload();
      }
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to delete topic.'));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout
      title="Topic Management"
      subtitle="Organize subject topics and protect question dependencies"
    >
      <div className="dash-white-card">
        <div className="admin-toolbar">
          <div className="admin-filters">
            <div className="admin-search-wrap">
              <Search size={16} className="admin-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="admin-input admin-input-search"
                placeholder="Search topics..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by stream"
              value={streamFilter}
              onChange={(e) => {
                const nextStream = e.target.value;
                if (!nextStream) setFilterSubjects([]);
                setStreamFilter(nextStream);
                setSubjectFilter('');
                setPage(1);
              }}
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
              value={subjectFilter}
              disabled={!streamFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="">
                {streamFilter ? 'All Subjects' : 'Select Stream First'}
              </option>
              {filterSubjects.map((subj) => (
                <option key={subj._id} value={subj._id}>
                  {subj.name}
                </option>
              ))}
            </select>

            <select
              className="admin-select admin-select-compact"
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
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
            <span>Add Topic</span>
          </button>
        </div>

        <div className="admin-table-wrap" style={{ marginTop: '18px' }}>
          {loading ? (
            <div className="admin-empty-state">Loading topics...</div>
          ) : items.length === 0 ? (
            <div className="admin-empty-state">
              <h3>No topics found</h3>
              <p>Try adjusting your filters or create a new topic.</p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Topic</th>
                  <th>Subject</th>
                  <th>Stream</th>
                  <th>Questions</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div className="admin-cell-title">{item.name}</div>
                      {item.description && (
                        <div className="admin-cell-sub">{item.description}</div>
                      )}
                    </td>
                    <td>
                      <span className="pill pill-purple">
                        {item.subject?.name || '—'}
                      </span>
                    </td>
                    <td>{item.stream?.name || '—'}</td>
                    <td>{item.questionCount ?? 0}</td>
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
                          title="Edit topic"
                          aria-label={`Edit ${item.name}`}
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
                          aria-label={`${
                            item.isActive ? 'Deactivate' : 'Activate'
                          } ${item.name}`}
                          onClick={() => handleToggleStatus(item)}
                        >
                          <Power size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-action-btn danger"
                          title="Delete topic"
                          aria-label={`Delete ${item.name}`}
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

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Topic' : 'Add Topic'}
        closeDisabled={saving}
      >
        <form onSubmit={handleSave}>
          <div className="modal-body">
            <div className="admin-form-grid-2">
              <div className="admin-form-field">
                <label htmlFor="topic-stream">Stream *</label>
                <select
                  id="topic-stream"
                  className="admin-select"
                  value={form.stream}
                  onChange={(e) => {
                    const nextStream = e.target.value;
                    if (!nextStream) setModalSubjects([]);
                    setForm((p) => ({
                      ...p,
                      stream: nextStream,
                      subject: '',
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
                <label htmlFor="topic-subject">Subject *</label>
                <select
                  id="topic-subject"
                  className="admin-select"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, subject: e.target.value }))
                  }
                  disabled={!form.stream}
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
            </div>

            <div className="admin-form-field">
              <label htmlFor="topic-name">Topic Name *</label>
              <input
                id="topic-name"
                className="admin-input"
                placeholder="e.g., Trees & Heaps"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                required
              />
            </div>

            <div className="admin-form-field">
              <label htmlFor="topic-desc">Description</label>
              <textarea
                id="topic-desc"
                className="admin-textarea"
                placeholder="Brief summary of concepts..."
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
              />
            </div>

            <label className="admin-checkbox-row">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) =>
                  setForm((p) => ({ ...p, isActive: e.target.checked }))
                }
              />
              <span>Active (visible to students)</span>
            </label>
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
              {saving ? 'Saving...' : editingItem ? 'Save Changes' : 'Create Topic'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        isLoading={deleting}
        title="Delete Topic"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? Deletion is blocked if questions depend on it.`}
      />
    </DashboardLayout>
  );
}
