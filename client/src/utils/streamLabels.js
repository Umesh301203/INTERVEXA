const TECH_ENGINEERING_STREAMS = new Set([
  'IT & Computer Science',
  'Computer Applications',
  'Software Development',
  'Data Science & Analytics',
  'Artificial Intelligence & Machine Learning',
  'Cybersecurity & Networking',
  'Engineering',
  'Electronics & Telecommunications',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electrical Engineering',
]);

export function isTechEngineeringStream(streamName) {
  if (!streamName) return true;
  return TECH_ENGINEERING_STREAMS.has(String(streamName).trim());
}

export function getCategoryDisplayLabel(category, streamName = '') {
  const key = String(category || '').toLowerCase();
  const isTech = isTechEngineeringStream(streamName);

  if (key === 'hr') return 'HR / Behavioral';
  if (key === 'mixed') {
    return isTech ? 'Mixed (Technical + HR)' : 'Mixed (Domain + HR)';
  }
  if (key === 'technical') {
    return isTech ? 'Technical' : 'Domain / Subject Core';
  }
  return category || '—';
}
