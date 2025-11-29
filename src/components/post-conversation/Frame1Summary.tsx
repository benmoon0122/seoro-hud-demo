import { Check, Save } from 'lucide-react';
import { Chip } from './Chip';
import { FeelSpark } from './FeelSpark';

interface Frame1SummaryProps {
  onImproveClick: () => void;
  onPersonClick: () => void;
}

export function Frame1Summary({ onImproveClick, onPersonClick }: Frame1SummaryProps) {
  return (
    <div
      style={{
        width: '1280px',
        height: '800px',
        backgroundColor: '#F8FAFC',
        position: 'relative',
        overflow: 'hidden',
        margin: '0 auto',
      }}
    >
      {/* Watermark circle */}
      <div
        style={{
          position: 'absolute',
          left: '200px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          border: '1px solid rgba(2, 6, 23, 0.12)',
          opacity: 0.12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontSize: '14px',
            fontWeight: 500,
            color: '#0F172A',
            textAlign: 'center',
          }}
        >
          person in conversation
        </span>
      </div>

      {/* Two column layout */}
      <div style={{ display: 'flex', height: '100%', padding: '40px 50px' }}>
        {/* Left column - Transcript beats (muted) */}
        <div style={{ width: '780px', paddingRight: '36px' }}>
          <h1
            style={{
              fontSize: '38px',
              fontWeight: 600,
              lineHeight: '44px',
              color: '#0F172A',
              marginBottom: '20px',
            }}
          >
            Summary
          </h1>
          <p
            style={{
              fontSize: '20px',
              fontWeight: 600,
              lineHeight: '28px',
              color: 'rgba(15, 23, 42, 0.4)',
              marginBottom: '16px',
            }}
          >
            After the chat
          </p>

          {/* Muted transcript beats */}
          <div style={{ opacity: 0.3, marginTop: '28px' }}>
            <div style={{ marginBottom: '12px' }}>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'rgba(15, 23, 42, 0.6)',
                  marginBottom: '3px',
                }}
              >
                You
              </div>
              <div style={{ fontSize: '15px', lineHeight: '22px', color: '#0F172A' }}>
                hey! still good for dinner tonight?
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'rgba(15, 23, 42, 0.6)',
                  marginBottom: '3px',
                }}
              >
                Alex
              </div>
              <div style={{ fontSize: '15px', lineHeight: '22px', color: '#0F172A' }}>
                ugh honestly… today was brutal. had back-to-back meetings...
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'rgba(15, 23, 42, 0.6)',
                  marginBottom: '3px',
                }}
              >
                You
              </div>
              <div style={{ fontSize: '15px', lineHeight: '22px', color: '#0F172A' }}>
                totally get it—want to keep it chill or rain check?
              </div>
            </div>
          </div>
        </div>

        {/* Right column - Summary Card */}
        <div style={{ width: '414px' }}>
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '18px',
              border: '1px solid rgba(2, 6, 23, 0.12)',
              boxShadow: '0 8px 24px rgba(2, 6, 23, 0.06)',
              padding: '22px',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2
                style={{
                  fontSize: '20px',
                  fontWeight: 600,
                  lineHeight: '28px',
                  color: '#0F172A',
                }}
              >
                Conversation Summary
              </h2>
              <button
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '7px 14px',
                  borderRadius: '999px',
                  backgroundColor: '#2563EB',
                  color: 'white',
                  fontSize: '13px',
                  fontWeight: 500,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <Save size={13} />
                Save
              </button>
            </div>

            {/* Highlights */}
            <div style={{ marginBottom: '14px' }}>
              {[
                'Alex opened up about brutal workday (back-to-back meetings)',
                'You sensed stress and offered flexibility immediately',
                'Pivoted from restaurant → low-key tea walk at park',
                'Alex expressed relief: "that sounds way better"',
                'Finalized: Tuesday 7pm, park bench near fountain',
              ].map((highlight, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    gap: '8px',
                    marginBottom: '8px',
                    fontSize: '14px',
                    lineHeight: '20px',
                    color: '#0F172A',
                  }}
                >
                  <Check size={16} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            {/* Chips row */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '14px', flexWrap: 'wrap' }}>
              <Chip text="Action Items" count={2} />
              <Chip text="Decisions" count={1} />
              <Chip text="Follow-ups" count={1} />
            </div>

            {/* Summary paragraph */}
            <p
              style={{
                fontSize: '15px',
                lineHeight: '23px',
                color: '#0F172A',
                marginBottom: '14px',
              }}
            >
              You met Alex where they were—stressed, drained, needing ease. Instead of pushing the original plan, you pivoted fast and offered something gentler. They softened. Connection stayed intact, logistics got handled.
            </p>

            {/* Feel trend */}
            <div style={{ marginBottom: '14px' }}>
              <FeelSpark startLabel="stressed" endLabel="calmer" preset="stressed-calmer" />
            </div>

            {/* Footer */}
            <div
              style={{
                fontSize: '13px',
                fontWeight: 500,
                lineHeight: '18px',
                color: 'rgba(15, 23, 42, 0.6)',
                paddingTop: '12px',
                borderTop: '1px solid rgba(2, 6, 23, 0.12)',
              }}
            >
              Tap to save • Snooze • Clear
            </div>

            {/* Microcopy */}
            <p
              style={{
                fontSize: '11px',
                lineHeight: '14px',
                color: 'rgba(15, 23, 42, 0.5)',
                marginTop: '10px',
                fontStyle: 'italic',
              }}
            >
              Quick recap—no wall of text.
            </p>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <button
                onClick={onImproveClick}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  borderRadius: '10px',
                  backgroundColor: '#EF4444',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                What to improve
              </button>
              <button
                onClick={onPersonClick}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  borderRadius: '10px',
                  backgroundColor: 'white',
                  border: '1px solid rgba(2, 6, 23, 0.12)',
                  color: '#0F172A',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                View Alex
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
