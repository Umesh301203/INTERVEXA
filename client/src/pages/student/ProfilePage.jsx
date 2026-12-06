import { useEffect, useRef, useState } from 'react';
import { Camera, Check, Compass, Save, Trash2, Upload, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { UserAvatar } from '../../components/ui/UserAvatar';
import { useAuth } from '../../context/useAuth';
import { useToast } from '../../context/useToast';
import { getApiErrorMessage, studentApi } from '../../services/api';
import './StudentPages.css';

const MAX_AVATAR_BYTES = 5 * 1024 * 1024;
const ALLOWED_AVATAR_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const ALLOWED_AVATAR_EXT_REGEX = /\.(jpe?g|png|webp)$/i;

const formatFileSize = (bytes) => {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export function ProfilePage() {
  const { user, isAdmin, refreshUser, updateUser } = useAuth();
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    role: '',
    education: '',
    stream: '',
    course: '',
    college: '',
    skillsText: '',
  });
  const [profilePicture, setProfilePicture] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [removingPhoto, setRemovingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [photoStatus, setPhotoStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  useEffect(() => {
    let active = true;
    studentApi
      .getProfile()
      .then(({ data }) => {
        if (!active) return;
        const u = data.user;
        setForm({
          name: u.name || '',
          email: u.email || '',
          role: u.role || 'student',
          education: u.education || '',
          stream: u.stream || '',
          course: u.course || '',
          college: u.college || '',
          skillsText: Array.isArray(u.skills) ? u.skills.join(', ') : '',
        });
        setProfilePicture(u.profilePicture || '');
      })
      .catch((err) => {
        if (active) {
          showError(getApiErrorMessage(err, 'Unable to load profile.'));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [showError]);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (validationError) setValidationError('');
  };

  const resetFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const clearPendingPreview = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setUploadProgress(0);
    resetFileInput();
  };

  const openPhotoPicker = () => {
    if (uploadingPhoto || removingPhoto) return;
    setPhotoError('');
    setPhotoStatus('');
    fileInputRef.current?.click();
  };

  const handlePhotoFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPhotoError('');
    setPhotoStatus('');

    const mime = String(file.type || '').toLowerCase();
    const validType =
      ALLOWED_AVATAR_TYPES.has(mime) ||
      (!mime && ALLOWED_AVATAR_EXT_REGEX.test(file.name));

    if (!validType || !ALLOWED_AVATAR_EXT_REGEX.test(file.name)) {
      const msg = 'Only JPG, PNG, and WebP images are allowed.';
      setPhotoError(msg);
      showError(msg);
      resetFileInput();
      return;
    }

    if (file.size <= 0) {
      const msg = 'Selected image file is empty.';
      setPhotoError(msg);
      showError(msg);
      resetFileInput();
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      const msg = 'Image size exceeds the 5 MB limit.';
      setPhotoError(msg);
      showError(msg);
      resetFileInput();
      return;
    }

    const nextPreview = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(nextPreview);
    setUploadProgress(0);
  };

  const handleUploadPhoto = async () => {
    if (!selectedFile || uploadingPhoto || removingPhoto) return;

    setPhotoError('');
    setPhotoStatus('');
    setUploadingPhoto(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append('avatar', selectedFile);

      const { data } = await studentApi.uploadProfilePicture(
        formData,
        (progressEvent) => {
          if (!progressEvent.total) return;
          const pct = Math.min(
            100,
            Math.round((progressEvent.loaded * 100) / progressEvent.total)
          );
          setUploadProgress(pct);
        }
      );

      const nextPicture = data?.user?.profilePicture || '';
      setProfilePicture(nextPicture);
      if (data?.user) {
        updateUser(data.user);
      } else {
        await refreshUser();
      }

      clearPendingPreview();
      const successMsg = 'Profile picture updated successfully.';
      setPhotoStatus(successMsg);
      showSuccess(successMsg);
    } catch (err) {
      const msg = getApiErrorMessage(err, 'Unable to upload profile picture.');
      setPhotoError(msg);
      showError(msg);
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleRemovePhoto = async () => {
    if (!profilePicture || uploadingPhoto || removingPhoto) return;

    setPhotoError('');
    setPhotoStatus('');
    setRemovingPhoto(true);

    try {
      const { data } = await studentApi.removeProfilePicture();
      setProfilePicture('');
      if (data?.user) {
        updateUser(data.user);
      } else {
        await refreshUser();
      }
      clearPendingPreview();
      const successMsg = 'Profile picture removed.';
      setPhotoStatus(successMsg);
      showSuccess(successMsg);
    } catch (err) {
      const msg = getApiErrorMessage(err, 'Unable to remove profile picture.');
      setPhotoError(msg);
      showError(msg);
    } finally {
      setRemovingPhoto(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setValidationError('');

    if (!form.name.trim() || form.name.trim().length < 2) {
      setValidationError('Full name must be at least 2 characters long.');
      return;
    }

    setSaving(true);
    try {
      const skills = form.skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      await studentApi.updateProfile({
        name: form.name.trim(),
        education: form.education.trim(),
        stream: form.stream.trim(),
        course: form.course.trim(),
        college: form.college.trim(),
        skills,
      });

      await refreshUser();
      showSuccess('Profile updated successfully.');
    } catch (err) {
      const msg = getApiErrorMessage(err, 'Unable to update profile.');
      setValidationError(msg);
      showError(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout
      title="My Profile"
      subtitle="Keep your academic background and technical skills up to date"
    >
      <div className="dash-white-card" style={{ maxWidth: 820 }}>
        {loading ? (
          <p>Loading your profile...</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <section
              className="profile-photo-section"
              aria-labelledby="profile-photo-heading"
            >
              <div className="profile-photo-avatar-wrap">
                <UserAvatar
                  name={form.name || user?.name}
                  src={previewUrl || profilePicture}
                  size="lg"
                />
                <button
                  type="button"
                  className="profile-avatar-camera-btn"
                  onClick={openPhotoPicker}
                  disabled={uploadingPhoto || removingPhoto}
                  aria-label={
                    profilePicture ? 'Change profile picture' : 'Upload profile picture'
                  }
                  title={
                    profilePicture ? 'Change profile picture' : 'Upload profile picture'
                  }
                >
                  <Camera size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="profile-photo-content">
                <div className="profile-photo-header">
                  <h2 id="profile-photo-heading">Profile Picture</h2>
                  {previewUrl && (
                    <span className="profile-photo-preview-badge">
                      Preview
                    </span>
                  )}
                </div>

                <p className="profile-photo-note">
                  JPG, PNG or WebP. Maximum size: 5 MB.
                </p>

                {selectedFile && previewUrl && (
                  <p className="profile-photo-selected-meta">
                    Selected: <strong>{selectedFile.name}</strong> (
                    {formatFileSize(selectedFile.size)})
                  </p>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                  className="profile-photo-file-input"
                  onChange={handlePhotoFileChange}
                  aria-label="Select profile picture file"
                />

                <div className="profile-photo-actions">
                  {previewUrl ? (
                    <>
                      <button
                        type="button"
                        className="admin-primary-btn profile-photo-btn"
                        onClick={handleUploadPhoto}
                        disabled={uploadingPhoto || removingPhoto}
                      >
                        <Check size={15} aria-hidden="true" />
                        <span>
                          {uploadingPhoto
                            ? uploadProgress > 0
                              ? `Uploading (${uploadProgress}%)...`
                              : 'Uploading...'
                            : 'Save Photo'}
                        </span>
                      </button>

                      <button
                        type="button"
                        className="admin-secondary-btn profile-photo-btn"
                        onClick={openPhotoPicker}
                        disabled={uploadingPhoto || removingPhoto}
                      >
                        <Upload size={15} aria-hidden="true" />
                        <span>Choose Another</span>
                      </button>

                      <button
                        type="button"
                        className="admin-secondary-btn profile-photo-btn"
                        onClick={clearPendingPreview}
                        disabled={uploadingPhoto || removingPhoto}
                      >
                        <X size={15} aria-hidden="true" />
                        <span>Cancel</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="admin-secondary-btn profile-photo-btn"
                        onClick={openPhotoPicker}
                        disabled={uploadingPhoto || removingPhoto}
                      >
                        <Upload size={15} aria-hidden="true" />
                        <span>
                          {profilePicture ? 'Change Photo' : 'Upload Photo'}
                        </span>
                      </button>

                      {profilePicture && (
                        <button
                          type="button"
                          className="admin-danger-btn profile-photo-btn"
                          onClick={handleRemovePhoto}
                          disabled={uploadingPhoto || removingPhoto}
                        >
                          <Trash2 size={15} aria-hidden="true" />
                          <span>
                            {removingPhoto ? 'Removing...' : 'Remove Photo'}
                          </span>
                        </button>
                      )}
                    </>
                  )}
                </div>

                {uploadingPhoto && (
                  <div
                    className="profile-photo-progress"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={uploadProgress}
                    aria-label="Profile picture upload progress"
                  >
                    <div
                      className="profile-photo-progress-fill"
                      style={{ width: `${Math.max(uploadProgress, 8)}%` }}
                    />
                  </div>
                )}

                {photoError && (
                  <p className="profile-photo-feedback is-error" role="alert">
                    {photoError}
                  </p>
                )}

                {!photoError && photoStatus && (
                  <p className="profile-photo-feedback is-success" role="status">
                    {photoStatus}
                  </p>
                )}
              </div>
            </section>

            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
            >
            {validationError && (
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 10,
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#b91c1c',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                }}
                role="alert"
              >
                {validationError}
              </div>
            )}

            <div className="admin-form-grid-2">
              <div className="admin-form-field">
                <label htmlFor="prof-name">Full Name *</label>
                <input
                  id="prof-name"
                  className="admin-input"
                  value={form.name}
                  onChange={handleChange('name')}
                  required
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="prof-email">Email Address (Read-Only)</label>
                <input
                  id="prof-email"
                  className="admin-input"
                  value={form.email}
                  disabled
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    color: 'var(--dash-text-muted)',
                  }}
                />
              </div>
            </div>

            <div className="admin-form-grid-2">
              <div className="admin-form-field">
                <label htmlFor="prof-education">Education</label>
                <input
                  id="prof-education"
                  className="admin-input"
                  placeholder="e.g., B.Tech / BCA / MCA / MBA"
                  value={form.education}
                  onChange={handleChange('education')}
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="prof-stream">Stream</label>
                <input
                  id="prof-stream"
                  className="admin-input"
                  placeholder="e.g., IT & Computer Science"
                  value={form.stream}
                  onChange={handleChange('stream')}
                />
              </div>
            </div>

            <div className="admin-form-grid-2">
              <div className="admin-form-field">
                <label htmlFor="prof-course">Course / Specialization</label>
                <input
                  id="prof-course"
                  className="admin-input"
                  placeholder="e.g., Software Engineering"
                  value={form.course}
                  onChange={handleChange('course')}
                />
              </div>

              <div className="admin-form-field">
                <label htmlFor="prof-college">College / University</label>
                <input
                  id="prof-college"
                  className="admin-input"
                  placeholder="Enter your institution name"
                  value={form.college}
                  onChange={handleChange('college')}
                />
              </div>
            </div>

            <div className="admin-form-field">
              <label htmlFor="prof-skills">Skills</label>
              <input
                id="prof-skills"
                className="admin-input"
                placeholder="e.g., JavaScript, React, Node.js, SQL, Communication"
                value={form.skillsText}
                onChange={handleChange('skillsText')}
              />
              <span style={{ fontSize: '0.8rem', color: 'var(--dash-text-muted)' }}>
                Separate skills with commas.
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
                paddingTop: 8,
                borderTop: '1px solid #eef2f6',
              }}
            >
              <span style={{ fontSize: '0.85rem', color: 'var(--dash-text-muted)' }}>
                Account Role:{' '}
                <strong style={{ textTransform: 'capitalize', color: 'var(--dash-text-primary)' }}>
                  {form.role}
                </strong>
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                {!isAdmin && form.role === 'student' && (
                  <button
                    type="button"
                    className="admin-secondary-btn"
                    onClick={() =>
                      navigate('/dashboard', {
                        state: { replayOnboardingTour: true },
                      })
                    }
                  >
                    <Compass size={16} aria-hidden="true" />
                    <span>Replay Onboarding Tour</span>
                  </button>
                )}

                <button
                  type="submit"
                  className="admin-primary-btn"
                  disabled={saving}
                >
                  <Save size={16} aria-hidden="true" />
                  <span>{saving ? 'Saving...' : 'Save Profile'}</span>
                </button>
              </div>
            </div>
          </form>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
