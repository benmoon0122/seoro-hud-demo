interface CuePillProps {
  text: string;
  icon?: React.ReactNode;
  state?: 'idle' | 'accepted' | 'expired';
}

export function CuePill({ text, icon, state = 'idle' }: CuePillProps) {
  const stateColors = {
    idle: 'rgba(15, 23, 42, 0.08)',
    accepted: 'rgba(16, 185, 129, 0.12)',
    expired: 'rgba(15, 23, 42, 0.04)',
  };

  const textColors = {
    idle: '#0F172A',
    accepted: '#10B981',
    expired: 'rgba(15, 23, 42, 0.4)',
  };

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 14px',
        borderRadius: '999px',
        backgroundColor: stateColors[state],
        fontSize: '14px',
        fontWeight: 500,
        lineHeight: '20px',
        color: textColors[state],
        transition: 'all 180ms ease',
      }}
    >
      {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
      {text}
    </div>
  );
}
