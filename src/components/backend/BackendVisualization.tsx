import { Brain, Mic, Zap, Eye, Volume2, MessageSquare, Target, Lightbulb } from 'lucide-react';
import { LiveTypingText } from '../LiveTypingText';
import { useMemo } from 'react';

interface UnderstandData {
  facialEmotion?: string;
  voiceEmotion?: string;
  keywords?: string[];
  topics?: string[];
  intent?: string;
}

interface BackendVisualizationProps {
  currentPhase: 'sense' | 'understand' | 'cue' | 'idle';
  currentSentence: string;
  currentSpeaker: 'alex' | 'you';
  understandData?: UnderstandData | null;
  cue?: string;
  feeling?: string;
  typingProgress?: number;
}

export function BackendVisualization({
  currentPhase,
  currentSentence,
  currentSpeaker,
  understandData,
  cue,
  feeling,
  typingProgress = 0,
}: BackendVisualizationProps) {
  // Calculate visible text based on typing progress (synchronized with HUD)
  const visibleText = useMemo(() => {
    if (!currentSentence) return "";
    const charCount = Math.floor((currentSentence.length * typingProgress) / 100);
    return currentSentence.slice(0, charCount);
  }, [currentSentence, typingProgress]);

  return (
    <div
      style={{
        width: '1280px',
        height: '800px',
        backgroundColor: '#F8FAFC',
        position: 'relative',
        overflow: 'hidden',
        margin: '0 auto',
        padding: '40px',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1
          style={{
            fontSize: '32px',
            fontWeight: 600,
            lineHeight: '40px',
            color: '#0F172A',
            marginBottom: '8px',
          }}
        >
          Backend Processing
        </h1>
        <p
          style={{
            fontSize: '16px',
            lineHeight: '24px',
            color: 'rgba(15, 23, 42, 0.6)',
          }}
        >
          On-device AI pipeline • SENSE → UNDERSTAND → CUE
        </p>
      </div>

      {/* Three phase pipeline */}
      <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
        {/* SENSE Phase */}
        <div
          style={{
            flex: 1,
            padding: '24px',
            borderRadius: '16px',
            border: '2px solid',
            borderColor: currentPhase === 'sense' ? '#3B82F6' : 'rgba(15, 23, 42, 0.12)',
            backgroundColor: currentPhase === 'sense' ? 'rgba(59, 130, 246, 0.08)' : 'white',
            transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: currentPhase === 'sense' ? '0 4px 20px rgba(59, 130, 246, 0.15)' : '0 2px 8px rgba(2, 6, 23, 0.04)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: currentPhase === 'sense' ? '#3B82F6' : 'rgba(15, 23, 42, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
                transform: currentPhase === 'sense' ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              <Eye size={20} color={currentPhase === 'sense' ? 'white' : 'rgba(15, 23, 42, 0.4)'} />
            </div>
            <h3
              style={{
                fontSize: '18px',
                fontWeight: 600,
                lineHeight: '24px',
                color: currentPhase === 'sense' ? '#3B82F6' : 'rgba(15, 23, 42, 0.5)',
                transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              SENSE
            </h3>
          </div>
          <p
            style={{
              fontSize: '13px',
              lineHeight: '18px',
              color: 'rgba(15, 23, 42, 0.5)',
              marginBottom: '12px',
            }}
          >
            Capturing multimodal signals
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <SenseIndicator icon={<Mic size={14} />} label="Voice prosody" active={currentPhase === 'sense'} />
            <SenseIndicator icon={<Eye size={14} />} label="Facial expression" active={currentPhase === 'sense'} />
            <SenseIndicator icon={<MessageSquare size={14} />} label="Live transcript" active={currentPhase === 'sense'} />
          </div>
        </div>

        {/* UNDERSTAND Phase */}
        <div
          style={{
            flex: 1,
            padding: '24px',
            borderRadius: '16px',
            border: '2px solid',
            borderColor: currentPhase === 'understand' ? '#8B5CF6' : 'rgba(15, 23, 42, 0.12)',
            backgroundColor: currentPhase === 'understand' ? 'rgba(139, 92, 246, 0.08)' : 'white',
            transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: currentPhase === 'understand' ? '0 4px 20px rgba(139, 92, 246, 0.15)' : '0 2px 8px rgba(2, 6, 23, 0.04)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: currentPhase === 'understand' ? '#8B5CF6' : 'rgba(15, 23, 42, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
                transform: currentPhase === 'understand' ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              <Brain size={20} color={currentPhase === 'understand' ? 'white' : 'rgba(15, 23, 42, 0.4)'} />
            </div>
            <h3
              style={{
                fontSize: '18px',
                fontWeight: 600,
                lineHeight: '24px',
                color: currentPhase === 'understand' ? '#8B5CF6' : 'rgba(15, 23, 42, 0.5)',
                transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              UNDERSTAND
            </h3>
          </div>
          <p
            style={{
              fontSize: '13px',
              lineHeight: '18px',
              color: 'rgba(15, 23, 42, 0.5)',
              marginBottom: '12px',
            }}
          >
            Extract meaning & context
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <SenseIndicator icon={<Target size={14} />} label="Extract topics" active={currentPhase === 'understand'} />
            <SenseIndicator icon={<Target size={14} />} label="Detect intent" active={currentPhase === 'understand'} />
            <SenseIndicator icon={<Target size={14} />} label="Assess engagement" active={currentPhase === 'understand'} />
          </div>
        </div>

        {/* CUE Phase */}
        <div
          style={{
            flex: 1,
            padding: '24px',
            borderRadius: '16px',
            border: '2px solid',
            borderColor: currentPhase === 'cue' ? '#10B981' : 'rgba(15, 23, 42, 0.12)',
            backgroundColor: currentPhase === 'cue' ? 'rgba(16, 185, 129, 0.08)' : 'white',
            transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: currentPhase === 'cue' ? '0 4px 20px rgba(16, 185, 129, 0.15)' : '0 2px 8px rgba(2, 6, 23, 0.04)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: currentPhase === 'cue' ? '#10B981' : 'rgba(15, 23, 42, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
                transform: currentPhase === 'cue' ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              <Lightbulb size={20} color={currentPhase === 'cue' ? 'white' : 'rgba(15, 23, 42, 0.4)'} />
            </div>
            <h3
              style={{
                fontSize: '18px',
                fontWeight: 600,
                lineHeight: '24px',
                color: currentPhase === 'cue' ? '#10B981' : 'rgba(15, 23, 42, 0.5)',
                transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              CUE
            </h3>
          </div>
          <p
            style={{
              fontSize: '13px',
              lineHeight: '18px',
              color: 'rgba(15, 23, 42, 0.5)',
              marginBottom: '12px',
            }}
          >
            Actionable suggestions
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <SenseIndicator icon={<Zap size={14} />} label="Generate cue" active={currentPhase === 'cue'} />
            <SenseIndicator icon={<Zap size={14} />} label="Display in HUD" active={currentPhase === 'cue'} />
            <SenseIndicator icon={<Zap size={14} />} label="≤90 characters" active={currentPhase === 'cue'} />
          </div>
        </div>
      </div>

      {/* Current Data Display */}
      <div style={{ display: 'flex', gap: '24px', height: '360px' }}>
        {/* Input */}
        <div
          style={{
            flex: 1,
            padding: '24px',
            borderRadius: '16px',
            backgroundColor: 'white',
            border: '1px solid rgba(15, 23, 42, 0.12)',
            boxShadow: '0 4px 12px rgba(2, 6, 23, 0.04)',
          }}
        >
          <h4
            style={{
              fontSize: '14px',
              fontWeight: 600,
              lineHeight: '20px',
              color: 'rgba(15, 23, 42, 0.6)',
              marginBottom: '12px',
            }}
          >
            INPUT
          </h4>
          <div
            style={{
              padding: '16px',
              borderRadius: '12px',
              backgroundColor: 'rgba(15, 23, 42, 0.02)',
              border: '1px solid rgba(15, 23, 42, 0.08)',
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 600,
                lineHeight: '14px',
                color: 'rgba(15, 23, 42, 0.5)',
                marginBottom: '6px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              {currentSpeaker === 'you' ? 'You' : 'Alex'}
            </div>
            <div
              style={{
                fontSize: '16px',
                lineHeight: '24px',
                color: '#0F172A',
                minHeight: '24px',
              }}
            >
              {currentSentence ? (
                <>
                  {visibleText}
                  {typingProgress < 100 && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: '2px',
                        height: '1em',
                        backgroundColor: 'currentColor',
                        marginLeft: '2px',
                        animation: 'blink 1s infinite',
                      }}
                    />
                  )}
                  <style>{`
                    @keyframes blink {
                      0%, 49% { opacity: 1; }
                      50%, 100% { opacity: 0; }
                    }
                  `}</style>
                </>
              ) : (
                <span style={{ color: 'rgba(15, 23, 42, 0.4)', fontStyle: 'italic' }}>
                  Waiting for input...
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Analysis */}
        <div
          style={{
            flex: 1,
            padding: '24px',
            borderRadius: '16px',
            backgroundColor: 'white',
            border: '1px solid rgba(15, 23, 42, 0.12)',
            boxShadow: '0 4px 12px rgba(2, 6, 23, 0.04)',
            opacity: currentPhase === 'understand' || currentPhase === 'cue' ? 1 : 0.4,
            transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
            transform: currentPhase === 'understand' || currentPhase === 'cue' ? 'translateY(0)' : 'translateY(4px)',
          }}
        >
          <h4
            style={{
              fontSize: '14px',
              fontWeight: 600,
              lineHeight: '20px',
              color: '#8B5CF6',
              marginBottom: '12px',
            }}
          >
            ANALYSIS
          </h4>
          {understandData ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {understandData.facialEmotion && (
                <AnalysisItem label="Facial" value={understandData.facialEmotion} />
              )}
              {understandData.voiceEmotion && (
                <AnalysisItem label="Voice" value={understandData.voiceEmotion} />
              )}
              {understandData.topics && understandData.topics.length > 0 && (
                <AnalysisItem label="Topics" value={understandData.topics.join(', ')} />
              )}
              {understandData.intent && (
                <AnalysisItem label="Intent" value={understandData.intent} />
              )}
            </div>
          ) : (
            <div
              style={{
                fontSize: '13px',
                lineHeight: '18px',
                color: 'rgba(15, 23, 42, 0.4)',
                fontStyle: 'italic',
              }}
            >
              No analysis data yet
            </div>
          )}
        </div>

        {/* Output */}
        <div
          style={{
            flex: 1,
            padding: '24px',
            borderRadius: '16px',
            backgroundColor: 'white',
            border: '1px solid rgba(15, 23, 42, 0.12)',
            boxShadow: '0 4px 12px rgba(2, 6, 23, 0.04)',
            opacity: currentPhase === 'cue' ? 1 : 0.4,
            transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
            transform: currentPhase === 'cue' ? 'translateY(0)' : 'translateY(4px)',
          }}
        >
          <h4
            style={{
              fontSize: '14px',
              fontWeight: 600,
              lineHeight: '20px',
              color: '#10B981',
              marginBottom: '12px',
            }}
          >
            OUTPUT
          </h4>
          {cue && feeling ? (
            <div>
              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.15)',
                  marginBottom: '10px',
                }}
              >
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    lineHeight: '14px',
                    color: 'rgba(15, 23, 42, 0.5)',
                    marginBottom: '4px',
                  }}
                >
                  FEELING READ
                </div>
                <div
                  style={{
                    fontSize: '14px',
                    lineHeight: '20px',
                    color: '#10B981',
                    fontStyle: 'italic',
                  }}
                >
                  <LiveTypingText text={feeling} speed={35} />
                </div>
              </div>
              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.15)',
                }}
              >
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    lineHeight: '14px',
                    color: 'rgba(15, 23, 42, 0.5)',
                    marginBottom: '4px',
                  }}
                >
                  CUE
                </div>
                <div
                  style={{
                    fontSize: '14px',
                    lineHeight: '20px',
                    color: '#0F172A',
                  }}
                >
                  <LiveTypingText text={cue} speed={35} />
                </div>
              </div>
            </div>
          ) : (
            <div
              style={{
                fontSize: '13px',
                lineHeight: '18px',
                color: 'rgba(15, 23, 42, 0.4)',
                fontStyle: 'italic',
              }}
            >
              No cue generated yet
            </div>
          )}
        </div>
      </div>

      {/* Privacy notice */}
      <div
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '40px',
          right: '40px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: '12px',
            lineHeight: '16px',
            color: 'rgba(15, 23, 42, 0.4)',
            fontStyle: 'italic',
          }}
        >
          🔒 All processing happens on-device • Zero data leaves your AR glasses • Privacy-first architecture
        </p>
      </div>
    </div>
  );
}

function SenseIndicator({ icon, label, active }: { icon: React.ReactNode; label: string; active: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 10px',
        borderRadius: '8px',
        backgroundColor: active ? 'rgba(15, 23, 42, 0.06)' : 'transparent',
        transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
        transform: active ? 'translateX(4px)' : 'translateX(0)',
      }}
    >
      <div style={{ color: active ? '#0F172A' : 'rgba(15, 23, 42, 0.3)', display: 'flex', alignItems: 'center' }}>
        {icon}
      </div>
      <span
        style={{
          fontSize: '12px',
          lineHeight: '16px',
          color: active ? '#0F172A' : 'rgba(15, 23, 42, 0.4)',
          transition: 'all 600ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {label}
      </span>
    </div>
  );
}

function AnalysisItem({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        padding: '10px',
        borderRadius: '8px',
        backgroundColor: 'rgba(15, 23, 42, 0.02)',
        border: '1px solid rgba(15, 23, 42, 0.08)',
        animation: 'fadeInUp 600ms cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div
        style={{
          fontSize: '10px',
          fontWeight: 600,
          lineHeight: '13px',
          color: 'rgba(15, 23, 42, 0.5)',
          marginBottom: '4px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: '13px',
          lineHeight: '18px',
          color: '#0F172A',
          animation: 'fadeIn 400ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {value}
      </div>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
