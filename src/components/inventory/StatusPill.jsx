import { STATUS } from '../../data/inventoryData';

const CONFIG = {
  [STATUS.IN_SHOWROOM]: {
    bg:   'rgba(16, 185, 129, 0.12)',
    dot:  '#34D399',
    text: '#34D399',
    label: 'In Showroom',
  },
  [STATUS.ENROUTE]: {
    bg:   'rgba(245, 158, 11, 0.12)',
    dot:  '#FBBF24',
    text: '#FBBF24',
    label: 'Enroute',
  },
  [STATUS.SOURCED]: {
    bg:   'rgba(0, 85, 255, 0.15)',
    dot:  '#60A5FA',
    text: '#60A5FA',
    label: 'Sourced to Order',
  },
};

export default function StatusPill({ status, size = 'sm' }) {
  const cfg = CONFIG[status] ?? CONFIG[STATUS.IN_SHOWROOM];
  const isLg = size === 'lg';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: cfg.bg,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: `1px solid ${cfg.dot}22`,
        borderRadius: '2px',
        padding: isLg ? '6px 12px' : '4px 10px',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: isLg ? '11px' : '10px',
        fontWeight: 500,
        letterSpacing: '0.10em',
        color: cfg.text,
        whiteSpace: 'nowrap',
      }}
    >
      {/* Pulse dot */}
      <span
        style={{
          width: isLg ? '6px' : '5px',
          height: isLg ? '6px' : '5px',
          borderRadius: '50%',
          background: cfg.dot,
          flexShrink: 0,
          boxShadow: `0 0 6px ${cfg.dot}88`,
        }}
      />
      {cfg.label}
    </span>
  );
}
