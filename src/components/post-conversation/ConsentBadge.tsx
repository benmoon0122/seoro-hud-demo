interface ConsentBadgeProps {
  state: 'ON' | 'OFF' | 'REQUEST';
}

export function ConsentBadge({ state }: ConsentBadgeProps) {
  const stateConfig = {
    ON: {
      dotColor: '#10B981',
      bgColor: 'rgba(16, 185, 129, 0.12)',
      textColor: '#10B981',
    },
    OFF: {
      dotColor: 'rgba(15, 23, 42, 0.3)',
      bgColor: 'rgba(15, 23, 42, 0.06)',
      textColor: 'rgba(15, 23, 42, 0.6)',
    },
    REQUEST: {
      dotColor: '#F59E0B',
      bgColor: 'rgba(245, 158, 11, 0.12)',
      textColor: '#F59E0B',
    },
  };

  const config = stateConfig[state];

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 12px',
        borderRadius: '999px',
        backgroundColor: config.bgColor,
      }}
    >
      <div
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: config.dotColor,
        }}
      />
      <span
        style={{
          fontSize: '12px',
          fontWeight: 600,
          lineHeight: '16px',
          color: config.textColor,
        }}
      >
        Consent {state}
      </span>
    </div>
  );
}
