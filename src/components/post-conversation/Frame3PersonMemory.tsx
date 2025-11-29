import { Check, X } from 'lucide-react';
import { CuePill } from './CuePill';

interface Frame3PersonMemoryProps {
  onClose: () => void;
  onOpenProfile: () => void;
}

export function Frame3PersonMemory({ onClose, onOpenProfile }: Frame3PersonMemoryProps) {
  return (
    <div
      style={{
        width: '1280px',
        height: '800px',
        backgroundColor: '#F8FAFC',
        position: 'relative',
        overflow: 'hidden',
        margin: '0 auto',
      }}
    >
      {/* Background transcript (muted) */}
      <div style={{ padding: '60px', opacity: 0.2 }}>
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '14px', fontWeight: 500, color: 'rgba(15, 23, 42, 0.6)', marginBottom: '4px' }}>
            You
          </div>
          <div style={{ fontSize: '16px', lineHeight: '24px', color: '#0F172A' }}>
            hey! still good for dinner tonight?
          </div>
        </div>
      </div>

      {/* Right slide-over panel */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '560px',
          height: '100%',
          backgroundColor: 'white',
          borderLeft: '1px solid rgba(2, 6, 23, 0.12)',
          boxShadow: '-8px 0 24px rgba(2, 6, 23, 0.06)',
          padding: '28px 28px 28px 28px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '1px solid rgba(2, 6, 23, 0.12)',
            backgroundColor: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>

        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px', flexShrink: 0 }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#2563EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '16px',
              fontWeight: 600,
            }}
          >
            AC
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: '17px',
                fontWeight: 600,
                lineHeight: '22px',
                color: '#0F172A',
              }}
            >
              Alex Chen
            </div>
            <div
              style={{
                fontSize: '12px',
                lineHeight: '16px',
                color: 'rgba(15, 23, 42, 0.6)',
              }}
            >
              they/them • Friend
            </div>
          </div>
        </div>

        {/* Last three chats */}
        <div style={{ marginBottom: '14px', flexShrink: 0 }}>
          <h3
            style={{
              fontSize: '13px',
              fontWeight: 600,
              lineHeight: '18px',
              color: '#0F172A',
              marginBottom: '6px',
            }}
          >
            Last three chats
          </h3>

          {[
            { date: 'Nov 15', title: 'Dinner plans adjustment', trend: 'stressed → calm' },
            { date: 'Nov 8', title: 'Weekend catch-up', trend: 'neutral' },
          ].map((chat, idx) => (
            <div
              key={idx}
              style={{
                padding: '8px',
                borderRadius: '8px',
                border: '1px solid rgba(2, 6, 23, 0.12)',
                backgroundColor: 'white',
                marginBottom: '5px',
              }}
            >
              <div
                style={{
                  fontSize: '10px',
                  fontWeight: 500,
                  lineHeight: '13px',
                  color: 'rgba(15, 23, 42, 0.6)',
                  marginBottom: '2px',
                }}
              >
                {chat.date}
              </div>
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 500,
                  lineHeight: '16px',
                  color: '#0F172A',
                  marginBottom: '4px',
                }}
              >
                {chat.title}
              </div>
              <div
                style={{
                  display: 'inline-block',
                  padding: '2px 6px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(37, 99, 235, 0.08)',
                  fontSize: '10px',
                  fontWeight: 500,
                  color: '#2563EB',
                }}
              >
                {chat.trend}
              </div>
            </div>
          ))}
        </div>

        {/* What matters to Alex */}
        <div style={{ marginBottom: '14px', flexShrink: 0 }}>
          <h3
            style={{
              fontSize: '13px',
              fontWeight: 600,
              lineHeight: '18px',
              color: '#0F172A',
              marginBottom: '6px',
            }}
          >
            What matters to Alex
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            <CuePill text="Needs space when overwhelmed" />
            <CuePill text="Values being heard, not fixed" />
            <CuePill text="Low-key options when stressed" />
          </div>
        </div>

        {/* Cues that worked */}
        <div style={{ marginBottom: '14px', flexShrink: 0 }}>
          <h3
            style={{
              fontSize: '13px',
              fontWeight: 600,
              lineHeight: '18px',
              color: '#0F172A',
              marginBottom: '6px',
            }}
          >
            Cues that worked
          </h3>
          {[
            '"Want to keep it low-key?" when they mentioned tired',
            'Mirror their energy instead of pushing upbeat',
            'Offer concrete alternatives vs open-ended',
          ].map((cue, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                gap: '5px',
                alignItems: 'flex-start',
                marginBottom: '4px',
                fontSize: '12px',
                lineHeight: '16px',
                color: '#0F172A',
              }}
            >
              <Check size={13} color="#10B981" style={{ marginTop: '1px', flexShrink: 0 }} />
              <span>{cue}</span>
            </div>
          ))}
        </div>

        {/* Reminders */}
        <div style={{ marginBottom: '16px', flexShrink: 0 }}>
          <h3
            style={{
              fontSize: '13px',
              fontWeight: 600,
              lineHeight: '18px',
              color: '#0F172A',
              marginBottom: '6px',
            }}
          >
            For next time
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            <CuePill text="Ask about new project" state="accepted" />
            <CuePill text="Keep first few min calm" />
          </div>
        </div>

        {/* Spacer to push buttons to bottom */}
        <div style={{ flex: 1, minHeight: '8px' }} />

        {/* Footer CTAs */}
        <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
          <button
            style={{
              flex: 1,
              padding: '10px 16px',
              borderRadius: '10px',
              backgroundColor: '#2563EB',
              color: 'white',
              fontSize: '13px',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Save to timeline
          </button>
          <button
            onClick={onOpenProfile}
            style={{
              flex: 1,
              padding: '10px 16px',
              borderRadius: '10px',
              backgroundColor: 'white',
              border: '1px solid rgba(2, 6, 23, 0.12)',
              color: '#0F172A',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Full profile
          </button>
        </div>

        {/* Microcopy */}
        <p
          style={{
            fontSize: '11px',
            lineHeight: '14px',
            color: 'rgba(15, 23, 42, 0.5)',
            marginTop: '10px',
            fontStyle: 'italic',
            flexShrink: 0,
          }}
        >
          Seoro remembers the people you care about.
        </p>
      </div>
    </div>
  );
}
