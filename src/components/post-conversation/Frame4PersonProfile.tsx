import { Check, TrendingUp, Volume2, Clock } from 'lucide-react';

interface Frame4PersonProfileProps {
  onBack: () => void;
}

export function Frame4PersonProfile({ onBack }: Frame4PersonProfileProps) {
  return (
    <div
      style={{
        width: '1280px',
        height: '800px',
        backgroundColor: '#F8FAFC',
        padding: '28px 50px 28px 50px',
        overflow: 'hidden',
        margin: '0 auto',
      }}
    >
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          marginBottom: '12px',
          padding: '6px 14px',
          borderRadius: '999px',
          border: '1px solid rgba(2, 6, 23, 0.12)',
          backgroundColor: 'white',
          fontSize: '12px',
          fontWeight: 500,
          color: '#0F172A',
          cursor: 'pointer',
        }}
      >
        ← Back to Person Memory
      </button>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
        <div
          style={{
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            backgroundColor: '#2563EB',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '20px',
            fontWeight: 600,
          }}
        >
          AC
        </div>
        <div>
          <h1
            style={{
              fontSize: '28px',
              fontWeight: 600,
              lineHeight: '34px',
              color: '#0F172A',
            }}
          >
            Alex Chen
          </h1>
          <p
            style={{
              fontSize: '13px',
              lineHeight: '18px',
              color: 'rgba(15, 23, 42, 0.6)',
            }}
          >
            Full profile • Friend • they/them
          </p>
        </div>
      </div>

      {/* Two columns */}
      <div style={{ display: 'flex', gap: '32px' }}>
        {/* Left column - Timeline */}
        <div style={{ width: '720px' }}>
          <h2
            style={{
              fontSize: '18px',
              fontWeight: 600,
              lineHeight: '24px',
              color: '#0F172A',
              marginBottom: '10px',
            }}
          >
            Timeline
          </h2>

          {/* Timeline cards - reduced to 2 */}
          {[
            {
              date: 'Nov 15, 2024',
              title: 'Dinner plans → tea walk pivot',
              highlights: [
                'Alex mentioned brutal workday, back-to-back meetings',
                'You offered to reschedule or go low-key',
                'Shifted from restaurant to casual park walk',
                'Confirmed Tuesday 7pm at park bench',
              ],
              cue: '"Want to keep it low-key?" after sensing exhaustion',
              outcome: 'Relief + appreciation. Plan became easier for both.',
            },
            {
              date: 'Nov 8, 2024',
              title: 'Weekend catch-up & new project excitement',
              highlights: [
                'Alex energized about new work project',
                'You asked follow-up: "What part are you most excited about?"',
                'They opened up about design process',
                'Made brunch plans for next week',
              ],
              cue: 'Follow the energy—ask deeper when they light up',
              outcome: 'Momentum built. Alex felt heard and excited.',
            },
          ].map((conversation, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                border: '1px solid rgba(2, 6, 23, 0.12)',
                boxShadow: '0 8px 24px rgba(2, 6, 23, 0.06)',
                padding: '12px',
                marginBottom: '10px',
              }}
            >
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 500,
                  lineHeight: '14px',
                  color: 'rgba(15, 23, 42, 0.6)',
                  marginBottom: '4px',
                }}
              >
                {conversation.date}
              </div>
              <h3
                style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  lineHeight: '20px',
                  color: '#0F172A',
                  marginBottom: '8px',
                }}
              >
                {conversation.title}
              </h3>

              <div style={{ marginBottom: '8px' }}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    lineHeight: '14px',
                    color: 'rgba(15, 23, 42, 0.7)',
                    marginBottom: '4px',
                  }}
                >
                  Highlights
                </div>
                {conversation.highlights.map((highlight, hIdx) => (
                  <div
                    key={hIdx}
                    style={{
                      display: 'flex',
                      gap: '5px',
                      marginBottom: '3px',
                      fontSize: '12px',
                      lineHeight: '16px',
                      color: '#0F172A',
                    }}
                  >
                    <Check size={13} color="#10B981" style={{ flexShrink: 0, marginTop: '1px' }} />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '10px',
                  paddingTop: '8px',
                  borderTop: '1px solid rgba(2, 6, 23, 0.08)',
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: 600,
                      lineHeight: '13px',
                      color: 'rgba(15, 23, 42, 0.6)',
                      marginBottom: '2px',
                    }}
                  >
                    Cue used
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      lineHeight: '16px',
                      color: '#2563EB',
                      fontWeight: 500,
                    }}
                  >
                    {conversation.cue}
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: 600,
                      lineHeight: '13px',
                      color: 'rgba(15, 23, 42, 0.6)',
                      marginBottom: '2px',
                    }}
                  >
                    Outcome
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      lineHeight: '16px',
                      color: '#10B981',
                      fontWeight: 500,
                    }}
                  >
                    {conversation.outcome}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right column - Insights */}
        <div style={{ width: '468px' }}>
          <h2
            style={{
              fontSize: '18px',
              fontWeight: 600,
              lineHeight: '24px',
              color: '#0F172A',
              marginBottom: '10px',
            }}
          >
            Insights
          </h2>

          {/* Emotion trend */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              border: '1px solid rgba(2, 6, 23, 0.12)',
              boxShadow: '0 8px 24px rgba(2, 6, 23, 0.06)',
              padding: '12px',
              marginBottom: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '8px' }}>
              <TrendingUp size={14} color="#2563EB" />
              <h3
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  lineHeight: '18px',
                  color: '#0F172A',
                }}
              >
                Emotion trend
              </h3>
            </div>
            <svg width="100%" height="50" viewBox="0 0 400 50" fill="none">
              <path
                d="M0,38 L80,35 L160,23 L240,20 L320,17 L400,14"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="0" cy="38" r="3" fill="#EF4444" />
              <circle cx="400" cy="14" r="3" fill="#10B981" />
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }}>
              <span style={{ fontSize: '10px', color: 'rgba(15, 23, 42, 0.6)' }}>3 weeks ago</span>
              <span style={{ fontSize: '10px', color: 'rgba(15, 23, 42, 0.6)' }}>Today</span>
            </div>
          </div>

          {/* Topics that light them up */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              border: '1px solid rgba(2, 6, 23, 0.12)',
              boxShadow: '0 8px 24px rgba(2, 6, 23, 0.06)',
              padding: '12px',
              marginBottom: '10px',
            }}
          >
            <h3
              style={{
                fontSize: '13px',
                fontWeight: 600,
                lineHeight: '18px',
                color: '#0F172A',
                marginBottom: '8px',
              }}
            >
              Topics that light them up
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {['New project at work', 'Outdoor plans', 'Design process', 'Thoughtful gestures'].map((topic, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '4px 8px',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(16, 185, 129, 0.12)',
                    fontSize: '11px',
                    fontWeight: 500,
                    color: '#10B981',
                  }}
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Preferred pace & tone */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              border: '1px solid rgba(2, 6, 23, 0.12)',
              boxShadow: '0 8px 24px rgba(2, 6, 23, 0.06)',
              padding: '12px',
              marginBottom: '10px',
            }}
          >
            <h3
              style={{
                fontSize: '13px',
                fontWeight: 600,
                lineHeight: '18px',
                color: '#0F172A',
                marginBottom: '10px',
              }}
            >
              Preferred pace & tone
            </h3>

            <div style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px' }}>
                <Clock size={13} color="rgba(15, 23, 42, 0.6)" />
                <span style={{ fontSize: '12px', fontWeight: 500, color: 'rgba(15, 23, 42, 0.7)' }}>
                  Pace
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: '5px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(2, 6, 23, 0.08)',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: '40%',
                    height: '100%',
                    borderRadius: '999px',
                    backgroundColor: '#2563EB',
                  }}
                />
              </div>
              <div style={{ fontSize: '10px', color: 'rgba(15, 23, 42, 0.6)', marginTop: '3px' }}>
                Slower pace preferred
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '5px' }}>
                <Volume2 size={13} color="rgba(15, 23, 42, 0.6)" />
                <span style={{ fontSize: '12px', fontWeight: 500, color: 'rgba(15, 23, 42, 0.7)' }}>
                  Tone
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: '5px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(2, 6, 23, 0.08)',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: '75%',
                    height: '100%',
                    borderRadius: '999px',
                    backgroundColor: '#10B981',
                  }}
                />
              </div>
              <div style={{ fontSize: '10px', color: 'rgba(15, 23, 42, 0.6)', marginTop: '3px' }}>
                Warm tone resonates
              </div>
            </div>
          </div>

          {/* Patterns */}
          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              border: '1px solid rgba(2, 6, 23, 0.12)',
              boxShadow: '0 8px 24px rgba(2, 6, 23, 0.06)',
              padding: '12px',
              marginBottom: '10px',
            }}
          >
            <h3
              style={{
                fontSize: '13px',
                fontWeight: 600,
                lineHeight: '18px',
                color: '#0F172A',
                marginBottom: '8px',
              }}
            >
              Patterns you've noticed
            </h3>
            <ul style={{ margin: 0, paddingLeft: '16px' }}>
              <li
                style={{
                  fontSize: '12px',
                  lineHeight: '16px',
                  color: '#0F172A',
                  marginBottom: '3px',
                }}
              >
                Work stress peaks mid-week (Tues–Thurs)
              </li>
              <li
                style={{
                  fontSize: '12px',
                  lineHeight: '16px',
                  color: '#0F172A',
                  marginBottom: '3px',
                }}
              >
                Needs flexibility when overwhelmed
              </li>
              <li
                style={{
                  fontSize: '12px',
                  lineHeight: '16px',
                  color: '#0F172A',
                  marginBottom: '3px',
                }}
              >
                Opens up after first 10 min of low-pressure chat
              </li>
            </ul>
          </div>

          {/* Next best move */}
          <button
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '10px',
              backgroundColor: '#EF4444',
              color: 'white',
              fontSize: '14px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              marginBottom: '10px',
            }}
          >
            Generate next best move
          </button>

          {/* Privacy line */}
          <p
            style={{
              fontSize: '10px',
              lineHeight: '13px',
              color: 'rgba(15, 23, 42, 0.5)',
              fontStyle: 'italic',
            }}
          >
            All processing happens on-device. No raw conversations leave your glasses.
          </p>
        </div>
      </div>
    </div>
  );
}
