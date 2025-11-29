import { motion, AnimatePresence } from 'motion/react';
import { Mic } from 'lucide-react';
import { useMemo } from 'react';

interface LiveTranscriptBarProps {
  currentUtterance: string;
  speaker: 'alex' | 'you';
  isDark: boolean;
  revealPct: number;
  isSpeaking: boolean;
}

export function LiveTranscriptBar({ 
  currentUtterance, 
  speaker, 
  isDark, 
  revealPct,
  isSpeaking,
}: LiveTranscriptBarProps) {
  // Calculate how many characters to show based on reveal percentage
  const visibleText = useMemo(() => {
    if (!currentUtterance) return "";
    const charCount = Math.floor((currentUtterance.length * revealPct) / 100);
    return currentUtterance.slice(0, charCount);
  }, [currentUtterance, revealPct]);

  const speakerLabel = speaker === 'you' ? 'You:' : 'Alex:';

  return (
    <div
      className="backdrop-blur-[14px] border shadow-lg overflow-hidden"
      style={{
        width: '720px',
        height: '56px',
        backgroundColor: isDark ? 'var(--seoro-surface)' : 'var(--seoro-surface)',
        borderColor: isDark ? 'var(--seoro-surface-border)' : 'var(--seoro-surface-border)',
        borderRadius: 'var(--seoro-radius-lg)',
        padding: '12px 16px',
        boxShadow: isDark 
          ? '0 10px 30px rgba(0, 0, 0, 0.25)' 
          : '0 10px 30px rgba(0, 0, 0, 0.08)',
        position: 'relative',
      }}
    >
      <div className="flex items-center gap-3 h-full">
        {/* Mic Icon */}
        <div className="flex-shrink-0 transition-colors duration-200">
          <Mic 
            size={16} 
            style={{ 
              color: isSpeaking ? 'var(--seoro-accent)' : 'var(--seoro-text-tertiary)'
            }} 
          />
        </div>

        {/* Text Container */}
        <div 
          className="flex-1 overflow-hidden"
          style={{
            height: '32px',
            lineHeight: '32px',
          }}
        >
          <AnimatePresence mode="wait">
            {currentUtterance ? (
              <motion.div
                key={currentUtterance}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  lineHeight: '32px',
                  color: 'var(--seoro-text-primary)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                <span style={{ color: 'var(--seoro-text-secondary)', marginRight: '8px' }}>
                  {speakerLabel}
                </span>
                {visibleText}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  lineHeight: '32px',
                  color: 'var(--seoro-text-tertiary)',
                  opacity: 0.5,
                }}
              >
                Listening...
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Latency Indicator */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <motion.div 
            animate={{
              scale: isSpeaking ? [1, 1.2, 1] : 1,
            }}
            transition={{
              duration: 1,
              repeat: isSpeaking ? Infinity : 0,
              ease: 'easeInOut',
            }}
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: isSpeaking ? 'var(--seoro-accent)' : 'var(--seoro-text-tertiary)',
            }}
          />
          <span 
            style={{
              fontSize: '12px',
              fontWeight: 500,
              color: 'var(--seoro-text-tertiary)',
            }}
          >
            22 ms
          </span>
        </div>
      </div>
    </div>
  );
}
