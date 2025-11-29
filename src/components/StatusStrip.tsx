import { Wifi, Zap, Activity } from 'lucide-react';

interface StatusStripProps {
  isDark: boolean;
}

export function StatusStrip({ isDark }: StatusStripProps) {
  return (
    <div 
      className="flex items-center gap-3 relative"
      style={{
        fontSize: '12px',
        fontWeight: 500,
        color: 'rgba(0, 0, 0, 0.7)',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        backdropFilter: 'blur(40px) saturate(180%)',
        WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        border: '1px solid rgba(255, 255, 255, 0.8)',
        borderRadius: '16px',
        padding: '10px 16px',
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
          width: '50px',
          height: '50px',
          background: 'radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.6) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="flex items-center gap-1.5">
        <Wifi size={12} style={{ color: 'rgba(0, 0, 0, 0.7)' }} />
        <span>LTE</span>
      </div>
      <span style={{ opacity: 0.3 }}>•</span>
      <div className="flex items-center gap-1.5">
        <Activity size={12} style={{ color: 'rgba(0, 0, 0, 0.7)' }} />
        <span>22 ms</span>
      </div>
      <span style={{ opacity: 0.3 }}>•</span>
      <span>60 fps</span>
      <span style={{ opacity: 0.3 }}>•</span>
      <div className="flex items-center gap-1.5">
        <Zap size={12} style={{ color: 'rgba(0, 0, 0, 0.7)' }} />
        <span>78%</span>
      </div>
    </div>
  );
}
