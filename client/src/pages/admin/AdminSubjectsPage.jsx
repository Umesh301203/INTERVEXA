import { useEffect, useState } from 'react';
import { Edit2, Plus, Power, Search, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { Modal } from '../../components/admin/Modal';
import { Pagination } from '../../components/admin/Pagination';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { useToast } from '../../context/useToast';
import { adminApi, getApiErrorMessage } from '../../services/api';

const EMPTY_FORM = { name: '', description: '', stream: '', isActive: true };

export function AdminSubjectsPage() {
  const { showSuccess, showError } = useToast();

  const [streams, setStreams] = useState([]);
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loadedKey, setLoadedKey] = useState('');

  const [search, setSearch] = useState('');
  const [streamFilter, setStreamFilter] = useState('');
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
    let active = true;

    adminApi
      .getSubjects({
        stream: streamFilter || undefined,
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
        if (active) showError(getApiErrorMessage(err, 'Failed to load subjects.'));
      })
      .finally(() => {
        if (active) setLoadedKey(queryKey);
      });

    return () => {
      active = false;
    };
  }, [streamFilter, search, statusFilter, page, refreshTick, queryKey, showError]);

  const reload = () => setRefreshTick((t) => t + 1);

  const openCreateModal = () => {
    setEditingItem(null);
    setForm({
      ...EMPTY_FORM,
      stream: streamFilter || streams[0]?._id || '',
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setForm({
      name: item.name || '',
      description: item.description || '',
      stream: item.stream?._id || '',
      isActive: Boolean(item.isActive),
    });
    setModalOpen(true);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || form.name.trim().length < 2) {
      showError('Subject name must be at least 2 characters.');
      return;
    }
    if (!form.stream) {
      showError('Please select a parent stream.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        stream: form.stream,
        isActive: form.isActive,
      };
      if (editingItem) {
        await adminApi.updateSubject(editingItem._id, payload);
        showSuccess('Subject updated successfully.');
      } else {
        await adminApi.createSubject(payload);
        showSuccess('Subject created successfully.');
      }
      setModalOpen(false);
      reload();
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to save subject.'));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (item) => {
    try {
      await adminApi.toggleSubjectStatus(item._id, !item.isActive);
      showSuccess(
        `Subject "${item.name}" ${!item.isActive ? 'activated' : 'deactivated'}.`
      );
      reload();
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to update subject status.'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminApi.deleteSubject(deleteTarget._id);
      showSuccess('Subject deleted successfully.');
      setDeleteTarget(null);
      if (items.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        reload();
      }
    } catch (err) {
      showError(getApiErrorMessage(err, 'Unable to delete subject.'));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout
      title="Subject Management"
      subtitle="Organize subjects under each stream and manage availability"
    >
      <div className="dash-white-card">
        <div className="admin-toolbar">
          <div className="admin-filters">
            <div className="admin-search-wrap">
              <Search size={16} className="admin-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="admin-input admin-input-search"
                placeholder="Search subjects..."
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
                setStreamFilter(e.target.value);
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
              aria-label="Filter by subject status"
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
            <span>Add Subject</span>
          </button>
        </div>

        <div className="admin-table-wrap" style={{ marginTop: '18px' }}>
          {loading ? (
            <div className="admin-empty-state">Loading subjects...</div>
          ) : items.length === 0 ? (
            <div className="admin-empty-state">
              <h3>No subjects found</h3>
              <p>Try clearing your filters or create a new subject.</p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Stream</th>
                  <th>Topics</th>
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
                      <span className="pill pill-indigo">
                        {item.stream?.name || '—'}
                      </span>
                    </td>
                    <td>{item.topicCount ?? 0}</td>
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
                          title="Edit subject"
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
                          title="Delete subject"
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
        title={editingItem ? 'Edit Subject' : 'Add Subject'}
        closeDisabled={saving}
      >
        <form onSubmit={handleSave}>
          <div className="modal-body">
            <div className="admin-form-field">
              <label htmlFor="subject-stream">Stream *</label>
              <select
                id="subject-stream"
                className="admin-select"
                value={form.stream}
                onChange={(e) =>
                  setForm((p) => ({ ...p, stream: e.target.value }))
                }
                required
              >
                <option value="">Select a stream</option>
                {streams.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-form-field">
              <label htmlFor="subject-name">Subject Name *</label>
              <input
                id="subject-name"
                className="admin-input"
                placeholder="e.g., Data Structures"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                required
              />
            </div>

            <div className="admin-form-field">
              <label htmlFor="subject-desc">Description</label>
              <textarea
                id="subject-desc"
                className="admin-textarea"
                placeholder="Topics and core skills covered..."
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
              {saving ? 'Saving...' : editingItem ? 'Save Changes' : 'Create Subject'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        isLoading={deleting}
        title="Delete Subject"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? Deletion is blocked if topics or questions depend on it.`}
      />
    </DashboardLayout>
  );
}
