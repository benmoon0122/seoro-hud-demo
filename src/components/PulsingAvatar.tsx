import { ImageWithFallback } from './figma/ImageWithFallback';

interface PulsingAvatarProps {
  name: string;
  imageUrl: string;
  isPulsing: boolean;
  isDark: boolean;
}

export function PulsingAvatar({ name, imageUrl, isPulsing, isDark }: PulsingAvatarProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      {/* Avatar with pulsing rings */}
      <div className="relative">
        {/* Outer pulsing ring - Siri-like vibrant gradient */}
        {isPulsing && (
          <>
            <div 
              className="absolute inset-0 rounded-full"
              style={{
                width: '140px',
                height: '140px',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'linear-gradient(135deg, #FF006E, #8338EC, #3A86FF, #06FFA5, #FFBE0B)',
                backgroundSize: '200% 200%',
                animation: 'siriGradient 3s ease infinite, siriPulse 1.5s ease-in-out infinite',
                opacity: 0.6,
                filter: 'blur(12px)',
              }}
            />
            <div 
              className="absolute inset-0 rounded-full"
              style={{
                width: '120px',
                height: '120px',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'linear-gradient(135deg, #FFBE0B, #06FFA5, #3A86FF, #8338EC, #FF006E)',
                backgroundSize: '200% 200%',
                animation: 'siriGradient 2s ease infinite reverse, siriPulse 1.5s ease-in-out infinite 0.3s',
                opacity: 0.4,
                filter: 'blur(8px)',
              }}
            />
          </>
        )}

        {/* Avatar circle */}
        <div 
          className="relative rounded-full overflow-hidden"
          style={{
            width: '100px',
            height: '100px',
            border: isPulsing 
              ? '3px solid rgba(255, 255, 255, 0.9)' 
              : isDark 
                ? '3px solid rgba(255, 255, 255, 0.2)' 
                : '3px solid rgba(0, 0, 0, 0.1)',
            boxShadow: isPulsing
              ? '0 0 30px rgba(131, 56, 236, 0.4)'
              : isDark 
                ? '0 4px 12px rgba(0, 0, 0, 0.3)' 
                : '0 4px 12px rgba(0, 0, 0, 0.1)',
            transition: 'all 300ms ease-out',
          }}
        >
          <ImageWithFallback
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Name label */}
      <div 
        className={`px-4 py-2 rounded-full transition-all duration-300 ${
          isDark ? 'bg-white/10' : 'bg-black/5'
        }`}
        style={{
          backdropFilter: 'blur(12px)',
        }}
      >
        <p 
          className={`${isDark ? 'text-white' : 'text-gray-900'}`}
          style={{ 
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          {name}
        </p>
      </div>

      <style>
        {`
          @keyframes siriPulse {
            0%, 100% {
              transform: translate(-50%, -50%) scale(0.95);
              opacity: 0.3;
            }
            50% {
              transform: translate(-50%, -50%) scale(1.1);
              opacity: 0.6;
            }
          }

          @keyframes siriGradient {
            0% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
            100% {
              background-position: 0% 50%;
            }
          }
        `}
      </style>
    </div>
  );
}
