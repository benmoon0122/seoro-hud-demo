import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { TypewriterText } from './TypewriterText';

interface CoachPillProps {
  feeling: string;
  cue: string;
  isDark: boolean;
  isVisible?: boolean;
  showCue?: boolean;
  onCueComplete?: () => void;
}

export function CoachPill({ feeling, cue, isDark, isVisible = true, showCue = false, onCueComplete }: CoachPillProps) {
  return (
    <>
      <AnimatePresence mode="wait">
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ 
              duration: 0.2,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="relative"
            style={{
              minWidth: '320px',
              maxWidth: '480px',
              position: 'relative',
            }}
          >
            {/* Animated glowing green border wrapper - only when cue is shown */}
            {showCue ? (
              <div
                className="glowing-green-border-wrapper"
                style={{
                  position: 'relative',
                  borderRadius: '23px',
                  background: 'linear-gradient(90deg, #10b981, #34d399, #6ee7b7, #34d399, #10b981)',
                  backgroundSize: '200% 100%',
                  animation: 'glowFlow 3s ease-in-out infinite',
                  padding: '3px',
                }}
              >
                {/* Inner container with mask to show border */}
                <div
                  className="relative"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(40px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                    borderRadius: '20px',
                    padding: '20px 24px',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  <div className="flex items-start gap-3">
                    {/* Emotion Glyph */}
                    <div className="flex-shrink-0 mt-0.5">
                      <Heart 
                        size={20} 
                        style={{ 
                          color: 'rgba(0, 0, 0, 0.7)',
                          strokeWidth: 1.5,
                          fill: 'rgba(0, 0, 0, 0.1)',
                        }} 
                      />
                    </div>

                    {/* Content Stack */}
                    <div className="flex-1 space-y-3">
                      {/* Feeling Tag */}
                      <motion.div
                        key={feeling}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ 
                          duration: 0.2,
                          ease: [0.22, 1, 0.36, 1]
                        }}
                        style={{
                          display: 'inline-block',
                          backgroundColor: 'rgba(0, 0, 0, 0.05)',
                          color: 'rgba(0, 0, 0, 0.7)',
                          fontSize: '12px',
                          fontWeight: 600,
                          lineHeight: 1.35,
                          padding: '6px 12px',
                          borderRadius: '12px',
                          border: '1px solid rgba(0, 0, 0, 0.08)',
                        }}
                      >
                        {feeling}
                      </motion.div>

                      {/* Cue Text - Two-stage reveal */}
                      <AnimatePresence mode="wait">
                        {showCue && (
                          <motion.div
                            key={cue}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ 
                              duration: 0.3,
                              ease: [0.22, 1, 0.36, 1]
                            }}
                          >
                            <TypewriterText
                              text={cue}
                              style={{
                                fontSize: '18px',
                                fontWeight: 600,
                                lineHeight: 1.35,
                                color: 'rgba(0, 0, 0, 0.9)',
                              }}
                              speed={35}
                              onComplete={onCueComplete}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Inner translucent container - no border when cue not shown */
              <div
                className="relative"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(40px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
                  borderRadius: '20px',
                  padding: '20px 24px',
                  border: '1px solid rgba(255, 255, 255, 0.8)',
                  position: 'relative',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.06)',
                }}
              >
                <div className="flex items-start gap-3">
                  {/* Emotion Glyph */}
                  <div className="flex-shrink-0 mt-0.5">
                    <Heart 
                      size={20} 
                      style={{ 
                        color: 'rgba(0, 0, 0, 0.7)',
                        strokeWidth: 1.5,
                        fill: 'rgba(0, 0, 0, 0.1)',
                      }} 
                    />
                  </div>

                  {/* Content Stack */}
                  <div className="flex-1 space-y-3">
                    {/* Feeling Tag */}
                    <motion.div
                      key={feeling}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.2,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      style={{
                        display: 'inline-block',
                        backgroundColor: 'rgba(0, 0, 0, 0.05)',
                        color: 'rgba(0, 0, 0, 0.7)',
                        fontSize: '12px',
                        fontWeight: 600,
                        lineHeight: 1.35,
                        padding: '6px 12px',
                        borderRadius: '12px',
                        border: '1px solid rgba(0, 0, 0, 0.08)',
                      }}
                    >
                      {feeling}
                    </motion.div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes glowFlow {
              0% {
                background-position: 0% 50%;
                filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.6));
              }
              50% {
                background-position: 100% 50%;
                filter: drop-shadow(0 0 12px rgba(16, 185, 129, 0.8));
              }
              100% {
                background-position: 0% 50%;
                filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.6));
              }
            }
            
            .glowing-green-border-wrapper {
              box-shadow: 0 0 20px rgba(16, 185, 129, 0.4);
            }
          `,
        }}
      />
    </>
  );
}
