import { motion } from 'motion/react';

interface UnderstandData {
  facialEmotion?: string;
  voiceEmotion?: string;
  keywords?: string[];
  topics?: string[];
  intent?: string;
}

interface UnderstandPanelProps {
  data: UnderstandData;
  isDark: boolean;
}

export function UnderstandPanel({ data, isDark }: UnderstandPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ 
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="backdrop-blur-[24px] border"
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '520px',
        backgroundColor: isDark ? 'var(--seoro-surface)' : 'var(--seoro-surface)',
        borderColor: isDark ? 'var(--seoro-surface-border)' : 'var(--seoro-surface-border)',
        borderRadius: 'var(--seoro-radius-lg)',
        padding: '24px',
        boxShadow: isDark 
          ? '0 20px 60px rgba(0, 0, 0, 0.35)' 
          : '0 20px 60px rgba(0, 0, 0, 0.12)',
        zIndex: 50,
      }}
    >
      {/* Header */}
      <div className="mb-4 pb-3 border-b" style={{ borderColor: 'var(--seoro-surface-border)' }}>
        <h3 
          style={{ 
            fontSize: '14px',
            fontWeight: 600,
            color: 'var(--seoro-accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          Understand
        </h3>
        <p
          style={{
            fontSize: '12px',
            color: 'var(--seoro-text-tertiary)',
            marginTop: '4px',
          }}
        >
          On-device processing • Real-time analysis
        </p>
      </div>

      {/* Analysis Grid */}
      <div className="space-y-3">
        {/* Facial Emotion */}
        {data.facialEmotion && (
          <div className="flex items-start gap-3">
            <div 
              className="flex items-center justify-center"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: '16px' }}>😟</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: 'var(--seoro-text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                Facial Expression
              </div>
              <div style={{ fontSize: '14px', color: 'var(--seoro-text-primary)', marginTop: '2px', fontWeight: 500 }}>
                {data.facialEmotion}
              </div>
            </div>
          </div>
        )}

        {/* Voice Emotion */}
        {data.voiceEmotion && (
          <div className="flex items-start gap-3">
            <div 
              className="flex items-center justify-center"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: '16px' }}>🎤</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: 'var(--seoro-text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                Voice Prosody
              </div>
              <div style={{ fontSize: '14px', color: 'var(--seoro-text-primary)', marginTop: '2px', fontWeight: 500 }}>
                {data.voiceEmotion}
              </div>
            </div>
          </div>
        )}

        {/* Keywords */}
        {data.keywords && data.keywords.length > 0 && (
          <div className="flex items-start gap-3">
            <div 
              className="flex items-center justify-center"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: '16px' }}>🔑</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: 'var(--seoro-text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                Keywords
              </div>
              <div className="flex flex-wrap gap-1.5" style={{ marginTop: '4px' }}>
                {data.keywords.map((keyword, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '12px',
                      color: 'var(--seoro-text-primary)',
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontWeight: 500,
                    }}
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Topics */}
        {data.topics && data.topics.length > 0 && (
          <div className="flex items-start gap-3">
            <div 
              className="flex items-center justify-center"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: '16px' }}>💬</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: 'var(--seoro-text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                Topics
              </div>
              <div style={{ fontSize: '14px', color: 'var(--seoro-text-primary)', marginTop: '2px', fontWeight: 500 }}>
                {data.topics.join(', ')}
              </div>
            </div>
          </div>
        )}

        {/* Intent */}
        {data.intent && (
          <div className="flex items-start gap-3">
            <div 
              className="flex items-center justify-center"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: '16px' }}>🎯</span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: 'var(--seoro-text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                Intent
              </div>
              <div style={{ fontSize: '14px', color: 'var(--seoro-text-primary)', marginTop: '2px', fontWeight: 500 }}>
                {data.intent}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
