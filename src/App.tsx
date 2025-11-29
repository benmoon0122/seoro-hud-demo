import { useState, useEffect, useRef, useCallback } from 'react';
import { CoachPill } from './components/CoachPill';
import { LiveMicLine } from './components/LiveMicLine';
import { HistoryColumn } from './components/HistoryColumn';
import { SummaryLite } from './components/SummaryLite';
import { SessionSummary } from './components/SessionSummary';
import { StatusStrip } from './components/StatusStrip';
import { PulsingAvatar } from './components/PulsingAvatar';
import { UnderstandPanel } from './components/UnderstandPanel';
import { Frame1Summary } from './components/post-conversation/Frame1Summary';
import { Frame2Improve } from './components/post-conversation/Frame2Improve';
import { Frame3PersonMemory } from './components/post-conversation/Frame3PersonMemory';
import { Frame4PersonProfile } from './components/post-conversation/Frame4PersonProfile';
import { BackendVisualization } from './components/backend/BackendVisualization';
import { Sun, Moon, ChevronLeft, ChevronRight, RotateCcw, Eye, Users, Cpu, Play, Pause } from 'lucide-react';

interface UnderstandData {
  facialEmotion?: string;
  voiceEmotion?: string;
  keywords?: string[];
  topics?: string[];
  intent?: string;
}

interface ScriptLine {
  speaker: 'alex' | 'you';
  text: string;
  cue?: string;
  feeling?: string;
  understand?: UnderstandData;
  showCue?: boolean; // For cue-reveal steps
  showUnderstand?: boolean; // For understand-reveal steps
}

const BASE_SCRIPT: ScriptLine[] = [
  { 
    speaker: 'you', 
    text: "hey! still good for dinner tonight?" 
  },
  { 
    speaker: 'alex', 
    text: "ugh honestly… today was brutal. had back-to-back meetings and my manager just dumped a deadline on me for monday." 
  },
  { 
    speaker: 'alex', 
    text: "i'm so wiped i can barely think straight." 
  },
  { 
    speaker: 'alex', 
    text: "i feel terrible but i might need to bail tonight.",
    cue: "Ask a simple confirmation: \"totally get it. want to keep it super chill or just reschedule?\"",
    feeling: "reading: overwhelmed",
    understand: {
      facialEmotion: "Stressed, apologetic",
      voiceEmotion: "Tense, slightly lower pitch, hesitant",
      keywords: ["terrible", "bail", "tonight"],
      topics: ["Plans", "Emotional state"],
      intent: "Expressing need to cancel due to being overwhelmed"
    }
  },
  { 
    speaker: 'you', 
    text: "totally get it—want to keep it chill or rain check?" 
  },
  { 
    speaker: 'alex', 
    text: "i don't know… i do want to see you." 
  },
  { 
    speaker: 'alex', 
    text: "i just can't do anything loud or crowded right now." 
  },
  { 
    speaker: 'alex', 
    text: "maybe something really low-key?" 
  },
  { 
    speaker: 'alex', 
    text: "but also don't want to be a downer if you were excited for tonight.",
    cue: "Suggest an easy alternative: \"what if we just grab tea and walk for a bit? totally low pressure\"",
    feeling: "reading: hesitant",
    understand: {
      facialEmotion: "Worried, uncertain",
      voiceEmotion: "Soft, apologetic tone",
      keywords: ["downer", "excited", "tonight"],
      topics: ["Friend's feelings", "Social anxiety"],
      intent: "Seeking reassurance while expressing concern for friend"
    }
  },
  { 
    speaker: 'you', 
    text: "what if we just grab tea and walk for a bit? totally low pressure." 
  },
  { 
    speaker: 'alex', 
    text: "are you sure? that's not even what we planned." 
  },
  { 
    speaker: 'alex', 
    text: "i know you were looking forward to trying that new place." 
  },
  { 
    speaker: 'alex', 
    text: "i just… i don't want to disappoint you." 
  },
  { 
    speaker: 'alex', 
    text: "i feel like i've been flaking a lot lately and you've been so patient.",
    cue: "Reassure with clarity: \"honestly i just want to see you. we can do the restaurant anytime\"",
    feeling: "reading: guilty",
    understand: {
      facialEmotion: "Guilty, ashamed",
      voiceEmotion: "Heavy, remorseful",
      keywords: ["flaking", "patient", "lately"],
      topics: ["Relationship maintenance", "Self-criticism"],
      intent: "Expressing guilt and acknowledging friend's patience"
    }
  },
  { 
    speaker: 'you', 
    text: "honestly i just want to see you. we can do the restaurant anytime." 
  },
  { 
    speaker: 'alex', 
    text: "that actually sounds perfect right now." 
  },
  { 
    speaker: 'alex', 
    text: "thank you for getting it." 
  },
  { 
    speaker: 'alex', 
    text: "okay so… 7pm by the park? the one near my place with the good bench?" 
  },
  { 
    speaker: 'alex', 
    text: "i'll grab us something warm to drink on the way.",
    cue: "Confirm the plan: \"perfect, 7pm at the park. see you there\"",
    feeling: "reading: aligned",
    understand: {
      facialEmotion: "Relaxed, appreciative",
      voiceEmotion: "Warm, energized",
      keywords: ["warm", "drink", "way"],
      topics: ["Plan coordination", "Thoughtfulness"],
      intent: "Offering contribution and confirming engagement"
    }
  },
  { 
    speaker: 'you', 
    text: "perfect, 7pm at the park. see you there." 
  },
];

// Expand script - no longer creating separate understand steps
function expandScript(baseScript: ScriptLine[]): ScriptLine[] {
  // Just return the base script as-is, cues will be shown based on timing
  return baseScript;
}

const SCRIPT = expandScript(BASE_SCRIPT);

export default function App() {
  const [viewMode, setViewMode] = useState<'hud' | 'post-conversation' | 'backend'>('hud');
  const [currentFrame, setCurrentFrame] = useState<1 | 2 | 3 | 4>(1);
  
  const [isDark, setIsDark] = useState(false);
  
  // Shared playback state (synchronized between HUD and Backend)
  const [currentStep, setCurrentStep] = useState(0);
  const currentStepRef = useRef(0);
  const [typingProgress, setTypingProgress] = useState(0);
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [visibleCue, setVisibleCue] = useState<{ text: string; feeling: string } | null>(null);
  const cueCompleteRef = useRef(false);
  const waitingForCueRef = useRef(false);
  const stepScheduledRef = useRef<number>(-1);
  
  // HUD-specific state
  const [hudHistory, setHudHistory] = useState<Array<{ text: string; speaker: 'alex' | 'you'; timestamp: Date }>>([]);
  const [hudShowFullSummary, setHudShowFullSummary] = useState(false);
  const [hudSummaryBullets, setHudSummaryBullets] = useState<string[]>([]);
  
  // Backend-specific state
  const [backendShowUnderstandPhase, setBackendShowUnderstandPhase] = useState(false);
  const backendUnderstandPhaseTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Get current line (shared)
  const currentLine = currentStep > 0 && currentStep <= SCRIPT.length ? SCRIPT[currentStep - 1] : null;
  const currentSentence = currentLine?.text || '';
  const currentSpeaker = currentLine?.speaker || 'alex';

  // Track when each sentence started typing
  const sentenceStartTimeRef = useRef<number>(0);
  const lastSentenceRef = useRef<string>('');

  // Shared Character-by-character typing animation (time-based for continuity)
  useEffect(() => {
    if (currentStep === 0 || !currentSentence) {
      setTypingProgress(0);
      lastSentenceRef.current = '';
      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
        typingIntervalRef.current = null;
      }
      return;
    }

    // If sentence changed, reset start time
    if (lastSentenceRef.current !== currentSentence) {
      lastSentenceRef.current = currentSentence;
      sentenceStartTimeRef.current = Date.now();
    }

    const chars = currentSentence.length;
    const typingSpeed = 15; // characters per second
    const totalDuration = (chars / typingSpeed) * 1000; // in milliseconds

    // Calculate current progress based on elapsed time
    const updateProgress = () => {
      // Only update if we're still on the same sentence
      if (lastSentenceRef.current === currentSentence) {
        const elapsed = Date.now() - sentenceStartTimeRef.current;
        const progress = Math.min(100, (elapsed / totalDuration) * 100);
        setTypingProgress(progress);
        
        if (progress >= 100) {
          if (typingIntervalRef.current) {
            clearInterval(typingIntervalRef.current);
            typingIntervalRef.current = null;
          }
        }
      }
    };

    // Update immediately to show current progress (important for tab switching)
    updateProgress();

    // Set up interval to update progress (only if not already running)
    if (!typingIntervalRef.current) {
      const interval = setInterval(updateProgress, 16); // ~60fps
      typingIntervalRef.current = interval;
    }

    // Cleanup: only clear interval if sentence changes or component unmounts
    return () => {
      // Don't clear on every render - only when sentence actually changes
      // The interval will continue running and updating progress
    };
  }, [currentSentence, currentStep]);

  // Shared Auto-play functionality - continuous playback (synchronized)
  useEffect(() => {
    if (typingProgress < 100) {
      // Reset scheduled flag when typing starts
      if (stepScheduledRef.current === currentStep) {
        stepScheduledRef.current = -1;
      }
      return;
    }
    
    // Only schedule once per step when typing completes
    if (stepScheduledRef.current === currentStep) return;
    stepScheduledRef.current = currentStep;
    
    const currentLine = SCRIPT[currentStep - 1];
    if (!currentLine) return;
    
    const pauseAfter = 1200; // pause after sentence completes (1.2 seconds)
    
    const timer = setTimeout(() => {
      // Add to HUD history
      setHudHistory(prevHistory => {
        const alreadyExists = prevHistory.some(item => item.text === currentLine.text);
        if (alreadyExists) {
          return prevHistory;
        }
        const newHistory = [...prevHistory, { text: currentLine.text, speaker: currentLine.speaker, timestamp: new Date() }];
        updateHudSummary(newHistory.map(h => h.text));
        return newHistory;
      });
      
      // If Alex just finished speaking and has a cue, show it after understand phase
      if (currentLine.speaker === 'alex' && currentLine.cue) {
        cueCompleteRef.current = false;
        waitingForCueRef.current = true;
        
        // If there's understand data, wait for understand phase to complete (2 seconds) before showing cue
        // The understand phase will be shown by the understand phase timing effect
        // We need to wait for it to complete before showing the cue
        if (currentLine.understand) {
          // Wait for understand phase (2 seconds) plus a small buffer
          setTimeout(() => {
            setVisibleCue({ text: currentLine.cue, feeling: currentLine.feeling || '' });
          }, 2000);
        } else {
          // No understand data, show cue immediately
          setVisibleCue({ text: currentLine.cue, feeling: currentLine.feeling || '' });
        }
        // Don't move to next step yet - wait for cue to complete
      } else if (currentLine.speaker === 'you') {
        // "You" just finished speaking - hide cue after pause, then move to next step
        setTimeout(() => {
          setVisibleCue(null);
          waitingForCueRef.current = false;
          cueCompleteRef.current = false;
          
          // Move to next step
          if (currentStep < SCRIPT.length) {
            setCurrentStep(currentStep + 1);
          } else {
            setHudShowFullSummary(true);
          }
        }, pauseAfter);
      } else {
        // Lines without cues - just move to next step
        if (currentStep < SCRIPT.length) {
          setCurrentStep(currentStep + 1);
        } else {
          setVisibleCue(null);
          setHudShowFullSummary(true);
        }
      }
    }, pauseAfter);
    
    return () => clearTimeout(timer);
  }, [currentStep, currentSentence, typingProgress]);

  // Keep ref in sync with state
  useEffect(() => {
    currentStepRef.current = currentStep;
  }, [currentStep]);

  // Initialize - start playing automatically
  useEffect(() => {
    if (currentStep === 0) {
      setCurrentStep(1);
    }
  }, []);

  // Callback for when cue typing animation completes (shared)
  const handleCueComplete = useCallback(() => {
    if (waitingForCueRef.current && !cueCompleteRef.current) {
      cueCompleteRef.current = true;
      
      // Wait 1 second after cue completes, then move to "you" speaking
      setTimeout(() => {
        if (waitingForCueRef.current) {
          waitingForCueRef.current = false;
          // Use ref to get current step (avoid stale closure)
          const step = currentStepRef.current;
          const currentLine = SCRIPT[step - 1];
          if (currentLine && currentLine.speaker === 'alex' && currentLine.cue) {
            // Find the next line in the script (should be "you")
            const nextStep = step + 1;
            if (nextStep <= SCRIPT.length) {
              setCurrentStep(nextStep);
            } else {
              setVisibleCue(null);
              setHudShowFullSummary(true);
            }
          }
        }
      }, 1000);
    }
  }, []);

  // History is now added in the auto-play effect after the pause completes

  function updateHudSummary(history: string[]) {
    const bullets: string[] = [];
    
    // Extract key points from history (simple extraction for demo)
    history.forEach((line) => {
      if (line.toLowerCase().includes('tuesday') || line.toLowerCase().includes('7pm') || line.toLowerCase().includes('park')) {
        bullets.push('Plans confirmed: Tuesday at park, 7pm');
      }
      if (line.toLowerCase().includes('brutal') || line.toLowerCase().includes('wiped') || line.toLowerCase().includes('overwhelmed')) {
        bullets.push('Alex feeling overwhelmed from work');
      }
      if (line.toLowerCase().includes('rain check') || (line.toLowerCase().includes('chill') && line.toLowerCase().includes('want to keep it'))) {
        bullets.push('Offered to reschedule or adjust plans');
      }
      if (line.toLowerCase().includes('tea') && line.toLowerCase().includes('walk')) {
        bullets.push('Adjusted to low-key tea walk');
      }
      if (line.toLowerCase().includes('patient') || line.toLowerCase().includes('thank')) {
        bullets.push('Mutual appreciation expressed');
      }
    });
    
    // Deduplicate and limit to top 5
    const unique = Array.from(new Set(bullets));
    setHudSummaryBullets(unique.slice(0, 5));
  }

  // Calculate HUD summary stats
  const actions = hudSummaryBullets.filter(b => 
    b.toLowerCase().includes('confirm') || 
    b.toLowerCase().includes('send') ||
    b.toLowerCase().includes('adjust')
  ).length;
  
  const decisions = hudSummaryBullets.filter(b => 
    b.toLowerCase().includes('decision') || 
    b.toLowerCase().includes('plans')
  ).length;
  
  const followUps = hudSummaryBullets.filter(b => 
    b.toLowerCase().includes('follow') || 
    b.toLowerCase().includes('discuss')
  ).length;

  // Get latest 4 HUD history items with speaker info
  const h1 = hudHistory[hudHistory.length - 1];
  const h2 = hudHistory[hudHistory.length - 2];
  const h3 = hudHistory[hudHistory.length - 3];
  const h4 = hudHistory[hudHistory.length - 4];

  // Determine current phase for backend visualization
  const getBackendCurrentPhase = (): 'sense' | 'understand' | 'cue' | 'idle' => {
    if (currentStep === 0) return 'idle';
    if (!currentLine) return 'idle';
    
    // Show cue phase if cue is visible (highest priority)
    if (visibleCue) return 'cue';
    
    // Show understand phase if typing is complete, we have understand data, and cue isn't visible yet
    if (typingProgress >= 100 && currentLine.understand && !visibleCue) {
      return 'understand';
    }
    
    // Show sense phase while typing
    if (typingProgress < 100 && (currentLine.speaker === 'alex' || currentLine.speaker === 'you')) {
      return 'sense';
    }
    
    // Default to sense if we have a speaker but no other phase applies
    if (currentLine.speaker === 'alex' || currentLine.speaker === 'you') {
      return 'sense';
    }
    
    return 'idle';
  };

  // Manage backend understand phase timing
  useEffect(() => {
    // Clear any existing timer
    if (backendUnderstandPhaseTimerRef.current) {
      clearTimeout(backendUnderstandPhaseTimerRef.current);
      backendUnderstandPhaseTimerRef.current = null;
    }

    if (typingProgress >= 100 && currentLine?.understand && !visibleCue) {
      // Show understand phase after typing completes
      // Keep it active until cue appears (no auto-hide timer)
      setBackendShowUnderstandPhase(true);
    } else if (visibleCue) {
      // Hide understand phase when cue appears
      setBackendShowUnderstandPhase(false);
    } else if (typingProgress < 100) {
      // Hide understand phase when new typing starts
      setBackendShowUnderstandPhase(false);
    } else if (!currentLine?.understand) {
      // Hide understand phase if there's no understand data
      setBackendShowUnderstandPhase(false);
    }

    return () => {
      if (backendUnderstandPhaseTimerRef.current) {
        clearTimeout(backendUnderstandPhaseTimerRef.current);
        backendUnderstandPhaseTimerRef.current = null;
      }
    };
  }, [typingProgress, currentLine, visibleCue]);

  // Backend mode
  if (viewMode === 'backend') {
    return (
      <div
        style={{
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif',
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#F8FAFC',
        }}
      >
        {/* Mode switcher */}
        <div
          style={{
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '0px',
            zIndex: 100,
            padding: '4px',
            borderRadius: '12px',
            backgroundColor: 'white',
            border: '1px solid rgba(2, 6, 23, 0.12)',
            boxShadow: '0 4px 12px rgba(2, 6, 23, 0.08)',
          }}
        >
          <ModeButton
            icon={<Eye size={16} />}
            label="HUD"
            active={viewMode === 'hud'}
            onClick={() => setViewMode('hud')}
            light
          />
          <ModeButton
            icon={<Cpu size={16} />}
            label="Backend"
            active={viewMode === 'backend'}
            onClick={() => setViewMode('backend')}
            light
          />
          <ModeButton
            icon={<Users size={16} />}
            label="Post-Conversation"
            active={viewMode === 'post-conversation'}
            onClick={() => setViewMode('post-conversation')}
            light
          />
        </div>


        <BackendVisualization
          currentPhase={getBackendCurrentPhase()}
          currentSentence={currentSentence}
          currentSpeaker={currentSpeaker}
          understandData={currentLine?.understand || null}
          cue={visibleCue?.text}
          feeling={visibleCue?.feeling}
          typingProgress={typingProgress}
        />
      </div>
    );
  }

  // Post-conversation mode
  if (viewMode === 'post-conversation') {
    return (
      <div 
        style={{ 
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif',
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#F8FAFC',
        }}
      >
        {/* Mode switcher */}
        <div
          style={{
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '0px',
            zIndex: 100,
            padding: '4px',
            borderRadius: '12px',
            backgroundColor: 'white',
            border: '1px solid rgba(2, 6, 23, 0.12)',
            boxShadow: '0 4px 12px rgba(2, 6, 23, 0.08)',
          }}
        >
          <ModeButton
            icon={<Eye size={16} />}
            label="HUD"
            active={viewMode === 'hud'}
            onClick={() => setViewMode('hud')}
            light
          />
          <ModeButton
            icon={<Cpu size={16} />}
            label="Backend"
            active={viewMode === 'backend'}
            onClick={() => setViewMode('backend')}
            light
          />
          <ModeButton
            icon={<Users size={16} />}
            label="Post-Conversation"
            active={viewMode === 'post-conversation'}
            onClick={() => setViewMode('post-conversation')}
            light
          />
        </div>

        {/* Frame indicators */}
        <div
          style={{
            position: 'fixed',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '8px',
            zIndex: 100,
            padding: '8px 16px',
            borderRadius: '999px',
            backgroundColor: 'white',
            border: '1px solid rgba(2, 6, 23, 0.12)',
            boxShadow: '0 4px 12px rgba(2, 6, 23, 0.08)',
          }}
        >
          {[1, 2, 3, 4].map((frame) => (
            <button
              key={frame}
              onClick={() => setCurrentFrame(frame as 1 | 2 | 3 | 4)}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: currentFrame === frame ? '#2563EB' : 'transparent',
                color: currentFrame === frame ? 'white' : '#0F172A',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              {frame}
            </button>
          ))}
        </div>

        {currentFrame === 1 && (
          <Frame1Summary
            onImproveClick={() => setCurrentFrame(2)}
            onPersonClick={() => setCurrentFrame(3)}
          />
        )}
        {currentFrame === 2 && <Frame2Improve onBack={() => setCurrentFrame(1)} />}
        {currentFrame === 3 && (
          <Frame3PersonMemory
            onClose={() => setCurrentFrame(1)}
            onOpenProfile={() => setCurrentFrame(4)}
          />
        )}
        {currentFrame === 4 && <Frame4PersonProfile onBack={() => setCurrentFrame(3)} />}
      </div>
    );
  }

  // HUD mode
  return (
    <div 
      className={`min-h-screen transition-colors duration-500 ease-out ${
        isDark ? 'bg-gray-900 dark' : 'bg-gray-50'
      }`}
      style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif' }}
    >
      {/* Mode switcher */}
      <div
        className="relative"
        style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '0px',
          zIndex: 100,
          padding: '4px',
          borderRadius: '16px',
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.8)',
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
            width: '40px',
            height: '40px',
            background: 'radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.6) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <ModeButton
          icon={<Eye size={16} />}
          label="HUD"
          active={viewMode === 'hud'}
          onClick={() => setViewMode('hud')}
          isDark={isDark}
        />
        <ModeButton
          icon={<Cpu size={16} />}
          label="Backend"
          active={viewMode === 'backend'}
          onClick={() => setViewMode('backend')}
          isDark={isDark}
        />
        <ModeButton
          icon={<Users size={16} />}
          label="Post-Conversation"
          active={viewMode === 'post-conversation'}
          onClick={() => setViewMode('post-conversation')}
          isDark={isDark}
        />
      </div>

      {/* Dark mode toggle */}
      <div 
        className="fixed top-0 right-0 z-40 p-6"
        style={{
          pointerEvents: 'none',
        }}
      >
        <button
          onClick={() => setIsDark(!isDark)}
          style={{
            padding: '8px',
            borderRadius: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.7)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.8)',
            color: 'rgba(0, 0, 0, 0.7)',
            cursor: 'pointer',
            transition: 'all 0.3s ease-out',
            pointerEvents: 'auto',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.85)';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.7)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      {/* Main HUD Container */}
      <div 
        className="flex items-center justify-center min-h-screen p-8 pt-32 pb-32"
        style={{
          backgroundColor: '#ffffff',
        }}
      >
        <div className="relative">
          {/* Desktop Preview Frame - 1280×800 */}
          <div
            className="relative overflow-hidden rounded-2xl"
            style={{ 
              width: '1280px', 
              height: '800px',
              backgroundColor: 'transparent',
            }}
          >
            {/* Person Avatar - Centered (Background Layer) */}
            <div 
              className="absolute"
              style={{
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 0,
              }}
            >
              <PulsingAvatar
                name="Alex"
                imageUrl="https://images.unsplash.com/photo-1531299983330-093763e1d963?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NjMyNTIyNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                isPulsing={currentSpeaker === 'alex' && currentStep > 0 && currentStep <= SCRIPT.length}
                isDark={isDark}
              />
            </div>

            {/* Safe HUD Region - 960×640 centered (Foreground Layer) - Increased height to fit all elements */}
            <div 
              className="absolute overflow-visible"
              style={{
                width: '960px',
                height: '640px',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 10,
              }}
            >
              {/* Status Strip - Top Right */}
              <div className="absolute" style={{ top: '24px', right: '24px' }}>
                <StatusStrip isDark={isDark} />
              </div>

              {/* History Column - Left - Independent positioning */}
              {(h1 || h2 || h3 || h4) && (
                <div className="absolute left-6" style={{ top: '100px' }}>
                  <HistoryColumn
                    h1={h1?.text || ''}
                    h2={h2?.text || ''}
                    h3={h3?.text || ''}
                    h4={h4?.text || ''}
                    s1={h1?.speaker}
                    s2={h2?.speaker}
                    s3={h3?.speaker}
                    s4={h4?.speaker}
                    t1={h1?.timestamp}
                    t2={h2?.timestamp}
                    t3={h3?.timestamp}
                    t4={h4?.timestamp}
                    isDark={isDark}
                  />
                </div>
              )}

              {/* Summary Lite - Right - Independent positioning, height not dependent on History */}
              {hudSummaryBullets.length > 0 && (
                <div className="absolute right-6" style={{ top: '100px' }}>
                  <SummaryLite
                    isDark={isDark}
                    bullets={hudSummaryBullets}
                    actions={actions}
                    decisions={decisions}
                    followUps={followUps}
                  />
                </div>
              )}

              {/* Coach Pill - Right side, well below Summary with generous spacing */}
              {visibleCue && !hudShowFullSummary && (
                <div 
                  className="absolute"
                  style={{
                    right: '24px',
                    top: '360px',
                    maxWidth: '480px',
                  }}
                >
                  <CoachPill
                    feeling={visibleCue.feeling}
                    cue={visibleCue.text}
                    isDark={isDark}
                    isVisible={true}
                    showCue={true}
                    onCueComplete={handleCueComplete}
                  />
                </div>
              )}

              {/* Full Session Summary - Center, positioned to avoid overlaps */}
              {hudShowFullSummary && (
                <div 
                  className="absolute"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 50,
                  }}
                >
                  <SessionSummary
                    isVisible={hudShowFullSummary}
                    isDark={isDark}
                    bullets={[
                      'Confirmed plans: Tuesday 7pm at the park',
                      'Alex feeling overwhelmed from brutal workday',
                      'Adjusted from restaurant to casual tea walk',
                      'Mutual appreciation and flexibility shown',
                      'Final details settled: meeting at park bench'
                    ]}
                    actionItems={2}
                    decisions={1}
                    followUps={1}
                  />
                </div>
              )}

              {/* Live Mic Line - Bottom Center, moved way down to give Coach Pill space */}
              <div 
                className="absolute left-1/2"
                style={{
                  bottom: '20px',
                  transform: 'translateX(-50%)',
                }}
              >
                <LiveMicLine
                  currentSentence={currentSentence}
                  speaker={currentSpeaker}
                  isDark={isDark}
                  revealPct={typingProgress}
                  isSpeaking={currentStep > 0 && currentStep <= SCRIPT.length}
                />
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

// Mode button component
interface ModeButtonProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  isDark?: boolean;
  light?: boolean;
}

function ModeButton({ icon, label, active, onClick, isDark = false, light = false }: ModeButtonProps) {
  const getStyles = () => {
    if (light) {
      // Light theme (post-conversation)
      return {
        backgroundColor: active ? '#2563EB' : 'transparent',
        color: active ? 'white' : '#0F172A',
      };
    } else {
      // Glassmorphism HUD theme
      return {
        backgroundColor: active ? 'rgba(0, 0, 0, 0.08)' : 'transparent',
        color: active ? 'rgba(0, 0, 0, 0.9)' : 'rgba(0, 0, 0, 0.7)',
      };
    }
  };

  const styles = getStyles();

  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 16px',
        borderRadius: '12px',
        border: 'none',
        backgroundColor: styles.backgroundColor,
        color: styles.color,
        fontSize: '14px',
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {icon}
      {label}
    </button>
  );
}