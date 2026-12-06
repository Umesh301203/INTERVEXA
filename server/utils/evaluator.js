const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'because', 'been', 'before',
  'being', 'between', 'both', 'but', 'by', 'can', 'could', 'did', 'do',
  'does', 'doing', 'done', 'during', 'each', 'either', 'else', 'even',
  'every', 'for', 'from', 'further', 'had', 'has', 'have', 'having', 'he',
  'her', 'here', 'hers', 'herself', 'him', 'himself', 'his', 'how',
  'however', 'i', 'if', 'in', 'into', 'is', 'it', 'its', 'itself', 'just',
  'less', 'made', 'make', 'makes', 'many', 'may', 'me', 'might', 'more',
  'most', 'must', 'my', 'myself', 'need', 'no', 'nor', 'not', 'now', 'of',
  'off', 'often', 'on', 'once', 'only', 'or', 'other', 'our', 'ours',
  'out', 'over', 'own', 'per', 'rather', 'same', 'she', 'should', 'since',
  'so', 'some', 'such', 'than', 'that', 'the', 'their', 'theirs', 'them',
  'themselves', 'then', 'there', 'these', 'they', 'this', 'those',
  'through', 'thus', 'to', 'too', 'under', 'until', 'up', 'upon', 'use',
  'used', 'using', 'very', 'via', 'was', 'we', 'well', 'were', 'what',
  'when', 'where', 'whereas', 'whether', 'which', 'while', 'who', 'whom',
  'whose', 'why', 'will', 'with', 'within', 'without', 'would', 'you',
  'your', 'yours', 'also', 'example', 'include', 'includes', 'including',
  'typically', 'usually', 'generally', 'ensures', 'ensure', 'helps', 'help',
  'allows', 'allow', 'provides', 'provide', 'one', 'two', 'three', 'first',
  'second', 'new', 'good', 'high', 'low', 'large', 'small',
]);

const SHORT_DOMAIN_TERMS = new Set([
  'ai', 'ml', 'ui', 'ux', 'qa', 'hr', 'db', 'io', 'os', 'ip', 'js', 'ts',
  'c', 'r', 'iv', 'id', 'ad', 'pr', 'kpi', 'roi', 'sla', 'seo', 'cpc',
  'cpa', 'ctr', 'roas', 'oee', 'eoq', 'rop', 'otb', 'gsm', 'wacc', 'dcf',
  'npv', 'irr', 'fcf', 'gst', 'itc', 'fob', 'cif', 'ddp', 'tcp', 'udp',
  'dns', 'sql', 'nosql', 'jwt', 'api', 'rest', 'cors', 'xss', 'csrf',
  'oop', 'acid', 'crud', 'dom', 'rm', 'eia', 'bod', 'cod', 'ph', 'pcr',
  'gdp', 'ols', 'did', 'crm', 'pip', 'mvp', 'cac', 'ltv', 'tam', 'sam',
  'som', 'erm', 'bcp', 'rto', 'rpo', 'pml', 'vo2', 'pm2', 'ghg', 'epr',
  'npm', 'zbb', 'rtl', 'gds', 'far', 'fsi', 'dpc', 'tod', 'tlb', 'mmu',
  'alu', 'dma', 'ram', 'cpu', 'gpu', 'spi', 'i2c', 'uart', 'fsm', 'adc',
  'ofdm', 'mimo', 'am', 'fm', 'psk', 'qam', 'raii', 'stl', 'gil', 'star',
  'sbar', 'adpie', 'gmp', 'sds', 'ipm', 'etl', 'fpo', 'fmea', 'mtbf',
  'cpm', 'raci', 'swot', 'okr', 'crr', 'slr', 'npa', 'dscr', 'kyc', 'aml',
  'slm', 'wdv', 'ped', 'mr', 'mc', 'crr', 'haccp', 'fifo', 'lifo',
  'revpar', 'adr', 'rbi', 'sem', 'sd', 'nhej', 'hdr', 'smed', 'toc',
]);

const normalizeText = (value) =>
  String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9+.#/\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const tokenizeWords = (value) => {
  const normalized = normalizeText(value);
  if (!normalized) return [];
  return normalized
    .split(/[\s/,-]+/)
    .map((token) => token.replace(/^[.]+|[.]+$/g, ''))
    .filter(Boolean);
};

const countWords = (value) => {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
};

/**
 * Extracts deduplicated meaningful concepts/keywords from a reference answer.
 */
const extractMeaningfulKeywords = (referenceAnswer) => {
  const tokens = tokenizeWords(referenceAnswer);
  const seen = new Set();
  const keywords = [];

  for (const token of tokens) {
    if (STOPWORDS.has(token)) continue;
    if (token.length < 3 && !SHORT_DOMAIN_TERMS.has(token)) continue;
    if (/^\d+$/.test(token)) continue;
    if (seen.has(token)) continue;

    seen.add(token);
    keywords.push(token);
  }

  return keywords;
};

/**
 * Checks if a candidate token matches a reference keyword allowing simple morphological stems.
 */
const isKeywordMatched = (keyword, answerTokenSet, normalizedAnswer) => {
  if (answerTokenSet.has(keyword)) return true;

  if (keyword.length >= 5) {
    const stem = keyword.slice(0, Math.max(4, keyword.length - 2));
    for (const ansToken of answerTokenSet) {
      if (ansToken.length >= 4 && (ansToken.startsWith(stem) || keyword.startsWith(ansToken))) {
        return true;
      }
    }
  }

  if (keyword.length >= 4 && normalizedAnswer.includes(keyword)) {
    return true;
  }

  return false;
};

/**
 * Evaluates an MCQ response against the authoritative server snapshot.
 */
const evaluateMcqAnswer = (question, selectedOption) => {
  const normalizedSelected = String(selectedOption || '').trim();
  const maxMarks = Number(question.marks) || 1;

  if (!normalizedSelected) {
    return {
      isCorrect: false,
      obtainedMarks: 0,
      maxMarks,
      feedback: 'No option was selected for this question.',
      evaluationDetails: {
        method: 'exact-match',
        matchedKeywords: [],
        missingKeywords: [],
        coverageRatio: 0,
      },
    };
  }

  const isCorrect = normalizedSelected === String(question.correctAnswer || '').trim();
  return {
    isCorrect,
    obtainedMarks: isCorrect ? maxMarks : 0,
    maxMarks,
    feedback: isCorrect
      ? 'Correct answer selected.'
      : `Incorrect selection. Review ${question.topicName || 'this topic'} and compare with the correct option.`,
    evaluationDetails: {
      method: 'exact-match',
      matchedKeywords: [],
      missingKeywords: [],
      coverageRatio: isCorrect ? 1 : 0,
    },
  };
};

/**
 * Basic rule-based evaluation for text interview answers (non-AI).
 * Combines meaningful keyword coverage with substantive answer length checks
 * so a single keyword never earns full marks.
 */
const evaluateTextAnswer = (question, textAnswer) => {
  const maxMarks = Number(question.marks) || 5;
  const rawAnswer = String(textAnswer || '').trim();
  const wordCount = countWords(rawAnswer);

  if (!rawAnswer || wordCount === 0) {
    const refKeywords = extractMeaningfulKeywords(question.referenceAnswer);
    return {
      wordCount: 0,
      isCorrect: false,
      obtainedMarks: 0,
      maxMarks,
      feedback: 'No written answer was submitted (basic rule-based evaluation).',
      evaluationDetails: {
        method: 'rule-based',
        matchedKeywords: [],
        missingKeywords: refKeywords.slice(0, 6),
        coverageRatio: 0,
      },
    };
  }

  const refKeywords = extractMeaningfulKeywords(question.referenceAnswer);
  const answerTokens = tokenizeWords(rawAnswer);
  const answerTokenSet = new Set(answerTokens);
  const normalizedAnswer = normalizeText(rawAnswer);

  const matchedKeywords = [];
  const missingKeywords = [];

  for (const kw of refKeywords) {
    if (isKeywordMatched(kw, answerTokenSet, normalizedAnswer)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  const totalKeywords = refKeywords.length || 1;
  const coverageRatio = Number((matchedKeywords.length / totalKeywords).toFixed(2));

  // Depth factor rewards clear explanations (up to ~25 words) only when relevant concepts appear
  const rawDepthScore = Math.min(1, wordCount / 25);
  const relevanceGate = matchedKeywords.length >= 2 || coverageRatio >= 0.3 ? 1 : 0.25;
  const weightedScore = coverageRatio * 0.78 + rawDepthScore * 0.22 * relevanceGate;

  // Guard against single-keyword gaming when reference answer covers multiple concepts
  let cappedScore = weightedScore;
  if (refKeywords.length >= 4 && matchedKeywords.length <= 1) {
    cappedScore = Math.min(cappedScore, 0.2);
  } else if (wordCount < 6) {
    cappedScore = Math.min(cappedScore, 0.3);
  }

  const obtainedMarks = Math.min(
    maxMarks,
    Math.max(0, Math.round(cappedScore * maxMarks * 2) / 2)
  );

  let feedback;
  if (coverageRatio >= 0.65 && wordCount >= 12) {
    feedback =
      'Strong coverage of key concepts (basic rule-based evaluation). Compare with the reference answer for additional depth.';
  } else if (coverageRatio >= 0.35) {
    feedback =
      'Partial concept coverage detected (basic rule-based evaluation). Expanding on missing terms will strengthen your response.';
  } else {
    feedback =
      'Limited alignment with core concepts in the reference answer (basic rule-based evaluation). Review the missing concepts below.';
  }

  return {
    wordCount,
    isCorrect: obtainedMarks >= maxMarks * 0.6,
    obtainedMarks,
    maxMarks,
    feedback,
    evaluationDetails: {
      method: 'rule-based',
      matchedKeywords: matchedKeywords.slice(0, 10),
      missingKeywords: missingKeywords.slice(0, 6),
      coverageRatio,
    },
  };
};

/**
 * Evaluates a complete interview attempt and produces aggregate metrics + improvement areas.
 */
const evaluateInterviewAttempt = (interview) => {
  const answerMap = new Map(
    (interview.answers || []).map((ans) => [ans.question.toString(), ans])
  );

  let obtainedMarks = 0;
  let totalMarks = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  const weakTopicsSet = new Set();

  const evaluatedAnswers = interview.questions.map((qSnap) => {
    const qId = qSnap.question.toString();
    const existingAns = answerMap.get(qId) || {};
    const maxMarks = Number(qSnap.marks) || (qSnap.type === 'text' ? 5 : 1);
    totalMarks += maxMarks;

    if (qSnap.type === 'mcq') {
      const selectedOption = String(existingAns.selectedOption || '').trim();
      const res = evaluateMcqAnswer(qSnap, selectedOption);
      obtainedMarks += res.obtainedMarks;

      if (!selectedOption) {
        unansweredCount += 1;
        if (qSnap.topicName) weakTopicsSet.add(qSnap.topicName);
      } else if (res.isCorrect) {
        correctCount += 1;
      } else {
        incorrectCount += 1;
        if (qSnap.topicName) weakTopicsSet.add(qSnap.topicName);
      }

      return {
        question: qSnap.question,
        selectedOption,
        textAnswer: '',
        wordCount: 0,
        isCorrect: res.isCorrect,
        obtainedMarks: res.obtainedMarks,
        maxMarks: res.maxMarks,
        feedback: res.feedback,
        evaluationDetails: res.evaluationDetails,
        updatedAt: existingAns.updatedAt || new Date(),
      };
    }

    const textAnswer = String(existingAns.textAnswer || '');
    const res = evaluateTextAnswer(qSnap, textAnswer);
    obtainedMarks += res.obtainedMarks;

    if (!textAnswer.trim()) {
      unansweredCount += 1;
      if (qSnap.topicName) weakTopicsSet.add(qSnap.topicName);
    } else if (res.isCorrect) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
      if (qSnap.topicName) weakTopicsSet.add(qSnap.topicName);
    }

    return {
      question: qSnap.question,
      selectedOption: '',
      textAnswer,
      wordCount: res.wordCount,
      isCorrect: res.isCorrect,
      obtainedMarks: res.obtainedMarks,
      maxMarks: res.maxMarks,
      feedback: res.feedback,
      evaluationDetails: res.evaluationDetails,
      updatedAt: existingAns.updatedAt || new Date(),
    };
  });

  obtainedMarks = Math.round(obtainedMarks * 10) / 10;
  const percentage =
    totalMarks > 0 ? Math.round((obtainedMarks / totalMarks) * 1000) / 10 : 0;

  let overallFeedback;
  if (percentage >= 80) {
    overallFeedback =
      interview.mode === 'text'
        ? 'Strong performance based on rule-based keyword and relevance scoring. Review reference answers to polish phrasing.'
        : 'Strong accuracy across the selected interview set. Continue challenging yourself with harder rounds.';
  } else if (percentage >= 50) {
    overallFeedback =
      interview.mode === 'text'
        ? 'Moderate concept coverage based on rule-based evaluation. Focus on incorporating missing technical/HR terms and examples.'
        : 'Solid foundation with room to sharpen accuracy. Revisit missed questions and retry targeted topics.';
  } else {
    overallFeedback =
      'Needs focused revision across core concepts. Review each answer breakdown below and practice by individual topic.';
  }

  const areasToImprove = Array.from(weakTopicsSet);
  if (unansweredCount > 0) {
    areasToImprove.push(
      `Time management: ${unansweredCount} question${
        unansweredCount === 1 ? ' was' : 's were'
      } left unanswered.`
    );
  }

  return {
    answers: evaluatedAnswers,
    obtainedMarks,
    totalMarks,
    percentage,
    correctCount,
    incorrectCount,
    unansweredCount,
    overallFeedback,
    areasToImprove,
  };
};

module.exports = {
  countWords,
  extractMeaningfulKeywords,
  evaluateMcqAnswer,
  evaluateTextAnswer,
  evaluateInterviewAttempt,
};
