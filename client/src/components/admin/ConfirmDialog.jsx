import { Modal } from './Modal';

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Deletion',
  message,
  confirmLabel = 'Delete',
  isLoading = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      closeDisabled={isLoading}
    >
      <div className="modal-body">
        <p style={{ color: 'var(--dash-text-muted)', fontSize: '0.94rem', lineHeight: 1.6 }}>
          {message}
        </p>
      </div>
      <div className="modal-footer">
        <button
          type="button"
          className="admin-secondary-btn"
          onClick={onClose}
          disabled={isLoading}
        >
          Cancel
        </button>
        <button
          type="button"
          className="admin-danger-btn"
          onClick={onConfirm}
          disabled={isLoading}
        >
          {isLoading ? 'Deleting...' : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
