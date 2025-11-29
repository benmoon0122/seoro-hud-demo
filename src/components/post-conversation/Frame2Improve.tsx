import { CoachingTile } from './CoachingTile';
import { Chip } from './Chip';

interface Frame2ImproveProps {
  onBack: () => void;
}

export function Frame2Improve({ onBack }: Frame2ImproveProps) {
  return (
    <div
      style={{
        width: '1280px',
        height: '800px',
        backgroundColor: '#F8FAFC',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        margin: '0 auto',
      }}
    >
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          position: 'absolute',
          top: '40px',
          left: '40px',
          padding: '10px 20px',
          borderRadius: '999px',
          border: '1px solid rgba(2, 6, 23, 0.12)',
          backgroundColor: 'white',
          fontSize: '14px',
          fontWeight: 500,
          color: '#0F172A',
          cursor: 'pointer',
        }}
      >
        ← Back to Summary
      </button>

      {/* Centered card */}
      <div
        style={{
          width: '1080px',
          backgroundColor: 'white',
          borderRadius: '20px',
          border: '1px solid rgba(2, 6, 23, 0.12)',
          boxShadow: '0 8px 24px rgba(2, 6, 23, 0.06)',
          padding: '40px',
        }}
      >
        {/* Header */}
        <h2
          style={{
            fontSize: '24px',
            fontWeight: 600,
            lineHeight: '32px',
            color: '#0F172A',
            marginBottom: '32px',
            textAlign: 'center',
          }}
        >
          How to show up better next time
        </h2>

        {/* 2x2 Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px',
            marginBottom: '24px',
          }}
        >
          <CoachingTile
            title="Tone"
            badge="ADJUST"
            badgeColor="#F59E0B"
            observation="Started upbeat when Alex sounded drained."
            suggestion="Match their emotional baseline first, then slowly lift if they do."
          />

          <CoachingTile
            title="Pace"
            badge="WATCH"
            badgeColor="#2563EB"
            observation="You moved to logistics fast (meeting time/place)."
            suggestion="Pause after they share something hard—let them breathe."
          />

          <CoachingTile
            title="Listening ratio"
            badge="GOOD"
            badgeColor="#10B981"
            observation="You 52% / Them 48%. Pretty balanced."
            suggestion="You're close—try giving them just 5% more airtime when stressed."
          />

          <CoachingTile
            title="Question depth"
            badge="DEEPEN"
            badgeColor="#9333EA"
            observation="You asked 'how was your day' but didn't follow the thread."
            suggestion="When they say 'brutal,' try: 'What made it feel that way?'"
          />
        </div>

        {/* Chip row */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '16px' }}>
          <Chip text="Save as reminders" />
          <Chip text="Mute this feedback" />
        </div>

        {/* Caption */}
        <p
          style={{
            fontSize: '14px',
            lineHeight: '20px',
            fontWeight: 500,
            color: 'rgba(15, 23, 42, 0.6)',
            textAlign: 'center',
          }}
        >
          These tips appear as tiny cues next time you talk.
        </p>
      </div>
    </div>
  );
}
