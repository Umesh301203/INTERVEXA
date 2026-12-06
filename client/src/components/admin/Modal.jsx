import { useEffect } from 'react';
import { X } from 'lucide-react';

export function Modal({
  isOpen,
  onClose,
  title,
  size = 'md',
  closeDisabled = false,
  children,
}) {
  useEffect(() => {
    if (!isOpen || closeDisabled) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, closeDisabled, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(event) => {
        if (!closeDisabled && event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={`modal-panel ${size === 'sm' ? 'modal-panel-sm' : ''}`}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close modal"
            disabled={closeDisabled}
            onClick={() => !closeDisabled && onClose()}
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
