interface FeelSparkProps {
  startLabel: string;
  endLabel: string;
  preset?: 'stressed-calmer' | 'neutral' | 'energized';
}

export function FeelSpark({ startLabel, endLabel, preset = 'stressed-calmer' }: FeelSparkProps) {
  // Generate simple sparkline path based on preset
  const paths = {
    'stressed-calmer': 'M0,20 L10,18 L20,15 L30,12 L40,8 L50,5',
    'neutral': 'M0,12 L10,13 L20,12 L30,11 L40,12 L50,12',
    'energized': 'M0,15 L10,12 L20,10 L30,7 L40,5 L50,3',
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <span
        style={{
          fontSize: '14px',
          fontWeight: 500,
          lineHeight: '20px',
          color: 'rgba(15, 23, 42, 0.6)',
        }}
      >
        {startLabel}
      </span>

      <svg width="50" height="24" viewBox="0 0 50 24" fill="none">
        <path
          d={paths[preset]}
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      <span
        style={{
          fontSize: '14px',
          fontWeight: 500,
          lineHeight: '20px',
          color: 'rgba(15, 23, 42, 0.6)',
        }}
      >
        {endLabel}
      </span>
    </div>
  );
}
