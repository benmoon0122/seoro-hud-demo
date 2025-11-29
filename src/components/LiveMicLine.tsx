import { motion, AnimatePresence } from "motion/react";
import { Mic } from "lucide-react";
import { useMemo } from "react";

interface LiveMicLineProps {
  currentSentence: string;
  speaker: "alex" | "you";
  isDark: boolean;
  revealPct: number;
  isSpeaking: boolean;
}

export function LiveMicLine({
  currentSentence,
  speaker,
  isDark,
  revealPct,
  isSpeaking,
}: LiveMicLineProps) {
  // Calculate how many characters to show based on reveal percentage
  const visibleText = useMemo(() => {
    if (!currentSentence) return "";
    const charCount = Math.floor((currentSentence.length * revealPct) / 100);
    return currentSentence.slice(0, charCount);
  }, [currentSentence, revealPct]);

  const speakerLabel = speaker === "you" ? "You:" : "Alex:";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="relative"
      style={{
        width: "720px",
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        backdropFilter: 'blur(40px) saturate(180%)',
        WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        borderRadius: '20px',
        padding: '20px 24px',
        border: '1px solid rgba(255, 255, 255, 0.8)',
        position: "relative",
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

      <div className="flex items-start gap-3">
        {/* Mic Icon */}
        <div
          className="flex-shrink-0 transition-colors duration-200"
          style={{ marginTop: "4px" }}
        >
          <Mic
            size={16}
            style={{
              color: isSpeaking
                ? 'rgba(0, 0, 0, 0.9)'
                : 'rgba(0, 0, 0, 0.5)',
            }}
          />
        </div>

        {/* Text Content */}
        <div
          className="flex-1"
          style={{
            paddingRight: "80px",
            minHeight: "24px",
          }}
        >
          <AnimatePresence mode="wait">
            {currentSentence ? (
              <motion.div
                key={currentSentence}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ 
                  duration: 0.25,
                  ease: [0.22, 1, 0.36, 1]
                }}
                style={{
                  fontSize: "18px",
                  fontWeight: 500,
                  lineHeight: 1.5,
                  color: 'rgba(0, 0, 0, 0.9)',
                  wordBreak: "break-word",
                  overflowWrap: "break-word",
                }}
              >
                <span
                  style={{
                    color: 'rgba(0, 0, 0, 0.6)',
                    marginRight: "8px",
                  }}
                >
                  {speakerLabel}
                </span>
                {visibleText}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ 
                  duration: 0.25,
                  ease: [0.22, 1, 0.36, 1]
                }}
                style={{
                  fontSize: "18px",
                  fontWeight: 500,
                  lineHeight: 1.5,
                  color: 'rgba(0, 0, 0, 0.5)',
                  opacity: 0.5,
                }}
              >
                Listening...
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Latency Indicator */}
        <div
          className="flex items-center gap-2 flex-shrink-0"
          style={{ marginTop: "4px" }}
        >
          <motion.div
            animate={{
              scale: isSpeaking ? [1, 1.15, 1] : 1,
            }}
            transition={{
              duration: 1,
              repeat: isSpeaking ? Infinity : 0,
              ease: "easeInOut",
            }}
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: isSpeaking
                ? 'rgba(0, 0, 0, 0.9)'
                : 'rgba(0, 0, 0, 0.5)',
            }}
          />
          <span
            style={{
              fontSize: "12px",
              fontWeight: 500,
              color: 'rgba(0, 0, 0, 0.5)',
            }}
          >
            22 ms
          </span>
        </div>
      </div>
    </motion.div>
  );
}
