function ResumeAnalysisVisual() {
  return (
    <svg
      viewBox="0 0 280 124"
      className="premium-visual-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="premResumeDoc"
          x1="50"
          y1="14"
          x2="180"
          y2="112"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#191d3f" />
          <stop offset="100%" stopColor="#0f1229" />
        </linearGradient>
        <linearGradient id="premScanBeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0" />
          <stop offset="50%" stopColor="#ead196" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="premScanGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0" />
          <stop offset="100%" stopColor="#ead196" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {/* Main Resume Sheet */}
      <rect
        x="48"
        y="12"
        width="134"
        height="100"
        rx="9"
        fill="url(#premResumeDoc)"
        stroke="rgba(167, 139, 250, 0.34)"
        strokeWidth="1.2"
      />
      {/* Header Avatar + Name Bars */}
      <circle
        cx="67"
        cy="30"
        r="8"
        fill="rgba(234, 209, 150, 0.22)"
        stroke="#e8ce8e"
        strokeWidth="1"
      />
      <rect
        x="82"
        y="24"
        width="54"
        height="5"
        rx="2.5"
        fill="#e2e8f0"
        fillOpacity="0.82"
      />
      <rect
        x="82"
        y="33"
        width="38"
        height="3.5"
        rx="1.75"
        fill="#94a3b8"
        fillOpacity="0.5"
      />

      {/* Highlighted Skill Pills */}
      <rect
        x="60"
        y="48"
        width="34"
        height="12"
        rx="6"
        fill="rgba(124, 58, 237, 0.34)"
        stroke="#a78bfa"
        strokeWidth="0.9"
        className="premium-resume-pill premium-resume-pill--1"
      />
      <rect
        x="99"
        y="48"
        width="42"
        height="12"
        rx="6"
        fill="rgba(232, 206, 142, 0.2)"
        stroke="#e8ce8e"
        strokeWidth="0.9"
        className="premium-resume-pill premium-resume-pill--2"
      />
      <rect
        x="146"
        y="48"
        width="24"
        height="12"
        rx="6"
        fill="rgba(124, 58, 237, 0.22)"
        stroke="rgba(167, 139, 250, 0.5)"
        strokeWidth="0.9"
        className="premium-resume-pill premium-resume-pill--3"
      />

      {/* Content Lines */}
      <rect
        x="60"
        y="69"
        width="106"
        height="4"
        rx="2"
        fill="#94a3b8"
        fillOpacity="0.35"
      />
      <rect
        x="60"
        y="79"
        width="88"
        height="4"
        rx="2"
        fill="#94a3b8"
        fillOpacity="0.28"
      />
      <rect
        x="60"
        y="89"
        width="96"
        height="4"
        rx="2"
        fill="#94a3b8"
        fillOpacity="0.24"
      />
      <rect
        x="60"
        y="99"
        width="64"
        height="4"
        rx="2"
        fill="rgba(232, 206, 142, 0.45)"
        className="premium-resume-pill premium-resume-pill--3"
      />

      {/* AI Scan Beam Overlay */}
      <g className="premium-visual-scan">
        <rect
          x="52"
          y="36"
          width="126"
          height="22"
          fill="url(#premScanGlow)"
        />
        <rect
          x="50"
          y="57"
          width="130"
          height="1.8"
          rx="0.9"
          fill="url(#premScanBeam)"
        />
      </g>

      {/* Right Floating Insight Callouts */}
      <g className="premium-resume-callout premium-resume-callout--1">
        <rect
          x="170"
          y="24"
          width="68"
          height="26"
          rx="7"
          fill="#151838"
          stroke="rgba(232, 206, 142, 0.48)"
          strokeWidth="1"
        />
        <circle cx="182" cy="37" r="3.5" fill="#4ade80" fillOpacity="0.88" />
        <rect
          x="190"
          y="32"
          width="38"
          height="4"
          rx="2"
          fill="#f8ebc7"
          fillOpacity="0.85"
        />
        <rect
          x="190"
          y="39"
          width="26"
          height="3"
          rx="1.5"
          fill="#94a3b8"
          fillOpacity="0.55"
        />
      </g>

      <g className="premium-resume-callout premium-resume-callout--2">
        <rect
          x="176"
          y="64"
          width="64"
          height="26"
          rx="7"
          fill="#151838"
          stroke="rgba(167, 139, 250, 0.45)"
          strokeWidth="1"
        />
        <circle cx="188" cy="77" r="3.5" fill="#e8ce8e" />
        <rect
          x="196"
          y="72"
          width="34"
          height="4"
          rx="2"
          fill="#ddd6fe"
          fillOpacity="0.85"
        />
        <rect
          x="196"
          y="79"
          width="22"
          height="3"
          rx="1.5"
          fill="#94a3b8"
          fillOpacity="0.55"
        />
      </g>
    </svg>
  );
}

function QuestionGenerationVisual() {
  return (
    <svg
      viewBox="0 0 280 124"
      className="premium-visual-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Back Floating Card */}
      <g className="premium-q-card-back">
        <rect
          x="42"
          y="16"
          width="156"
          height="72"
          rx="10"
          fill="#121533"
          stroke="rgba(167, 139, 250, 0.28)"
          strokeWidth="1"
        />
        <rect
          x="54"
          y="27"
          width="44"
          height="9"
          rx="4.5"
          fill="rgba(124, 58, 237, 0.28)"
        />
        <rect
          x="54"
          y="42"
          width="124"
          height="4.5"
          rx="2.25"
          fill="#cbd5e1"
          fillOpacity="0.3"
        />
        <rect
          x="54"
          y="51"
          width="96"
          height="4.5"
          rx="2.25"
          fill="#cbd5e1"
          fillOpacity="0.22"
        />
      </g>

      {/* Front Active Question Card */}
      <g className="premium-q-card-front">
        <rect
          x="68"
          y="34"
          width="172"
          height="76"
          rx="11"
          fill="#181b40"
          stroke="rgba(232, 206, 142, 0.46)"
          strokeWidth="1.2"
        />
        {/* Top Question Tag + Spark */}
        <rect
          x="82"
          y="46"
          width="54"
          height="12"
          rx="6"
          fill="rgba(232, 206, 142, 0.16)"
          stroke="rgba(232, 206, 142, 0.42)"
          strokeWidth="0.8"
        />
        <rect
          x="90"
          y="50.5"
          width="38"
          height="3"
          rx="1.5"
          fill="#f3e2b6"
          fillOpacity="0.88"
        />
        <path
          d="M220 44L221.7 48.3L226 50L221.7 51.7L220 56L218.3 51.7L214 50L218.3 48.3Z"
          fill="#e8ce8e"
          className="premium-q-sparkle"
        />

        {/* Generated Question Lines */}
        <rect
          x="82"
          y="67"
          width="140"
          height="5"
          rx="2.5"
          fill="#f8fafc"
          fillOpacity="0.84"
          className="premium-q-line premium-q-line--1"
        />
        <rect
          x="82"
          y="77"
          width="118"
          height="4.5"
          rx="2.25"
          fill="#cbd5e1"
          fillOpacity="0.56"
          className="premium-q-line premium-q-line--2"
        />

        {/* Context Pills */}
        <rect
          x="82"
          y="90"
          width="38"
          height="10"
          rx="5"
          fill="rgba(124, 58, 237, 0.28)"
          className="premium-q-line premium-q-line--3"
        />
        <rect
          x="125"
          y="90"
          width="46"
          height="10"
          rx="5"
          fill="rgba(124, 58, 237, 0.22)"
          className="premium-q-line premium-q-line--3"
        />
        <rect
          x="176"
          y="90"
          width="34"
          height="10"
          rx="5"
          fill="rgba(232, 206, 142, 0.18)"
          className="premium-q-line premium-q-line--3"
        />
      </g>
    </svg>
  );
}

function VoiceInterviewsVisual() {
  const waveBars = [
    { h: 14, dur: '2.2s', delay: '0ms' },
    { h: 24, dur: '1.9s', delay: '140ms' },
    { h: 36, dur: '2.35s', delay: '260ms' },
    { h: 22, dur: '2.05s', delay: '110ms' },
    { h: 42, dur: '2.4s', delay: '320ms' },
    { h: 28, dur: '1.85s', delay: '190ms' },
    { h: 16, dur: '2.15s', delay: '80ms' },
  ];

  return (
    <svg
      viewBox="0 0 280 124"
      className="premium-visual-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ambient Concentric Rings */}
      <circle
        cx="140"
        cy="62"
        r="46"
        stroke="rgba(167, 139, 250, 0.16)"
        strokeWidth="1"
        strokeDasharray="4 4"
        className="premium-voice-ring premium-voice-ring--outer"
      />
      <circle
        cx="140"
        cy="62"
        r="32"
        stroke="rgba(232, 206, 142, 0.28)"
        strokeWidth="1"
        className="premium-voice-ring premium-voice-ring--inner"
      />

      {/* Left Waveform Bars */}
      {waveBars.map((bar, idx) => {
        const x = 36 + idx * 10;
        const y = 62 - bar.h / 2;
        return (
          <rect
            key={`l-${idx}`}
            x={x}
            y={y}
            width="4.5"
            height={bar.h}
            rx="2.25"
            fill={idx % 2 === 0 ? '#a78bfa' : '#e8ce8e'}
            fillOpacity={0.55 + (idx % 3) * 0.14}
            className="premium-visual-wave-bar"
            style={{
              animationDuration: bar.dur,
              animationDelay: bar.delay,
            }}
          />
        );
      })}

      {/* Right Waveform Bars */}
      {[...waveBars].reverse().map((bar, idx) => {
        const x = 180 + idx * 10;
        const y = 62 - bar.h / 2;
        return (
          <rect
            key={`r-${idx}`}
            x={x}
            y={y}
            width="4.5"
            height={bar.h}
            rx="2.25"
            fill={idx % 2 === 0 ? '#e8ce8e' : '#a78bfa'}
            fillOpacity={0.55 + (idx % 3) * 0.14}
            className="premium-visual-wave-bar"
            style={{
              animationDuration: bar.dur,
              animationDelay: bar.delay,
            }}
          />
        );
      })}

      {/* Center Microphone Badge */}
      <g className="premium-voice-mic">
        <circle
          cx="140"
          cy="62"
          r="21"
          fill="#1a163b"
          stroke="rgba(232, 206, 142, 0.68)"
          strokeWidth="1.4"
        />
        <rect
          x="135"
          y="49"
          width="10"
          height="16"
          rx="5"
          stroke="#f4e1ad"
          strokeWidth="1.8"
        />
        <path
          d="M131 62C131 66.97 135.03 71 140 71C144.97 71 149 66.97 149 62"
          stroke="#f4e1ad"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M140 71V76M135 76H145"
          stroke="#f4e1ad"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function AnswerFeedbackVisual() {
  return (
    <svg
      viewBox="0 0 280 124"
      className="premium-visual-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Evaluation Card Surface */}
      <rect
        x="38"
        y="14"
        width="204"
        height="96"
        rx="11"
        fill="#141738"
        stroke="rgba(167, 139, 250, 0.34)"
        strokeWidth="1.1"
      />

      {/* User Answer Lines */}
      <rect
        x="52"
        y="25"
        width="76"
        height="4.5"
        rx="2.25"
        fill="#cbd5e1"
        fillOpacity="0.72"
      />
      <rect
        x="52"
        y="34"
        width="136"
        height="4"
        rx="2"
        fill="#94a3b8"
        fillOpacity="0.4"
      />
      <line
        x1="52"
        y1="47"
        x2="228"
        y2="47"
        stroke="rgba(148, 163, 184, 0.16)"
        strokeWidth="1"
      />

      {/* Criterion 1: Clarity */}
      <circle
        cx="59"
        cy="60"
        r="4"
        fill="#4ade80"
        fillOpacity="0.88"
        className="premium-fb-dot premium-fb-dot--1"
      />
      <rect
        x="69"
        y="57.5"
        width="44"
        height="4.5"
        rx="2.25"
        fill="#e2e8f0"
        fillOpacity="0.8"
      />
      <rect
        x="128"
        y="57.5"
        width="96"
        height="4.5"
        rx="2.25"
        fill="rgba(255, 255, 255, 0.08)"
      />
      <rect
        x="128"
        y="57.5"
        width="78"
        height="4.5"
        rx="2.25"
        fill="#8b5cf6"
        className="premium-fb-bar premium-fb-bar--1"
      />

      {/* Criterion 2: Completeness */}
      <circle
        cx="59"
        cy="76"
        r="4"
        fill="#e8ce8e"
        className="premium-fb-dot premium-fb-dot--2"
      />
      <rect
        x="69"
        y="73.5"
        width="50"
        height="4.5"
        rx="2.25"
        fill="#e2e8f0"
        fillOpacity="0.8"
      />
      <rect
        x="128"
        y="73.5"
        width="96"
        height="4.5"
        rx="2.25"
        fill="rgba(255, 255, 255, 0.08)"
      />
      <rect
        x="128"
        y="73.5"
        width="64"
        height="4.5"
        rx="2.25"
        fill="#e8ce8e"
        className="premium-fb-bar premium-fb-bar--2"
      />

      {/* Improvement Tip Pill */}
      <g className="premium-fb-tip">
        <rect
          x="52"
          y="88"
          width="176"
          height="14"
          rx="7"
          fill="rgba(232, 206, 142, 0.12)"
          stroke="rgba(232, 206, 142, 0.34)"
          strokeWidth="0.9"
        />
        <circle cx="62" cy="95" r="2.5" fill="#f3e2b6" />
        <rect
          x="70"
          y="93"
          width="112"
          height="3.8"
          rx="1.9"
          fill="#f3e2b6"
          fillOpacity="0.78"
        />
      </g>
    </svg>
  );
}

function ProgressInsightsVisual() {
  return (
    <svg
      viewBox="0 0 280 124"
      className="premium-visual-svg"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="premChartLine"
          x1="48"
          y1="86"
          x2="232"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="60%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#f3e2b6" />
        </linearGradient>
        <linearGradient
          id="premChartArea"
          x1="140"
          y1="26"
          x2="140"
          y2="104"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Chart Frame */}
      <rect
        x="38"
        y="14"
        width="204"
        height="96"
        rx="11"
        fill="#131636"
        stroke="rgba(167, 139, 250, 0.3)"
        strokeWidth="1.1"
      />

      {/* Subtle Horizontal Grid */}
      <line
        x1="52"
        y1="36"
        x2="228"
        y2="36"
        stroke="rgba(148, 163, 184, 0.12)"
        strokeDasharray="3 3"
      />
      <line
        x1="52"
        y1="60"
        x2="228"
        y2="60"
        stroke="rgba(148, 163, 184, 0.12)"
        strokeDasharray="3 3"
      />
      <line
        x1="52"
        y1="84"
        x2="228"
        y2="84"
        stroke="rgba(148, 163, 184, 0.14)"
      />

      {/* Subtle Vertical Bars */}
      <rect
        x="64"
        y="72"
        width="12"
        height="26"
        rx="3"
        fill="rgba(124, 58, 237, 0.24)"
        className="premium-chart-bar premium-chart-bar--1"
      />
      <rect
        x="98"
        y="64"
        width="12"
        height="34"
        rx="3"
        fill="rgba(124, 58, 237, 0.28)"
        className="premium-chart-bar premium-chart-bar--2"
      />
      <rect
        x="132"
        y="54"
        width="12"
        height="44"
        rx="3"
        fill="rgba(139, 92, 246, 0.3)"
        className="premium-chart-bar premium-chart-bar--3"
      />
      <rect
        x="166"
        y="42"
        width="12"
        height="56"
        rx="3"
        fill="rgba(192, 132, 252, 0.28)"
        className="premium-chart-bar premium-chart-bar--4"
      />
      <rect
        x="200"
        y="30"
        width="12"
        height="68"
        rx="3"
        fill="rgba(232, 206, 142, 0.26)"
        className="premium-chart-bar premium-chart-bar--5"
      />

      {/* Area + Smooth Ascending Trend Line */}
      <path
        d="M58 84C82 78 96 66 116 64C138 62 152 46 174 44C194 42 208 32 224 27V98H58V84Z"
        fill="url(#premChartArea)"
        className="premium-chart-area"
      />
      <path
        d="M58 84C82 78 96 66 116 64C138 62 152 46 174 44C194 42 208 32 224 27"
        stroke="url(#premChartLine)"
        strokeWidth="2.4"
        strokeLinecap="round"
        pathLength="1"
        className="premium-chart-line"
      />

      {/* Milestone Nodes */}
      <circle
        cx="58"
        cy="84"
        r="3.5"
        fill="#131636"
        stroke="#a78bfa"
        strokeWidth="1.8"
        className="premium-chart-node premium-chart-node--1"
      />
      <circle
        cx="116"
        cy="64"
        r="3.5"
        fill="#131636"
        stroke="#c084fc"
        strokeWidth="1.8"
        className="premium-chart-node premium-chart-node--2"
      />
      <circle
        cx="174"
        cy="44"
        r="3.5"
        fill="#131636"
        stroke="#e8ce8e"
        strokeWidth="1.8"
        className="premium-chart-node premium-chart-node--3"
      />
      <circle
        cx="224"
        cy="27"
        r="4.2"
        fill="#f3e2b6"
        stroke="#131636"
        strokeWidth="1.5"
        className="premium-chart-node premium-chart-node--4"
      />
    </svg>
  );
}

const VISUAL_BY_FEATURE_ID = {
  'ai-resume-analysis': ResumeAnalysisVisual,
  'smart-question-generation': QuestionGenerationVisual,
  'voice-mock-interviews': VoiceInterviewsVisual,
  'ai-answer-feedback': AnswerFeedbackVisual,
  'smart-progress-insights': ProgressInsightsVisual,
};

export function PremiumFeatureVisual({ featureId }) {
  const VisualComponent = VISUAL_BY_FEATURE_ID[featureId];
  if (!VisualComponent) return null;

  return (
    <div className="premium-feature-visual" aria-hidden="true">
      <VisualComponent />
    </div>
  );
}
