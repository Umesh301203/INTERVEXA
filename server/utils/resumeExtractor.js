const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse/lib/pdf-parse');
const mammoth = require('mammoth');
const WordExtractor = require('word-extractor');
const cloudinaryService = require('../config/cloudinary');
const { resolveSafeResumePath } = require('./resumeStorage');

const MIN_READABLE_CHARS = 30;
const MIN_READABLE_WORDS = 5;

const SECTION_HEADINGS = {
  skills: /^(?:technical\s+skills|core\s+competencies|key\s+skills|skills(?:\s*&\s*tools)?|technologies|tech\s+stack|tools(?:\s*&\s*technologies)?)$/i,
  projects: /^(?:projects|academic\s+projects|personal\s+projects|key\s+projects|major\s+projects)$/i,
  experience: /^(?:work\s+experience|professional\s+experience|experience|employment(?:\s+history)?)$/i,
  internships: /^(?:internships?|industrial\s+training)$/i,
  education: /^(?:education|academic\s+background|academic\s+qualifications|qualifications)$/i,
  certifications: /^(?:certifications?|certificates|licenses(?:\s*&\s*certifications)?|courses(?:\s*&\s*certifications)?|achievements)$/i,
};

const INLINE_SECTION_HEADINGS = [
  ['skills', /^(?:technical\s+skills|core\s+competencies|skills|technologies|tech\s+stack)\s*:\s*(.+)$/i],
  ['education', /^(?:education|academic\s+background|qualifications)\s*:\s*(.+)$/i],
  ['projects', /^(?:projects|key\s+projects)\s*:\s*(.+)$/i],
  ['experience', /^(?:work\s+experience|experience)\s*:\s*(.+)$/i],
  ['certifications', /^(?:certifications?|certificates)\s*:\s*(.+)$/i],
];

/**
 * Curated canonical skills and matching patterns mapped to summary categories & INTERVEXA domains.
 * Patterns use explicit boundaries so short terms (e.g. "C", "R", "Java") do not false-match.
 */
const SKILL_CATALOG = [
  // Programming Languages
  { name: 'JavaScript', group: 'languages', aliases: ['javascript', 'ecmascript', 'es6', 'js'], domains: ['Web Development', 'Software Development', 'API Design'] },
  { name: 'TypeScript', group: 'languages', aliases: ['typescript', 'ts'], domains: ['Web Development', 'Software Development'] },
  { name: 'Python', group: 'languages', aliases: ['python', 'python3', 'cpython'], domains: ['Python', 'Data Science', 'Machine Learning', 'Deep Learning'] },
  { name: 'Java', group: 'languages', aliases: ['java', 'core java', 'jvm', 'j2ee', 'jdk'], domains: ['Java', 'Enterprise Application Development'] },
  { name: 'C++', group: 'languages', aliases: ['c++', 'cpp', 'stl', 'raii'], domains: ['C++', 'Data Structures'] },
  { name: 'C Programming', group: 'languages', aliases: ['c programming', 'ansi c', 'c language', 'c'], domains: ['C Programming', 'Operating Systems'] },
  { name: 'C#', group: 'languages', aliases: ['c#', 'csharp', '.net', 'asp.net'], domains: ['Enterprise Application Development', 'Software Engineering'] },
  { name: 'SQL', group: 'languages', aliases: ['sql', 'pl/sql', 'tsql'], domains: ['DBMS', 'SQL & Data Visualization'] },
  { name: 'HTML/CSS', group: 'languages', aliases: ['html', 'html5', 'css', 'css3', 'sass', 'scss'], domains: ['Web Development'] },
  { name: 'PHP', group: 'languages', aliases: ['php'], domains: ['Web Development', 'API Design'] },

  // Frameworks and Libraries
  { name: 'React.js', group: 'frameworks', aliases: ['react', 'react.js', 'reactjs', 'react native', 'redux', 'jsx'], domains: ['Web Development'] },
  { name: 'Next.js', group: 'frameworks', aliases: ['next.js', 'nextjs'], domains: ['Web Development'] },
  { name: 'Node.js', group: 'frameworks', aliases: ['node', 'node.js', 'nodejs'], domains: ['Web Development', 'API Design & Backend Architecture'] },
  { name: 'Express.js', group: 'frameworks', aliases: ['express', 'express.js', 'expressjs'], domains: ['API Design & Backend Architecture', 'Web Development'] },
  { name: 'Angular', group: 'frameworks', aliases: ['angular', 'angularjs'], domains: ['Web Development'] },
  { name: 'Vue.js', group: 'frameworks', aliases: ['vue', 'vue.js', 'vuejs', 'nuxt'], domains: ['Web Development'] },
  { name: 'Tailwind CSS', group: 'frameworks', aliases: ['tailwind', 'tailwindcss', 'bootstrap'], domains: ['Web Development'] },
  { name: 'Spring Boot', group: 'frameworks', aliases: ['spring boot', 'spring', 'hibernate', 'jpa'], domains: ['Java', 'Enterprise Application Development'] },
  { name: 'Django', group: 'frameworks', aliases: ['django', 'drf', 'django rest framework'], domains: ['Python', 'API Design & Backend Architecture'] },
  { name: 'Flask', group: 'frameworks', aliases: ['flask', 'fastapi'], domains: ['Python', 'API Design & Backend Architecture'] },
  { name: 'Laravel', group: 'frameworks', aliases: ['laravel'], domains: ['Web Development', 'API Design'] },

  // Databases
  { name: 'MongoDB', group: 'databases', aliases: ['mongodb', 'mongo', 'mongoose', 'mongodb atlas'], domains: ['DBMS', 'API Design & Backend Architecture', 'Web Development'] },
  { name: 'MySQL', group: 'databases', aliases: ['mysql'], domains: ['DBMS', 'SQL & Data Visualization'] },
  { name: 'PostgreSQL', group: 'databases', aliases: ['postgresql', 'postgres'], domains: ['DBMS', 'SQL & Data Visualization'] },
  { name: 'SQLite', group: 'databases', aliases: ['sqlite'], domains: ['DBMS'] },
  { name: 'Redis', group: 'databases', aliases: ['redis', 'caching'], domains: ['API Design & Backend Architecture', 'Enterprise Application Development'] },
  { name: 'DBMS', group: 'databases', aliases: ['dbms', 'rdbms', 'nosql', 'database management', 'normalization', 'acid', 'indexing'], domains: ['DBMS'] },

  // Tools, Core CS & Technologies
  { name: 'REST APIs', group: 'tools', aliases: ['rest', 'restful', 'rest api', 'api', 'apis', 'graphql', 'json', 'jwt', 'oauth', 'cors', 'middleware', 'postman'], domains: ['API Design & Backend Architecture', 'Web Development'] },
  { name: 'Git & CI/CD', group: 'tools', aliases: ['git', 'github', 'gitlab', 'ci/cd', 'jenkins', 'github actions', 'agile', 'scrum', 'sdlc'], domains: ['Software Engineering'] },
  { name: 'Automated Testing', group: 'tools', aliases: ['unit testing', 'integration testing', 'jest', 'mocha', 'cypress', 'selenium', 'junit', 'pytest', 'debugging', 'qa'], domains: ['Automated Testing & Debugging', 'Software Engineering'] },
  { name: 'Cloud & Docker', group: 'tools', aliases: ['cloud', 'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'virtualization', 'microservices', 'serverless', 'render', 'vercel', 'vite', 'npm'], domains: ['Cloud Computing & Virtualization'] },
  { name: 'Data Structures & Algorithms', group: 'fundamentals', aliases: ['data structures', 'algorithms', 'dsa', 'leetcode', 'linked list', 'binary tree', 'dynamic programming', 'graph'], domains: ['Data Structures'] },
  { name: 'Operating Systems', group: 'fundamentals', aliases: ['operating system', 'operating systems', 'linux', 'unix', 'multithreading', 'concurrency', 'deadlock', 'scheduling'], domains: ['Operating Systems'] },
  { name: 'Computer Networks', group: 'fundamentals', aliases: ['computer networks', 'networking', 'tcp/ip', 'http', 'https', 'dns', 'osi model', 'socket'], domains: ['Computer Networks', 'Web Development'] },
  { name: 'OOP', group: 'fundamentals', aliases: ['oop', 'object oriented', 'object-oriented', 'polymorphism', 'inheritance', 'encapsulation', 'solid'], domains: ['Java', 'C++', 'Software Engineering'] },

  // Data Science, AI/ML, Cybersecurity
  { name: 'Machine Learning', group: 'tools', aliases: ['machine learning', 'ml', 'scikit-learn', 'sklearn', 'regression', 'classification', 'clustering', 'random forest'], domains: ['Supervised & Unsupervised Learning'] },
  { name: 'Deep Learning & NLP', group: 'tools', aliases: ['deep learning', 'neural network', 'neural networks', 'tensorflow', 'pytorch', 'keras', 'nlp', 'transformers', 'llm', 'cnn', 'rnn'], domains: ['Deep Learning & NLP'] },
  { name: 'Data Science & Analytics', group: 'tools', aliases: ['data science', 'data analytics', 'pandas', 'numpy', 'matplotlib', 'power bi', 'tableau', 'statistics', 'excel', 'exploratory data analysis'], domains: ['Statistics & Exploratory Data Analysis', 'SQL & Data Visualization'] },
  { name: 'Cybersecurity', group: 'tools', aliases: ['cybersecurity', 'cyber security', 'xss', 'csrf', 'sql injection', 'owasp', 'cryptography', 'penetration testing', 'ethical hacking', 'firewall'], domains: ['Application & Network Security', 'Ethical Hacking & Incident Response', 'Web Development'] },

  // Non-IT / Business / Core Engineering Domains
  { name: 'Accounting & Finance', group: 'domain', aliases: ['accounting', 'financial accounting', 'finance', 'tally', 'gst', 'auditing', 'balance sheet', 'valuation', 'dcf'], domains: ['Financial Accounting', 'Accounting & Finance'] },
  { name: 'Digital Marketing & SEO', group: 'domain', aliases: ['seo', 'sem', 'digital marketing', 'google analytics', 'social media marketing', 'content marketing', 'ppc'], domains: ['Search Engine Optimization (SEO)', 'Performance Marketing & Web Analytics'] },
  { name: 'Human Resources', group: 'domain', aliases: ['human resources', 'hr', 'recruitment', 'talent acquisition', 'payroll', 'onboarding', 'employee engagement'], domains: ['Human Resources'] },
  { name: 'Business & Management', group: 'domain', aliases: ['management', 'business analysis', 'strategy', 'operations', 'supply chain', 'logistics', 'crm'], domains: ['Business & Management', 'Supply Chain & Logistics', 'Operations & Production Management'] },
  { name: 'Mechanical / Civil / Electrical', group: 'domain', aliases: ['autocad', 'solidworks', 'thermodynamics', 'fluid mechanics', 'structural', 'matlab', 'plc', 'circuits', 'embedded'], domains: ['Mechanical Engineering', 'Civil Engineering', 'Electrical Engineering', 'Electronics & Telecommunications'] },
];

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildAliasRegex = (alias) => {
  const escaped = escapeRegExp(alias.toLowerCase());
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, 'i');
};

const COMPILED_SKILL_CATALOG = SKILL_CATALOG.map((item) => ({
  ...item,
  regexes: item.aliases.map(buildAliasRegex),
}));

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'have', 'using', 'used',
  'into', 'over', 'such', 'based', 'built', 'created', 'developed', 'designed',
  'implemented', 'worked', 'project', 'projects', 'experience', 'internship',
  'education', 'skills', 'summary', 'objective', 'profile', 'college', 'university',
  'degree', 'bachelor', 'master', 'student', 'year', 'years', 'month', 'months',
  'present', 'email', 'phone', 'address', 'github', 'linkedin', 'portfolio', 'resume',
  'curriculum', 'vitae', 'page', 'role', 'team', 'application', 'system', 'systems',
]);

class ResumeExtractionError extends Error {
  constructor(code, message, statusCode = 422) {
    super(message);
    this.name = 'ResumeExtractionError';
    this.code = code;
    this.statusCode = statusCode;
  }
}

const cleanExtractedText = (raw) =>
  String(raw || '')
    .replace(/\u0000/g, ' ')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

const countAlphanumericWords = (text) => {
  const matches = String(text || '').match(/[a-z0-9][a-z0-9+.#/-]*/gi);
  return matches ? matches.length : 0;
};

const cleanSummaryLine = (line) =>
  String(line || '')
    .replace(/^[\u2022\u25CF\u25AA\u25E6*\-–—]+\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();

const looksLikeContactNoise = (line) =>
  /^(?:https?:\/\/|mailto:|tel:|phone\b|email\b|mobile\b|address\b|github\.com\/|linkedin\.com\/in\/)/i.test(
    line
  ) || /^\+?\d[\d\s()-]{7,}$/.test(line);

const extractSectionEntries = (lines, maxItems = 5) => {
  const entries = [];
  const seen = new Set();

  for (const raw of lines) {
    const cleaned = cleanSummaryLine(raw);
    if (!cleaned || cleaned.length < 4 || looksLikeContactNoise(cleaned)) {
      continue;
    }

    const clipped =
      cleaned.length > 170 ? `${cleaned.slice(0, 167).trim()}...` : cleaned;
    const dedupKey = clipped.toLowerCase();
    if (seen.has(dedupKey)) continue;

    seen.add(dedupKey);
    entries.push(clipped);
    if (entries.length >= maxItems) break;
  }

  return entries;
};

const DEGREE_LINE_REGEX =
  /\b(?:b\.?\s?tech|m\.?\s?tech|b\.?\s?e\.?|m\.?\s?e\.?|b\.?\s?c\.?\s?a|m\.?\s?c\.?\s?a|b\.?\s?sc|m\.?\s?sc|m\.?\s?b\.?\s?a|b\.?\s?b\.?\s?a|b\.?\s?com|m\.?\s?com|ph\.?\s?d|bachelor|master|diploma|university|college|institute)\b/i;

/**
 * Splits resume text into logical sections using common resume heading cues.
 */
const extractSections = (text) => {
  const lines = String(text || '').split('\n');
  const sections = {
    general: [],
    skills: [],
    projects: [],
    experience: [],
    internships: [],
    education: [],
    certifications: [],
  };

  let current = 'general';

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const normalizedHeading = line
      .replace(/^[\u2022\u25CF\u25AA\u25E6*\-–—]+\s*/, '')
      .replace(/[:|\-–—]+$/g, '')
      .trim();

    // Treat short heading lines as section switches
    if (normalizedHeading.length > 0 && normalizedHeading.length <= 55) {
      let matchedSection = null;
      for (const [key, pattern] of Object.entries(SECTION_HEADINGS)) {
        if (pattern.test(normalizedHeading)) {
          matchedSection = key;
          break;
        }
      }
      if (matchedSection) {
        current = matchedSection;
        continue;
      }
    }

    // Handle single-line labeled entries like "Education: MCA ..." or "Skills: React, Node"
    let matchedInline = false;
    for (const [key, pattern] of INLINE_SECTION_HEADINGS) {
      const m = line.match(pattern);
      if (m && m[1]) {
        sections[key].push(m[1].trim());
        matchedInline = true;
        break;
      }
    }
    if (matchedInline) continue;

    sections[current].push(line);
  }

  let educationItems = extractSectionEntries(sections.education, 4);
  if (educationItems.length === 0) {
    educationItems = extractSectionEntries(
      sections.general.filter((line) => DEGREE_LINE_REGEX.test(line)),
      3
    );
  }

  const projectItems = extractSectionEntries(sections.projects, 5);
  const experienceItems = extractSectionEntries(
    [...sections.experience, ...sections.internships],
    5
  );
  const certificationItems = extractSectionEntries(sections.certifications, 5);

  return {
    skillsText: sections.skills.join(' '),
    projectsText: sections.projects.join(' '),
    experienceText: `${sections.experience.join(' ')} ${sections.internships.join(' ')}`.trim(),
    educationText: sections.education.join(' '),
    certificationsText: sections.certifications.join(' '),
    structuredEntries: {
      education: educationItems,
      projects: projectItems,
      workExperience: experienceItems,
      certifications: certificationItems,
    },
    sectionsPresent: {
      skills: sections.skills.length > 0,
      projects: sections.projects.length > 0,
      experience: sections.experience.length > 0,
      internships: sections.internships.length > 0,
      education: educationItems.length > 0,
      certifications: sections.certifications.length > 0,
    },
  };
};

/**
 * Extracts technical skills, categorized summary fields, domain signals, and meaningful keywords from resume text.
 */
const parseResumeContent = (rawText) => {
  const text = cleanExtractedText(rawText);
  const lower = text.toLowerCase();
  const sections = extractSections(text);
  const highPriorityContext = `${sections.projectsText} ${sections.experienceText} ${sections.skillsText}`.toLowerCase();

  const detectedSkills = [];
  const projectOrExperienceSkills = [];
  const domainHints = new Set();
  const categorizedSkills = {
    programmingLanguages: [],
    frameworksAndLibraries: [],
    databases: [],
    toolsAndTechnologies: [],
    technicalSkills: [],
  };

  for (const skill of COMPILED_SKILL_CATALOG) {
    const matchedInFull = skill.regexes.some((rx) => rx.test(lower));
    if (!matchedInFull) continue;

    detectedSkills.push(skill.name);
    for (const d of skill.domains) {
      domainHints.add(d);
    }

    if (skill.group === 'languages') {
      categorizedSkills.programmingLanguages.push(skill.name);
      categorizedSkills.technicalSkills.push(skill.name);
    } else if (skill.group === 'frameworks') {
      categorizedSkills.frameworksAndLibraries.push(skill.name);
      categorizedSkills.technicalSkills.push(skill.name);
    } else if (skill.group === 'databases') {
      categorizedSkills.databases.push(skill.name);
      categorizedSkills.technicalSkills.push(skill.name);
    } else if (skill.group === 'tools' || skill.group === 'fundamentals') {
      categorizedSkills.toolsAndTechnologies.push(skill.name);
      categorizedSkills.technicalSkills.push(skill.name);
    }

    if (highPriorityContext && skill.regexes.some((rx) => rx.test(highPriorityContext))) {
      projectOrExperienceSkills.push(skill.name);
    }
  }

  // Extract top recurring meaningful domain keywords from projects, experience, and skills
  const tokenPool = (
    `${sections.skillsText} ${sections.projectsText} ${sections.experienceText} ${sections.certificationsText}` ||
    text
  )
    .toLowerCase()
    .match(/[a-z][a-z0-9+.#-]{2,}/g) || [];

  const freq = new Map();
  for (const tok of tokenPool) {
    const cleaned = tok.replace(/^[.-]+|[.-]+$/g, '');
    if (cleaned.length < 3 || STOPWORDS.has(cleaned)) continue;
    freq.set(cleaned, (freq.get(cleaned) || 0) + 1);
  }

  const keywords = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 35)
    .map(([word]) => word);

  const sectionsFound = Object.entries(sections.sectionsPresent)
    .filter(([, present]) => present)
    .map(([key]) => key);

  return {
    text,
    extractedWordCount: countAlphanumericWords(text),
    detectedSkills,
    projectOrExperienceSkills,
    domainHints: Array.from(domainHints),
    keywords,
    sectionsPresent: sections.sectionsPresent,
    sectionsFound,
    hasProjectsOrExperience:
      sections.sectionsPresent.projects ||
      sections.sectionsPresent.experience ||
      sections.sectionsPresent.internships,
    summary: {
      technicalSkills: categorizedSkills.technicalSkills,
      programmingLanguages: categorizedSkills.programmingLanguages,
      frameworksAndLibraries: categorizedSkills.frameworksAndLibraries,
      databases: categorizedSkills.databases,
      toolsAndTechnologies: categorizedSkills.toolsAndTechnologies,
      education: sections.structuredEntries.education,
      projects: sections.structuredEntries.projects,
      workExperience: sections.structuredEntries.workExperience,
      certifications: sections.structuredEntries.certifications,
    },
  };
};

/**
 * Extracts and analyzes resume content from an in-memory Buffer (.pdf, .docx, or .doc).
 */
const extractAndAnalyzeResumeBuffer = async (buffer, extension) => {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new ResumeExtractionError(
      'EMPTY_FILE',
      'The uploaded resume file is empty. Please upload a valid non-empty resume.'
    );
  }

  const ext = String(extension || '').toLowerCase();
  let rawText = '';

  if (ext === '.pdf') {
    let parsed;
    try {
      // Copy into an unpooled Uint8Array so pdf.js never misreads pooled Buffers with byteOffset > 0
      parsed = await pdfParse(Uint8Array.from(buffer));
    } catch {
      throw new ResumeExtractionError(
        'CORRUPTED_FILE',
        'Unable to read this PDF file. It may be corrupted, password-protected, or malformed.'
      );
    }

    rawText = cleanExtractedText(parsed?.text || '');
    const wordCount = countAlphanumericWords(rawText);

    if (rawText.length < MIN_READABLE_CHARS || wordCount < MIN_READABLE_WORDS) {
      throw new ResumeExtractionError(
        'SCANNED_OR_NO_TEXT',
        'No readable text could be extracted from this PDF. It appears to be scanned, image-based, or empty. Please upload a text-based PDF, DOC, or DOCX resume.'
      );
    }
  } else if (ext === '.docx') {
    try {
      const result = await mammoth.extractRawText({ buffer });
      rawText = cleanExtractedText(result?.value || '');
    } catch {
      throw new ResumeExtractionError(
        'CORRUPTED_FILE',
        'Unable to read this DOCX file. The document may be corrupted or invalid.'
      );
    }

    const wordCount = countAlphanumericWords(rawText);
    if (rawText.length < MIN_READABLE_CHARS || wordCount < MIN_READABLE_WORDS) {
      throw new ResumeExtractionError(
        'EMPTY_CONTENT',
        'No readable resume text was found in this DOCX file. Please upload a resume with readable content.'
      );
    }
  } else if (ext === '.doc') {
    try {
      const extractor = new WordExtractor();
      const doc = await extractor.extract(buffer);
      const parts = [
        doc.getHeaders?.({ includeFooters: false }) || '',
        doc.getBody?.() || '',
        doc.getFooters?.() || '',
      ];
      rawText = cleanExtractedText(parts.join('\n'));
    } catch {
      throw new ResumeExtractionError(
        'CORRUPTED_FILE',
        'Unable to read this DOC file. Please ensure it is a valid Microsoft Word .doc file or upload a PDF/DOCX.'
      );
    }

    const wordCount = countAlphanumericWords(rawText);
    if (rawText.length < MIN_READABLE_CHARS || wordCount < MIN_READABLE_WORDS) {
      throw new ResumeExtractionError(
        'EMPTY_CONTENT',
        'No readable resume text was found in this DOC file. Please upload a resume with readable content.'
      );
    }
  } else {
    throw new ResumeExtractionError(
      'UNSUPPORTED_FORMAT',
      'Unsupported resume format. Only PDF, DOC, and DOCX files are supported.',
      400
    );
  }

  return parseResumeContent(rawText);
};

/**
 * Reads a resume from an in-memory buffer, Cloudinary private storage, or legacy local storage
 * and extracts structured text and skills.
 */
const extractAndAnalyzeResume = async (resumeDoc) => {
  if (!resumeDoc) {
    throw new ResumeExtractionError(
      'MISSING_RESUME',
      'Resume record is invalid or missing.'
    );
  }

  if (Buffer.isBuffer(resumeDoc.buffer)) {
    return extractAndAnalyzeResumeBuffer(resumeDoc.buffer, resumeDoc.extension);
  }

  if (resumeDoc.storageDriver === 'cloud') {
    const publicId = resumeDoc.cloudPublicId || resumeDoc.storedName;
    if (!publicId) {
      throw new ResumeExtractionError(
        'MISSING_FILE',
        'The stored resume reference could not be resolved. Please re-upload your resume.',
        404
      );
    }

    let buffer;
    try {
      buffer = await cloudinaryService.fetchPrivateBuffer(publicId, {
        resourceType: resumeDoc.cloudResourceType || 'raw',
        deliveryType: resumeDoc.cloudDeliveryType || 'authenticated',
      });
    } catch (error) {
      throw new ResumeExtractionError(
        error.code || 'MISSING_FILE',
        error.statusCode === 503
          ? error.message
          : 'The stored resume file could not be retrieved from cloud storage. Please re-upload your resume.',
        error.statusCode || 404
      );
    }

    const ext = (resumeDoc.extension || path.extname(publicId)).toLowerCase();
    return extractAndAnalyzeResumeBuffer(buffer, ext);
  }

  if (!resumeDoc.storedName) {
    throw new ResumeExtractionError(
      'MISSING_RESUME',
      'Resume record is invalid or missing.'
    );
  }

  const safePath = resolveSafeResumePath(resumeDoc.storedName);
  if (!safePath || !fs.existsSync(safePath)) {
    throw new ResumeExtractionError(
      'MISSING_FILE',
      'The stored resume file could not be found on the server. Please re-upload your resume.',
      404
    );
  }

  const stats = fs.statSync(safePath);
  if (!stats.isFile() || stats.size === 0) {
    throw new ResumeExtractionError(
      'EMPTY_FILE',
      'The uploaded resume file is empty. Please upload a valid non-empty resume.'
    );
  }

  const ext = (resumeDoc.extension || path.extname(safePath)).toLowerCase();
  const buffer = fs.readFileSync(safePath);
  return extractAndAnalyzeResumeBuffer(buffer, ext);
};

module.exports = {
  SKILL_CATALOG,
  ResumeExtractionError,
  cleanExtractedText,
  parseResumeContent,
  extractAndAnalyzeResumeBuffer,
  extractAndAnalyzeResume,
};
