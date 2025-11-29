interface CoachingTileProps {
  title: string;
  badge: string;
  badgeColor: string;
  observation: string;
  suggestion: string;
  state?: 'info' | 'success' | 'muted';
}

export function CoachingTile({
  title,
  badge,
  badgeColor,
  observation,
  suggestion,
  state = 'info',
}: CoachingTileProps) {
  const opacity = state === 'muted' ? 0.5 : 1;

  return (
    <div
      style={{
        padding: '14px',
        borderRadius: '14px',
        border: '1px solid rgba(2, 6, 23, 0.12)',
        backgroundColor: 'white',
        boxShadow: '0 8px 24px rgba(2, 6, 23, 0.06)',
        opacity,
        transition: 'all 180ms ease',
        minHeight: '145px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
        <span
          style={{
            fontSize: '13px',
            fontWeight: 600,
            lineHeight: '18px',
            color: '#0F172A',
          }}
        >
          {title}
        </span>
        <span
          style={{
            padding: '2px 6px',
            borderRadius: '4px',
            backgroundColor: badgeColor,
            fontSize: '9px',
            fontWeight: 600,
            lineHeight: '12px',
            color: 'white',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {badge}
        </span>
      </div>

      <div
        style={{
          fontSize: '12px',
          lineHeight: '18px',
          color: 'rgba(15, 23, 42, 0.7)',
          marginBottom: '8px',
        }}
      >
        {observation}
      </div>

      <div
        style={{
          fontSize: '12px',
          lineHeight: '18px',
          color: '#0F172A',
          fontWeight: 500,
          marginTop: 'auto',
        }}
      >
        → Try: <span style={{ fontStyle: 'italic' }}>"{suggestion}"</span>
      </div>
    </div>
  );
}
