import { useState } from 'react';
import { resolveMediaUrl } from '../../services/api';
import './UserAvatar.css';

const getInitials = (name) => {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

export function UserAvatar({
  name = '',
  src = '',
  size = 'md',
  alt = '',
  className = '',
}) {
  const [failedSrc, setFailedSrc] = useState('');
  const resolvedSrc = resolveMediaUrl(src);
  const showImage = Boolean(resolvedSrc) && failedSrc !== resolvedSrc;
  const initials = getInitials(name);

  return (
    <span
      className={`user-avatar user-avatar--${size} ${className}`.trim()}
      aria-label={alt || `${name || 'User'} avatar`}
    >
      {showImage ? (
        <img
          key={resolvedSrc}
          src={resolvedSrc}
          alt={alt || `${name || 'User'} profile picture`}
          className="user-avatar-img"
          onError={() => setFailedSrc(resolvedSrc)}
        />
      ) : (
        <span className="user-avatar-initials" aria-hidden="true">
          {initials}
        </span>
      )}
    </span>
  );
}
