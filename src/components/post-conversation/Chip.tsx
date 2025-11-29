interface ChipProps {
  text: string;
  count?: number;
  selected?: boolean;
  onClick?: () => void;
}

export function Chip({ text, count, selected = false, onClick }: ChipProps) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 16px',
        borderRadius: '999px',
        border: selected ? '1px solid #2563EB' : '1px solid rgba(2, 6, 23, 0.12)',
        backgroundColor: selected ? 'rgba(37, 99, 235, 0.08)' : 'white',
        fontSize: '14px',
        fontWeight: 500,
        lineHeight: '20px',
        color: selected ? '#2563EB' : '#0F172A',
        cursor: 'pointer',
        transition: 'all 180ms ease',
      }}
      onMouseEnter={(e) => {
        if (!selected) {
          e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.04)';
        }
      }}
      onMouseLeave={(e) => {
        if (!selected) {
          e.currentTarget.style.backgroundColor = 'white';
        }
      }}
    >
      {text}
      {count !== undefined && (
        <span
          style={{
            fontSize: '13px',
            fontWeight: 600,
            color: selected ? '#2563EB' : 'rgba(15, 23, 42, 0.6)',
          }}
        >
          {count}
        </span>
      )}
    </button>
  );
}
