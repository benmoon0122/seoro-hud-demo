import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface HistoryColumnProps {
  h1: string;
  h2: string;
  h3: string;
  h4: string;
  s1?: 'alex' | 'you';
  s2?: 'alex' | 'you';
  s3?: 'alex' | 'you';
  s4?: 'alex' | 'you';
  t1?: Date;
  t2?: Date;
  t3?: Date;
  t4?: Date;
  isDark: boolean;
}

export function HistoryColumn({ h1, h2, h3, h4, s1, s2, s3, s4, t1, t2, t3, t4, isDark }: HistoryColumnProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  
  const rows = [
    { text: h1, speaker: s1, timestamp: t1, key: 'h1' },
    { text: h2, speaker: s2, timestamp: t2, key: 'h2' },
    { text: h3, speaker: s3, timestamp: t3, key: 'h3' },
    { text: h4, speaker: s4, timestamp: t4, key: 'h4' },
  ];

  const hasContent = rows.some(row => row.text);

  function formatTimestamp(timestamp?: Date): string {
    if (!timestamp) return '';
    const hours = timestamp.getHours().toString().padStart(2, '0');
    const minutes = timestamp.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  if (!hasContent) return null;

  return (
    <motion.div
      className="cursor-pointer relative"
      onClick={() => setIsExpanded(!isExpanded)}
      style={{
        width: '360px',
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
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
          width: '60px',
          height: '60px',
          background: 'radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.6) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Header with collapse indicator */}
      <div className="flex items-center justify-between mb-3">
        <span 
          style={{
            fontSize: '12px',
            fontWeight: 600,
            color: 'rgba(0, 0, 0, 0.6)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          History
        </span>
        <motion.div
          animate={{ rotate: isExpanded ? 0 : 180 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <ChevronDown 
            size={16} 
            style={{ color: 'rgba(0, 0, 0, 0.5)' }}
          />
        </motion.div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ 
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="overflow-hidden"
          >
            <div className="space-y-4">
              {rows.map((row, idx) => (
                <motion.div
                  key={row.key}
                  layout
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: row.text ? 1 : 0, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ 
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="flex items-start gap-3"
                  style={{
                    minHeight: row.text ? 'auto' : '0px',
                  }}
                >
                  {row.text && (
                    <>
                      <div 
                        className="flex flex-col gap-0.5"
                        style={{
                          flexShrink: 0,
                        }}
                      >
                        <span 
                          style={{
                            fontSize: '11px',
                            fontWeight: 600,
                            color: 'rgba(0, 0, 0, 0.7)',
                            textTransform: 'capitalize',
                          }}
                        >
                          {row.speaker === 'you' ? 'You' : 'Alex'}
                        </span>
                        <span 
                          style={{
                            fontSize: '12px',
                            fontWeight: 500,
                            color: 'rgba(0, 0, 0, 0.5)',
                          }}
                        >
                          {formatTimestamp(row.timestamp)}
                        </span>
                      </div>
                      <span 
                        style={{
                          fontSize: '18px',
                          fontWeight: 500,
                          lineHeight: 1.35,
                          color: 'rgba(0, 0, 0, 0.9)',
                          maxWidth: '40ch',
                        }}
                      >
                        {row.text}
                      </span>
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
