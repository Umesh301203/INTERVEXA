import {
  BookOpen,
  Code2,
  Users,
  CheckSquare,
  MessageSquareText,
  FileText,
  SlidersHorizontal,
  PlayCircle,
  ClipboardCheck,
  TrendingUp,
  Layers,
  Target,
  Focus,
  LineChart,
} from 'lucide-react';

export const FEATURES = [
  {
    id: 'subject-based',
    title: 'Subject-Based Preparation',
    shortDesc:
      'Strengthen core fundamentals across Computer Science, core engineering, and domain subjects with topic-by-topic practice.',
    longDesc:
      'Organize your preparation around individual academic subjects and core technical topics so you can systematically close conceptual gaps before facing real interviewers.',
    highlights: [
      'Topic-wise question sets aligned with university and industry syllabi',
      'Core concepts across DSA, DBMS, OS, Networks, and OOP',
      'Structured difficulty progression from fundamentals to advanced',
    ],
    icon: BookOpen,
  },
  {
    id: 'technical-interviews',
    title: 'Technical Interviews',
    shortDesc:
      'Practice problem-solving, architecture, and role-specific technical rounds modeled after real hiring evaluations.',
    longDesc:
      'Simulate structured technical interview rounds tailored to your target role and skill stack, helping you articulate reasoning clearly under interview conditions.',
    highlights: [
      'Role-focused technical prompts and follow-up scenarios',
      'Covers coding logic, system design basics, and debugging',
      'Encourages clear step-by-step explanation of trade-offs',
    ],
    icon: Code2,
  },
  {
    id: 'hr-interviews',
    title: 'HR Interviews',
    shortDesc:
      'Build clarity and composure for behavioral, situational, and culture-fit questions with guided practice.',
    longDesc:
      'Prepare thoughtful, well-structured responses for HR and behavioral rounds so you can communicate your strengths, teamwork, and career goals with confidence.',
    highlights: [
      'Behavioral and situational prompts using STAR structure',
      'Communication clarity and professional phrasing practice',
      'Covers common career, leadership, and conflict-resolution questions',
    ],
    icon: Users,
  },
  {
    id: 'mcq-practice',
    title: 'MCQ Practice',
    shortDesc:
      'Sharpen accuracy and speed for online screening tests and placement assessments with focused multiple-choice drills.',
    longDesc:
      'Prepare for first-round aptitude and technical screening exams through timed multiple-choice practice sets with instant answer verification.',
    highlights: [
      'Timed assessment format for screening readiness',
      'Instant answer review to reinforce conceptual understanding',
      'Balanced mix of theory, output prediction, and applied logic',
    ],
    icon: CheckSquare,
  },
  {
    id: 'text-based-interviews',
    title: 'Text-Based Interviews',
    shortDesc:
      'Articulate structured written answers in a calm, distraction-free workspace designed for deep technical thinking.',
    longDesc:
      'Practice expressing complex ideas in writing—ideal for asynchronous assessments, written technical rounds, and refining your thought process before speaking.',
    highlights: [
      'Distraction-free writing interface for focused responses',
      'Structured prompts encouraging concise, well-reasoned answers',
      'Reviewable written transcripts to refine clarity over time',
    ],
    icon: MessageSquareText,
  },
  {
    id: 'resume-based',
    title: 'Resume-Based Preparation',
    shortDesc:
      'Turn your own projects, skills, and coursework into tailored interview discussions so nothing on your resume catches you off guard.',
    longDesc:
      'Prepare specifically around the experiences, tech stack, and projects listed on your resume—the exact areas interviewers probe most closely.',
    highlights: [
      'Questions centered on your projects, tools, and architecture choices',
      'Practice defending technical decisions and project outcomes',
      'Aligns academic background, stream, and skills with target roles',
    ],
    icon: FileText,
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose Your Preparation',
    description:
      'Select your preparation track—Subject-Based, Technical, HR, MCQ, Text-Based, or Resume-Based—aligned with your skills and goals.',
    icon: SlidersHorizontal,
  },
  {
    step: '02',
    title: 'Practice Your Interview',
    description:
      'Enter a clean, focused interview session designed to help you think clearly and respond without unnecessary distractions.',
    icon: PlayCircle,
  },
  {
    step: '03',
    title: 'Review Your Results',
    description:
      'Examine your answers, identify weak topics, and understand where your technical depth or communication can be stronger.',
    icon: ClipboardCheck,
  },
  {
    step: '04',
    title: 'Improve Your Performance',
    description:
      'Use structured feedback to revisit target subjects, refine your responses, and track measurable readiness across sessions.',
    icon: TrendingUp,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'All Key Interview Formats in One Place',
    description:
      'Move seamlessly between MCQ screening drills, subject fundamentals, HR rounds, text-based sessions, and resume discussions.',
    icon: Layers,
  },
  {
    title: 'Aligned With Your Academic & Skill Profile',
    description:
      'Designed around your education stream, coursework, and technical skills rather than generic, one-size-fits-all question lists.',
    icon: Target,
  },
  {
    title: 'Distraction-Free Practice Focus',
    description:
      'While the public site welcomes you with clarity, actual interview-taking screens stay calm, minimal, and focused on your thinking.',
    icon: Focus,
  },
  {
    title: 'Structured Improvement Loop',
    description:
      'Every session follows a repeatable cycle—choose, practice, review, and improve—turning nervous guesswork into consistent preparation.',
    icon: LineChart,
  },
];
