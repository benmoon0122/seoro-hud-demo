import { motion } from 'motion/react';

interface SummaryLiteProps {
  isDark: boolean;
  bullets: string[];
  actions?: number;
  decisions?: number;
  followUps?: number;
}

export function SummaryLite({ 
  isDark, 
  bullets,
  actions = 0,
  decisions = 0,
  followUps = 0,
}: SummaryLiteProps) {
  return (
    <div
      className="relative"
      style={{
        minWidth: '420px',
        maxWidth: '540px',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        backdropFilter: 'blur(40px) saturate(180%)',
        WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        borderRadius: '20px',
        padding: '20px 24px',
        border: '1px solid rgba(255, 255, 255, 0.8)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.06)',
      }}
    >
      {/* Glossy highlights */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.4) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          width: '1px',
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.4) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: '100px',
          height: '100px',
          background: 'radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.6) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Title */}
      <h3 
        style={{
          fontSize: '20px',
          fontWeight: 600,
          lineHeight: 1.35,
          color: 'rgba(0, 0, 0, 0.9)',
          marginBottom: '16px',
        }}
      >
        Summary
      </h3>

      {/* Bullets */}
      <div className="space-y-3 mb-4">
        {bullets.slice(0, 5).map((bullet, idx) => (
          <motion.div
            key={`${bullet}-${idx}`}
            layout
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ 
              delay: idx * 0.03,
              duration: 0.2,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="flex items-start gap-3"
          >
            <div 
              style={{
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                marginTop: '10px',
                flexShrink: 0,
              }}
            />
            <span 
              style={{
                fontSize: '18px',
                fontWeight: 500,
                lineHeight: 1.35,
                color: 'rgba(0, 0, 0, 0.9)',
                maxWidth: '42ch',
              }}
            >
              {bullet}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Chips Row */}
      {(actions > 0 || decisions > 0 || followUps > 0) && (
        <div 
          className="flex items-center gap-2 pt-3 border-t" 
          style={{ 
            borderColor: 'rgba(0, 0, 0, 0.1)',
          }}
        >
          {actions > 0 && (
            <div 
              className="flex items-center gap-1"
              style={{
                fontSize: '12px',
                fontWeight: 500,
                color: 'rgba(0, 0, 0, 0.7)',
                backgroundColor: 'rgba(0, 0, 0, 0.05)',
                padding: '4px 10px',
                borderRadius: '12px',
                border: '1px solid rgba(0, 0, 0, 0.08)',
              }}
            >
              <span>Actions</span>
              <span style={{ opacity: 0.6 }}>({actions})</span>
            </div>
          )}
          {decisions > 0 && (
            <div 
              className="flex items-center gap-1"
              style={{
                fontSize: '12px',
                fontWeight: 500,
                color: 'rgba(0, 0, 0, 0.7)',
                backgroundColor: 'rgba(0, 0, 0, 0.05)',
                padding: '4px 10px',
                borderRadius: '12px',
                border: '1px solid rgba(0, 0, 0, 0.08)',
              }}
            >
              <span>Decisions</span>
              <span style={{ opacity: 0.6 }}>({decisions})</span>
            </div>
          )}
          {followUps > 0 && (
            <div 
              className="flex items-center gap-1"
              style={{
                fontSize: '12px',
                fontWeight: 500,
                color: 'rgba(0, 0, 0, 0.7)',
                backgroundColor: 'rgba(0, 0, 0, 0.05)',
                padding: '4px 10px',
                borderRadius: '12px',
                border: '1px solid rgba(0, 0, 0, 0.08)',
              }}
            >
              <span>Follow-ups</span>
              <span style={{ opacity: 0.6 }}>({followUps})</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
