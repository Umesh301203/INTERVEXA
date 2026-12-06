import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './Input.css';

export function Input({
  label,
  error,
  helperText,
  icon = null,
  type = 'text',
  as = 'input',
  required = false,
  id,
  className = '',
  ...rest
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password' && as === 'input';
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;

  const ControlTag = as === 'textarea' ? 'textarea' : 'input';
  const controlClasses = [
    'field-control',
    as === 'textarea' ? 'field-textarea' : '',
    icon ? 'has-left-icon' : '',
    isPassword ? 'has-right-action' : '',
    error ? 'is-error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="field-group">
      {label && (
        <label htmlFor={inputId} className="field-label">
          {label}
          {required && <span className="field-required">*</span>}
        </label>
      )}

      <div className="field-control-wrap">
        {icon && as === 'input' && (
          <span className="field-icon" aria-hidden="true">
            {icon}
          </span>
        )}

        <ControlTag
          id={inputId}
          type={as === 'input' ? resolvedType : undefined}
          className={controlClasses}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...rest}
        />

        {isPassword && (
          <button
            type="button"
            className="field-toggle-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error ? (
        <span id={`${inputId}-error`} className="field-error" role="alert">
          {error}
        </span>
      ) : helperText ? (
        <span className="field-helper">{helperText}</span>
      ) : null}
    </div>
  );
}
