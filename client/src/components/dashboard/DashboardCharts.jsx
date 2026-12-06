import { useState } from 'react';

const formatShortDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
};

export function ScoreTrendChart({ series = [] }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!series || series.length === 0) {
    return (
      <div className="admin-empty-state" style={{ padding: '28px 14px' }}>
        <p>Complete interviews to visualize your score trend over time.</p>
      </div>
    );
  }

  const width = 560;
  const height = 210;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const points = series.map((item, idx) => {
    const x =
      series.length === 1
        ? padLeft + innerW / 2
        : padLeft + (idx / (series.length - 1)) * innerW;
    const clampedPct = Math.min(100, Math.max(0, Number(item.percentage) || 0));
    const y = padTop + innerH - (clampedPct / 100) * innerH;
    return { ...item, x, y, pct: clampedPct };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    points.length >= 2
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
          padTop + innerH
        ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + innerH).toFixed(
          1
        )} Z`
      : '';

  const hovered = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div className="chart-wrap">
      {hovered && (
        <div className="chart-tooltip">
          <div>
            <strong>{hovered.pct}%</strong> ({hovered.mode?.toUpperCase()})
          </div>
          <div>{hovered.subjectName}</div>
          <div style={{ color: '#94a3b8' }}>{formatShortDate(hovered.date)}</div>
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="Interview score trend chart"
      >
        <defs>
          <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0, 25, 50, 75, 100].map((tick) => {
          const y = padTop + innerH - (tick / 100) * innerH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="rgba(148, 163, 184, 0.16)"
                strokeDasharray={tick === 0 ? undefined : '4 4'}
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#94a3b8"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {areaPath && <path d={areaPath} fill="url(#scoreAreaGrad)" />}

        {points.length >= 2 && (
          <path
            d={linePath}
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {points.map((pt, idx) => (
          <g
            key={pt.id || idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            style={{ cursor: 'pointer' }}
          >
            <circle
              cx={pt.x}
              cy={pt.y}
              r={hoveredIdx === idx ? 6.5 : 4.5}
              fill="#a855f7"
              stroke="#0e1024"
              strokeWidth="2"
            />
            <text
              x={pt.x}
              y={height - 8}
              textAnchor="middle"
              fontSize="10"
              fill="#94a3b8"
            >
              {formatShortDate(pt.date)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HorizontalBarList({ items = [], emptyText }) {
  if (!items || items.length === 0) {
    return (
      <div className="admin-empty-state" style={{ padding: '24px 12px' }}>
        <p>{emptyText || 'No completed data yet.'}</p>
      </div>
    );
  }

  return (
    <div className="hbar-list">
      {items.map((item) => {
        const pct = Math.min(100, Math.max(0, Number(item.value) || 0));
        return (
          <div key={item.label}>
            <div className="hbar-item-top">
              <span className="hbar-label">{item.label}</span>
              <span className="hbar-meta">
                <strong>{item.value}%</strong> ({item.sub})
              </span>
            </div>
            <div className="hbar-track">
              <div
                className="hbar-fill"
                style={{
                  width: `${pct}%`,
                  background: item.color || undefined,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
